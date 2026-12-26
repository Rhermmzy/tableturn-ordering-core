# TableTurn – Ordering Core

**TableTurn Phase 1:** Dum biryani batch ordering and banquet booking system for Nawabi Dastarkhwan Foods.

## Project Overview

TableTurn is an ordering and banquet booking system designed to manage restaurant operations, dum biryani batch availability, and banquet reservations.

## Tech Stack

- **Runtime:** Node.js 22
- **Backend:** Express.js
- **Language:** TypeScript
- **Containerization:** Docker
- **Deployment:** Render

## Project Structure

```text
tableturn-ordering-core/
├── backend/
│   ├── src/
│   │   └── app.ts
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
├── docker-compose.yml
└── README.md
```

## Prerequisites

- Node.js 22
- npm
- Docker Desktop

## Local Development

1. Clone the repository:

```bash
git clone https://github.com/Rhermmzy/tableturn-ordering-core.git
```

2. Navigate to the backend:

```bash
cd tableturn-ordering-core/backend
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

The backend runs locally at `http://localhost:5000`.

## Docker Setup

From the project root directory, run:

```bash
docker compose up --build
```

To stop the containers:

```bash
docker compose down
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message |
| GET | `/health` | Backend health check |

### Health Check Response

```json
{
  "status": "success",
  "message": "TableTurn API is healthy"
}
```

## Render Staging

**Staging URL:** https://tableturn-ordering-core.onrender.com

**Health Check:** https://tableturn-ordering-core.onrender.com/health

## Current Status

- Node.js and TypeScript backend initialized.
- Express API configured.
- Dockerfile and Docker Compose configured.
- Local Docker deployment verified.
- Render staging deployment successful.
- Health check endpoint verified.

---

**Project:** TableTurn Ordering Core  
**Phase:** 1