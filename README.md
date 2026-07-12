# Parking API — Training Project

A Smart Parking Management System REST API, built incrementally during
Session 3 (REST API development) and Session 4 (testing & best practices).

## Checkpoints

Each stage of the build is a git tag. If you fall behind during the live
session, run `git checkout <tag-name>` to jump to that point.

| Tag | What it covers |
|---|---|
| `step-1-server-setup` | Basic Express server, one route |
| `step-2-slots-get-post` | In-memory data store, GET/POST for slots |
| `step-3-slots-put-delete-query` | PUT/DELETE for slots, query param filtering |
| `step-4-router-refactor` | Routes split into modules, vehicles resource added |
| `step-5-error-handling-middleware` | Centralized error handling, validation, consistent status codes |

## Setup

```bash
npm install
npm run dev
```

Server runs on `http://localhost:3000`.
