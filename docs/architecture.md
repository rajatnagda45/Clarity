# Clarity system architecture

Clarity has three primary execution paths. The API handles authenticated reads and streaming chat, a worker processes sources and queued Studio jobs, and the browser combines their results in a notebook.

![Clarity runtime architecture overview](architecture.svg)

## 1. Runtime topology

```mermaid
flowchart TB
    Browser["Browser · notebook workspace"]
    Web["Next.js · routes and session handling"]
    Auth["Supabase Auth"]
    API["FastAPI · /api/v1"]
    Worker["Procrastinate worker"]
    DB[("PostgreSQL · notebook state and job queue")]
    Files[("Configured file storage")]
    Vectors[("Qdrant · indexed passages")]
    Models["Embedding, language and optional speech providers"]

    Browser -->|"Page requests"| Web
    Web <-->|"Session refresh"| Auth
    Browser <-->|"Bearer-authenticated requests and SSE"| API
    API -->|"Signing keys / token validation"| Auth
    API <-->|"Notebook data and queued jobs"| DB
    Worker <-->|"Claim jobs and update state"| DB
    API <-->|"Source uploads and access URLs"| Files
    Worker <-->|"Source reads and audio writes"| Files
    Worker -->|"Index and retrieve"| Vectors
    API -->|"Notebook-scoped retrieval"| Vectors
    API <-->|"Query embeddings and streamed responses"| Models
    Worker <-->|"Indexing and Studio generation"| Models
```

| Boundary | Responsibility | Implementation |
| --- | --- | --- |
| Web application | Supabase sessions, notebook views, client-side citation display, task polling | [Next.js routes](../frontend/app/), [API client](../frontend/lib/api/) |
| HTTP API | Authentication, ownership checks, request validation, SSE, task and document state | [API routes](../backend/src/routers/), [auth service](../backend/src/services/auth/) |
| Background execution | Job intake, retries, source indexing, generated content, progress updates | [Queue tasks](../backend/src/services/queue/tasks.py) |
| Retrieval | Query preparation, metadata filters, vector lookup, and optional reranking | [Query builder](../backend/src/services/query/builder.py), [retrievers](../backend/src/services/retriever/) |
| File storage | Local or Supabase-backed storage and source access | [Storage service](../backend/src/services/storage.py) |

## 2. Source ingestion

```mermaid
sequenceDiagram
    participant UI as Browser
    participant API as FastAPI
    participant DB as PostgreSQL and queue
    participant W as Ingestion worker
    participant V as Qdrant
    UI->>API: Upload a file or submit a supported URL
    API->>API: Validate identity, notebook access, and source
    API->>DB: Create document and schedule processing
    API-->>UI: Return source identity and status
    DB-->>W: Deliver job
    W->>W: Read source, extract text, split passages, embed
    W->>V: Index passages with source metadata
    W->>DB: Save processing outcome and chunk count
    UI->>API: Refresh source status
    API-->>UI: Return updated document state
```

Uploads and URL submissions enter through the [document routes](../backend/src/routers/documents.py). The processing path depends on source type and configured integrations. The API also has a background-task path for document processing when the durable queue is unavailable. Private source files are stored through the configured provider. The index holds searchable chunks and their metadata.

## 3. Cited chat

```mermaid
sequenceDiagram
    participant UI as Browser
    participant API as Chat API
    participant DB as PostgreSQL
    participant R as Retrieval pipeline
    participant V as Qdrant
    participant M as Model provider
    UI->>API: Question and selected document IDs
    API->>DB: Validate notebook ownership and save user turn
    API->>R: Build a scoped query
    R->>V: Retrieve passages with notebook and source filters
    V-->>R: Ranked passages and source metadata
    R-->>API: Context after configured postprocessing
    API->>M: Generate from retrieved context
    M-->>API: Response tokens
    API-->>UI: Stream response using SSE
    API->>DB: Save assistant turn and citations
    API-->>UI: Send citation metadata
```

The [chat service](../backend/src/services/chat/service.py) supports streaming and regular JSON responses. Depending on configuration, the retrieval pipeline can combine dense and sparse search, query fusion or HyDE, reranking, and a confidence policy. Citations retain source and passage metadata. Page numbers depend on the source and extractor.

