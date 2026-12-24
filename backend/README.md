# Clarity backend

The FastAPI service handles notebook data, document ingestion, cited streaming chat, and Studio generation. A Procrastinate worker handles background tasks and indexes source passages into Qdrant.

See the [repository guide](../README.md), [backend setup](docs/SETUP.md), and [API reference](docs/API.md). The running backend publishes its OpenAPI explorer at `/docs`.
