<p align="center"><img width="62" height="62" src="frontend/public/clarity-mark.svg" alt="Clarity mark"></p>

# Clarity

**Ask questions across your sources. Follow answers back to the evidence.**

Clarity is a research workspace that keeps documents, cited chat, and study materials in one notebook. Add a source, ask a question, and open the cited passage to verify the answer.

| Workflow | What you can do |
| --- | --- |
| Collect | Upload documents, paste text, or add supported web and YouTube links. |
| Investigate | Ask across selected sources and inspect the citations in a streamed answer. |
| Review | Generate mind maps, flashcards, and quizzes in Studio. Audio overviews require a configured text-to-speech provider. |
| Organize | Save useful answers as notes and keep them alongside their sources. |

## Architecture

![Clarity architecture showing the browser, API, storage, indexing worker, and retrieval and generation paths](docs/architecture.svg)

| Directory | Role |
| --- | --- |
| [`frontend/`](frontend/) | Next.js notebook workspace, public site, authentication UI, and API client |
| [`backend/`](backend/) | FastAPI routes, source processing, retrieval, generation, and background jobs |
| [`docs/`](docs/) | System architecture and deployment notes |

When a source is added, the API records it and queues processing. The worker extracts and indexes searchable passages in Qdrant. Chat retrieves passages for the authenticated notebook, generates an answer, and streams it with citations. Supabase provides authentication, PostgreSQL, and object storage when configured.

## Run locally

Use Node.js 22 with pnpm, Python 3.12, PostgreSQL or Supabase, a Qdrant instance, and credentials for a supported model provider.

```bash
git clone https://github.com/rajatnagda45/Clarity.git
cd Clarity
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env
```

Set the Supabase project URL and publishable key in the frontend file. The frontend reads the publishable key from `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Configure `DATABASE_URL`, `SUPABASE_URL`, `QDRANT_HOST`, and the required server-side provider and storage credentials in the backend file.

Start the backend from `backend/` after creating or provisioning the database.

```bash
cd backend
python3.12 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python -m procrastinate --app src.services.queue.app.proc_app schema --apply
alembic upgrade head
uvicorn src.app:app --host 127.0.0.1 --port 8000
```

In a second terminal, start the frontend from the repository root.

```bash
cd frontend
pnpm install --frozen-lockfile
pnpm dev
```

Open [the workspace](http://localhost:3000) or [the API explorer](http://localhost:8000/docs). If you deploy the web app and API separately, configure the frontend API URL and set the backend’s `API__CORS_ORIGINS` to the deployed frontend origin.

## Documentation

- [Architecture and data flow](docs/architecture.md)
- [Backend service setup](backend/docs/SETUP.md)
- [Backend configuration](backend/docs/CONFIGURATION.md)
- [Frontend configuration](frontend/docs/CONFIGURATION.md)
- [Supabase email templates](backend/docs/SUPABASE_EMAIL_TEMPLATES.md)

Existing deployments can point `QDRANT_COLLECTION_NAME` and database configuration at their current data stores. Preserve existing Docker volumes when changing Compose deployment names.

## Verification

```bash
cd frontend
pnpm exec tsc --noEmit --incremental false
pnpm test --runInBand __tests__/components/landing.test.tsx __tests__/components/chat-voice.test.tsx
```

See [the license](LICENSE) and [upstream attribution](NOTICE.md).
