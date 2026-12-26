# TableTurn Ordering and Kitchen Core — Starter MVP

This starter provides a React 18 + TypeScript UI and a Node.js + TypeScript Express API aligned to the Nawabi Dastarkhwan BRD.

## Run
Requires Node.js 22: https://nodejs.org/en/download/

In VS Code terminal, from this folder:
1. `npm install`
2. `npm run install:all`
3. `npm run dev`

Frontend: http://localhost:5173
Health check: http://localhost:4000/api/v1/health

## Important
This is a demonstration foundation, not a production-ready release. The API currently uses in-memory demo data. PostgreSQL/Prisma schema and Docker Compose for PostgreSQL/Redis are included, but persistence, secure login/roles, tenant isolation, real idempotent Excel import, BullMQ worker, full banquet/handi workflows, day-close locking, tests, CI and deployment still need implementation and verification. Do not claim client acceptance until these are complete.

Client BRD requirements include React 18/TypeScript, Node.js 22/TypeScript, PostgreSQL/Prisma, Redis, BullMQ, Socket.io, Docker, GitHub Actions, Render and fixed API paths. The actual client Excel data should be imported only after open data questions are resolved.
