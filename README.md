# Swis

A small fullstack web app: a task list with a React + Vite frontend and an
Express + SQLite API.

## Stack

- **Web** — React 18, TypeScript, Vite (dev server on port 3000, proxies `/api`)
- **API** — Express 4, `better-sqlite3` (port 8000, `/api/health`)

## Run with Docker Compose

```bash
docker compose -f docker-compose.base44.yml up -d --build
```

Open http://localhost:3000. The API is on http://localhost:8000.

## Run locally

```bash
npm install
npm run dev        # API on :8000 and Vite on :3000 together
```

## API

| Method | Path             | Body              |
| ------ | ---------------- | ----------------- |
| GET    | `/api/health`    | —                 |
| GET    | `/api/tasks`     | —                 |
| POST   | `/api/tasks`     | `{ "title": "" }` |
| PATCH  | `/api/tasks/:id` | `{ "done": true }`|
| DELETE | `/api/tasks/:id` | —                 |
