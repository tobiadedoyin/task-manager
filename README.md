Task Management REST API

A simple REST API built with Node.js, Express, and TypeORM for managing a list of tasks (To-Do app).
This project is part of a coding assignment for the Software Engineer role at Idealab Software Limited.

Features

Create, read, update, and delete tasks.

Toggle a task’s completion status.

PostgreSQL for data persistence.

TypeORM as the ORM.

Input validation and structured error handling.

Tech Stack

Node.js – Runtime

## Task Management REST API

A simple REST API built with Node.js, Express, and TypeORM for managing a list of tasks (To-Do app).

### Features

- Create, read, update, and delete tasks
- Toggle a task’s completion status
- PostgreSQL for data persistence
- TypeORM as the ORM

### Tech Stack

- Node.js
- Express
- PostgreSQL
- TypeScript

---

## Getting started

1. Clone the repository

```bash
git clone https://github.com/tobiadedoyin/task-manager.git
cd task-manager
```

2. Install dependencies

```bash
npm install
```

3. Copy and configure environment variables

Copy the example env file and fill in your values (do NOT commit your real .env):

```bash
cp .env.example .env
# then edit .env and fill DB_PASS and any other values
```

Required environment variables (placeholders shown in `.env.example`):

- `PORT` — port the server listens on (default: 3000)
- `DB_HOST` — Postgres host (e.g. localhost)
- `DB_PORT` — Postgres port (e.g. 5432)
- `DB_USER` — Postgres user
- `DB_PASS` — Postgres password (sensitive; keep out of VCS)
- `DB_NAME` — Postgres database name

4. Run in development

This project uses `ts-node-dev` for a fast development workflow. Use the npm script:

```bash
npm run dev
```

The server will start at http://localhost:3000 (or the port you set in `.env`).

5. Build / start in production

```bash
npm run build
npm start
```

### Notes

- If you see an error like `DB connection error: error: password authentication failed for user "postgres"` it means your DB credentials in `.env` are incorrect — update `DB_USER` / `DB_PASS` accordingly.
- The project is configured to run with TypeScript directly in development (ts-node-dev). The compiled JS is emitted to `dist/` by `npm run build`.

---

## API Endpoints

GET    /tasks                Get all tasks
GET    /tasks/:id            Get all tasks
POST   /tasks                Create a new task  { "title": "Buy groceries" }
PUT    /tasks/:id            Update an existing task
PATCH  /tasks/:id/completed  Toggle completion
DELETE /tasks/:id            Delete a task

### Validation & Error Handling

- Returns 400 Bad Request if title is missing during creation.
- Returns 404 Not Found if the requested task ID doesn’t exist.
- All other unhandled errors return 500 Internal Server Error.