## 4. Studio and job lifecycle

```mermaid
flowchart LR
    Start["Request an artifact"] --> Check["Validate notebook and source selection"]
    Check --> Record["Create pending content record"]
    Record --> Job["Enqueue and track job"]
    Job --> Context["Retrieve scoped source context"]
    Context --> Generate["Generate structured artifact"]
    Generate --> Audio{"Audio overview?"}
    Audio -->|"Yes"| Speech["Synthesize and store audio"]
    Audio -->|"No"| Save["Persist result and final status"]
    Speech --> Save
    Job -.->|"Failure"| Failed["Record error / retry when configured"]
    Generate -.->|"Failure"| Failed
    Save --> UI["Studio refreshes content"]
    Failed --> UI
```

This diagram shows the queued path. The [generation route](../backend/src/routers/generation.py) also supports synchronous generation. Mind maps use retrieved passages directly. Quizzes and flashcards generate structured study artifacts. Audio overviews require a configured speech provider and generated media. The browser checks [task status](../backend/src/routers/tasks.py) and refreshes saved content on completion.

## 5. Data model and persistence

```mermaid
erDiagram
    USER ||--o{ NOTEBOOK : owns
    NOTEBOOK ||--o{ DOCUMENT : contains
    NOTEBOOK ||--o{ CHAT_MESSAGE : records
    NOTEBOOK ||--o{ GENERATED_CONTENT : contains
    CHAT_MESSAGE ||--o{ MESSAGE_CITATION : includes
    DOCUMENT ||--o{ MESSAGE_CITATION : supports
    DOCUMENT o|--o{ GENERATED_CONTENT : optionally_sources
    USER o|--o{ TASK_PROGRESS : optionally_owns
    NOTEBOOK o|--o{ TASK_PROGRESS : optionally_tracks
    DOCUMENT o|--o{ TASK_PROGRESS : optionally_tracks
    GENERATED_CONTENT o|--o{ TASK_PROGRESS : optionally_tracks
```

| Store | Contents | Deployment considerations |
| --- | --- | --- |
| PostgreSQL | Users, notebooks, document metadata, messages, citations, artifacts, and task progress. Procrastinate has its own job tables in PostgreSQL. | Apply the queue schema and application migrations. Retain the database across redeployments. |
| Qdrant | Indexed chunks, vector representations, and retrieval metadata. | Retain the configured collection. Changing the collection name can disconnect existing search indexes. |
| File storage | Uploaded source objects and generated media. | Keep the configured buckets or local volume. Preserve private access settings. |
| Supabase Auth | Accounts, sessions, and signing keys. | Match the backend token validation settings to the frontend Auth project. |

The [SQLModel definitions](../backend/src/db/models.py) and [migrations](../backend/migrations/versions/) are the source of truth for schema details.

## 6. Deployment and operations

| Concern | Local development | Separate services |
| --- | --- | --- |
| Processes | Next.js and FastAPI, with an embedded worker enabled when configured | Next.js, FastAPI, and a worker process using the same backing services |
| Database | A reachable PostgreSQL instance with migrations applied | Shared PostgreSQL for API and workers, with a migration step before rollout |
| Routing | Frontend and API on local ports | Configure browser-facing API origin, CORS, and Supabase auth redirects |
| File and index retention | Existing bucket paths and Qdrant collection names | Persistent services and consistent names across releases |
| Diagnostics | API readiness, worker logs, and notebook task status | Readiness and correlation IDs, with optional tracing and error monitoring |

- Store Supabase service credentials, database passwords, and provider secrets on the server. The browser receives the publishable key and its user session.
- Treat the API as the access boundary. Notebook ownership and source filters are checked before retrieval or job access.
- Route troubleshooting by failure phase. If an upload has been accepted but no sources are available for chat, inspect the document status, worker logs, and Qdrant connectivity. For generation failures, inspect the Studio item and job state.
- When diagnosing a streaming issue across a reverse proxy, check whether the client is receiving server-sent events incrementally.

See [local setup](../README.md#quick-start), [deployment](../backend/docs/DEPLOYMENT.md), and the [Compose deployment](../backend/docker-compose.coolify.yml).
