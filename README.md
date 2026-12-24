<p align="center"><img width="64" height="64" src="frontend/public/clarity-mark.svg" alt="Clarity mark"></p>

# Clarity

**A notebook workspace for asking questions across your sources and checking the evidence behind each answer.**

Upload or link source material, select the documents relevant to your question, and follow citations back to the supporting passages. Use Studio to turn the same material into study aids and keep useful answers as notes.

[Quick start](#quick-start) · [System architecture](docs/architecture.md) · [Configuration](#configuration) · [API](#api) · [Troubleshooting](#troubleshooting) · [Verification](#verification)

## What Clarity does

| Workflow | Capabilities |
| --- | --- |
| Collect sources | Organize documents, pasted text, and supported web and YouTube links into notebooks. Processing happens in the background when the queue is enabled. |
| Ask and verify | Chat across selected sources. Answers can stream as they are generated, with citations that identify supporting passages and page numbers when available. |
| Build study materials | Generate expandable mind maps, flashcards, quizzes, and optional audio overviews. Audio generation needs a configured text-to-speech provider. |
| Keep useful findings | Save answers as notes alongside the sources and conversation that informed them. |

## Architecture at a glance

[![Clarity architecture with client, API, worker, ingestion, retrieval, Studio, and storage layers](docs/architecture.svg)](docs/architecture.svg)

| Component | Responsibility |
| --- | --- |
| **Next.js frontend** | Notebook and Studio interfaces, Supabase session handling, streaming chat display, and status polling. |
| **FastAPI backend** | Bearer-token validation, notebook access checks, ingestion and generation endpoints, and chat streaming. |
| **PostgreSQL and Procrastinate** | Notebook metadata, chat, citations, generated content, and persistent jobs. |
| **Qdrant and LlamaIndex** | Index source passages and retrieve context using notebook and document filters. |
| **Configured storage and providers** | Store source files and generated audio. Run embeddings, model inference, and optional text-to-speech. |

For component boundaries, ingestion and chat sequences, the data model, and deployment modes, see the [complete system architecture](docs/architecture.md).

## Quick start

**Prerequisites** · Node.js 22, pnpm, Python 3.12, Supabase Auth, a reachable PostgreSQL database, Qdrant, and credentials for a supported model provider. PostgreSQL can be supplied by the same Supabase project or provisioned separately.

```bash
git clone https://github.com/rajatnagda45/Clarity.git
cd Clarity
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env
```

Fill in the configuration below. Then initialize a **new** database and start the backend from the repository root. On an existing deployment, check its migration state before applying schemas.

```bash
cd backend
python3.12 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python -m procrastinate --app src.services.queue.app.proc_app schema --apply
alembic upgrade head
uvicorn src.app:app --host 127.0.0.1 --port 8000
```

From the repository root in a second terminal, start the frontend.

```bash
cd frontend
pnpm install --frozen-lockfile
pnpm dev
```

Open [the web app](http://localhost:3000) and [the API explorer](http://localhost:8000/docs). Sign in, create a notebook, add a small text or PDF source, wait for processing to finish, and ask a question about the source.

### Configuration

| Setting | Where | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Frontend | Supabase project URL and browser publishable key. The environment variable retains the `ANON_KEY` name. |
| `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_APP_URL` | Frontend | Backend base URL and web app URL. |
| `DATABASE_URL`, `SUPABASE_URL` | Backend | PostgreSQL connection and Supabase project used for auth validation. |
| `QDRANT_HOST`, `QDRANT_COLLECTION_NAME` | Backend | Vector database and collection. Set `QDRANT_API_KEY` if your instance requires one. |
| `LLM__PROVIDER` and provider credentials | Backend | Model selection and server-side authentication. |
| `STORAGE_PROVIDER`, `STORAGE_URL`, `SUPABASE_KEY` | Backend | Source and audio storage. Supabase storage uses server-side credentials and configured buckets. |
| `API__CORS_ORIGINS` | Backend | Allowed web app origins when the frontend and API are served separately. |
| `USE_TASK_QUEUE`, `ENABLE_EMBEDDED_WORKER` | Backend | Enable queue-backed paths and select an embedded worker or a separately deployed worker. |

Keep server credentials in the backend environment. Use the [frontend configuration guide](frontend/docs/CONFIGURATION.md) and [backend configuration reference](backend/docs/CONFIGURATION.md) for integration-specific options.

## API

Routes below are relative to `/api/v1`. Notebook, document, chat, generation, and task routes use an authenticated session.

| Method and route | Use |
| --- | --- |
| `GET /notebooks` | List accessible notebooks. |
| `POST /documents/upload` | Add a source file. |
| `POST /documents/url` | Process a supported URL. |
| `POST /chat/{notebook_id}/message` | Ask a question, with optional server-sent events. |
| `POST /generation/{notebook_id}/generate` | Generate Studio content. |
| `GET /tasks/{job_id}` | Read job status for a queued operation. |
| `GET /health/readiness` | Check whether the API is ready to serve requests. |

The running [OpenAPI explorer](http://localhost:8000/docs) shows the current request and response schemas. See also the [API guide](backend/docs/API.md).

## Deploy and operate

- Deploy `frontend/` as the Next.js app and `backend/` as the FastAPI service. [Backend deployment guide](backend/docs/DEPLOYMENT.md)
- For an independent worker, disable the embedded worker in the API process and provision a worker against the same PostgreSQL, storage, and Qdrant settings. [Coolify configuration](backend/docker-compose.coolify.yml)
- Apply the queue schema and application migrations before directing traffic to a new deployment. Preserve existing storage buckets, database volumes, and Qdrant collection names during upgrades.
- For upload, queue, or generation failures, check API readiness, source or job status, and worker logs. [Troubleshooting](backend/docs/TROUBLESHOOTING.md)

## Troubleshooting

| Symptom | First check |
| --- | --- |
| The API refuses local connections | Check [readiness](http://localhost:8000/api/v1/health/readiness), then confirm the API listen port matches `NEXT_PUBLIC_API_URL`. |
| The browser blocks API requests | Add the exact frontend origin to `API__CORS_ORIGINS` and restart FastAPI. |
| A source stays in processing | Check the worker process, PostgreSQL queue schema, source storage access, and Qdrant connectivity. |
| Chat returns few or no citations | Confirm the selected sources finished indexing, then ask a question about a specific passage or topic. |
| Studio audio generation fails | Check the Studio item status, worker logs, and Google Cloud text-to-speech credentials. |

## Verification

Run the frontend checks from `frontend/`.

```bash
pnpm exec tsc --noEmit --incremental false
pnpm test --runInBand __tests__/components/landing.test.tsx __tests__/components/chat-voice.test.tsx
pnpm build
```

Backend tests live under [`backend/tests/`](backend/tests/). Use a separate test database before running integration suites.

## Repository

[`frontend/`](frontend/) contains the web application. [`backend/`](backend/) contains the API, migrations, and worker. [`docs/`](docs/) covers system architecture. Copyright and permission terms are reproduced below.

## MIT License

Copyright (c) 2025–2026 Mohit Goyal and upstream contributors
Copyright (c) 2026 Clarity contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
