# NYSportScene

New York's high school sports platform — live streaming, recruiting profiles, scores, and community coverage.

**Stack:** Next.js 16 · FastAPI (Python) · PostgreSQL · Tailwind CSS · AWS IVS

---

## Quick Start (Docker — recommended)

> **Prerequisites:** [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_ORG/nysportscene.git
cd nysportscene

# 2. Create your local env file
cp .env.example .env

# 3. Start everything
docker compose up
```

That's it. All three services start automatically:

| Service | URL | Description |
|---------|-----|-------------|
| Frontend | http://localhost:3000 | Next.js app |
| Backend API | http://localhost:8000 | FastAPI |
| API Docs | http://localhost:8000/docs | Interactive Swagger UI |
| Database | localhost:5432 | PostgreSQL |

The database is seeded with sample data on first boot (sports, regions, recruits, streams, posts).

---

## Project Structure

```
nysportscene/
├── frontend/              # Next.js 16 (App Router, TypeScript, Tailwind CSS)
│   └── src/
│       ├── app/           # Pages: /, /live, /recruiting, /shorts, /admin
│       ├── components/    # Layout, streams, recruiting, news, ui components
│       ├── lib/           # api.ts, types.ts, utils.ts
│       └── hooks/         # useLiveStatus.ts
├── backend/               # FastAPI (Python 3.12)
│   ├── main.py
│   ├── models/            # SQLAlchemy ORM models
│   ├── schemas/           # Pydantic request/response schemas
│   ├── routers/           # posts, streams, recruits, admin, taxonomies
│   └── seed/seed_data.py  # Dev seed data
├── nysportsscene-child/   # Legacy WordPress child theme (keep live during migration)
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## Development Workflow

### Hot reload
Both services support hot reload out of the box in Docker:
- **Frontend:** edit files in `frontend/src/` — Next.js reloads instantly
- **Backend:** edit files in `backend/` — uvicorn reloads instantly

### Useful commands

```bash
# Start all services
docker compose up

# Start in background
docker compose up -d

# View logs
docker compose logs -f
docker compose logs -f backend   # backend only
docker compose logs -f frontend  # frontend only

# Stop everything
docker compose down

# Stop + wipe the database (fresh start)
docker compose down -v

# Rebuild after changing Dockerfile or requirements.txt
docker compose up --build

# Open a shell inside the backend container
docker compose exec backend bash

# Run a one-off command
docker compose exec backend python seed/seed_data.py
```

### Without Docker (local Python + Node)

```bash
# Backend
cd backend
pip install -r requirements.txt
cp .env.example .env          # uses SQLite by default locally
python seed/seed_data.py
uvicorn main:app --reload --port 8000

# Frontend (separate terminal)
cd frontend
npm install
npm run dev
```

---

## Branching & PR Workflow

```
main          ← production-ready, protected
dev           ← integration branch (PRs merge here first)
feature/*     ← individual feature branches
fix/*         ← bug fix branches
```

```bash
# Start a new feature
git checkout dev
git pull
git checkout -b feature/your-feature-name

# Push and open PR → dev
git push -u origin feature/your-feature-name
```

---

## Environment Variables

See `.env.example` for all variables. Key ones:

| Variable | Default | Required |
|----------|---------|----------|
| `DB_PASSWORD` | `devpassword` | Docker only |
| `SECRET_KEY` | `dev-secret-...` | Change for prod |
| `AWS_ACCESS_KEY_ID` | *(empty)* | Phase 4 (IVS) |
| `AWS_SECRET_ACCESS_KEY` | *(empty)* | Phase 4 (IVS) |

---

## API Reference

Full interactive docs at **http://localhost:8000/docs**

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/posts` | Paginated articles |
| GET | `/streams/live` | Currently live streams |
| GET | `/streams/upcoming` | Scheduled streams |
| GET | `/streams/vod` | Stream replays |
| PATCH | `/streams/{id}/status` | Update stream status |
| GET | `/recruits` | Paginated recruit profiles |
| POST | `/recruits` | Submit a new profile |
| GET | `/admin/submissions/pending` | Review queue |
| POST | `/admin/submissions/{id}/approve` | Approve profile |
| GET | `/taxonomies/sports` | All sports |
| GET | `/taxonomies/regions` | All regions |

---

## Migration Status

| Phase | Description | Status |
|-------|-------------|--------|
| 1 | Infrastructure Setup (AWS, Route 53, S3) | Pending |
| 2 | FastAPI Backend + PostgreSQL | **Done** |
| 3 | Next.js Frontend + Admin Dashboard | **Done** |
| 4 | AWS IVS Live Streaming | Pending |
| 5 | AI Integration (Anthropic API) | Pending |

WordPress child theme (`nysportsscene-child/`) stays live throughout the migration.
