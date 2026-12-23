# Clarity architecture

![Clarity architecture](architecture.svg)

## Runtime paths

| Path | Flow |
| --- | --- |
| Authentication | The frontend starts and refreshes the Supabase session. FastAPI validates the access token before loading notebook data. |
| Source ingestion | FastAPI registers the source. A Procrastinate worker extracts text, chunks it, embeds it, and indexes the passages in Qdrant. |
| Cited chat | FastAPI scopes retrieval to the notebook and selected sources, streams the model response, and saves the conversation and citations in PostgreSQL. |
| Studio | A background job retrieves source passages and generates study material. Generated items are saved and shown in the notebook as they complete. |

## Storage boundaries

PostgreSQL stores users, notebooks, document metadata, conversations, and generated content. Qdrant stores indexed passages and embeddings. Uploaded files and generated audio use the configured storage provider.

## Deployment

Deploy the frontend from `frontend/` and the API from `backend/`. The API can run an embedded worker for local development, or run separately from the worker with [the Coolify Compose file](../backend/docker-compose.coolify.yml). Use environment variables to configure storage, model providers, origins, and credentials for each environment.
