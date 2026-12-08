# Task Deck

A small three-tier task board: a React frontend, a Node.js/Express API, and PostgreSQL accessed through Prisma. Tasks move through **To do**, **In progress**, and **Done**.

## Project layout

- `frontend/` — React app organized with atomic design (atoms, molecules, organisms, templates, pages).
- `backend/` — Express API split into presentation, application, domain, and infrastructure layers.
- `backend/database/` — Prisma schema and deployable SQL migrations, packaged with the API.

## Configuration and startup

1. Copy `.env.example` to `.env` and set `DATABASE_URL` to your PostgreSQL connection string.
2. From `backend/`, install dependencies, generate Prisma Client, and apply migrations:

   ```sh
   npm install
   npm run prisma:generate
   npm run db:migrate
   npm run dev
   ```

3. In another terminal, from `frontend/`:

   ```sh
   npm install
   npm run dev
   ```

The frontend dev server is served at `http://localhost:5173`; the API is served at `http://localhost:5000`. Set `VITE_API_URL` at frontend build/dev time to change the API base (defaults to `http://localhost:5000/api`). The frontend container defaults to `/api`; Nginx proxies those requests to the backend service.

## Containers

Build each image from its own directory:

```sh
cd backend
docker build -t task-deck-backend .
docker build --target migration -t task-deck-backend:migration .

cd ../frontend
docker build --build-arg VITE_API_URL=/api -t task-deck-frontend .
```

The backend listens on port `5000`; the Nginx frontend listens on port `80`. Run them on a network where the frontend container can resolve the backend as `backend` on port `5000`. For ECS, configure that name with Service Connect or Cloud Map. The frontend uses the same-origin `/api` path, so the browser does not need the backend's private address.

For an ECS one-off migration task, use the image built with the backend `migration` target. It runs:

```sh
npm run db:migrate
```

The task must receive `DATABASE_URL` from the production secret. The same script works locally by loading the repository-root `.env` file when present.

## API

- `GET /api/health`
- `GET /api/tasks`
- `POST /api/tasks` — `{ "title": "...", "description": "..." }`
- `PATCH /api/tasks/:id` — partial update of title, description, or status
- `DELETE /api/tasks/:id`

Statuses are `TODO`, `IN_PROGRESS`, and `DONE`.

## Tests

Use a separate, disposable PostgreSQL database for tests. Set `TEST_DATABASE_URL` in `.env`, and never use a production URL. The backend unit suite isolates task rules with a fake repository; its integration suite uses real Prisma/PostgreSQL, and its system suite launches a standalone API process. The frontend unit/integration suites use component tests and a controlled API double; its Playwright system suite exercises the browser against the running API.

```sh
# Apply the schema to the test database
cd backend
npm run prisma:generate
npm run db:migrate:test
npm run test:unit
npm run test:integration
npm run test:system

# Browser UI tests (while backend is running against TEST_DATABASE_URL)
cd ../frontend
npm install
npx playwright install chromium
npm run test:unit
npm run test:integration
npm run test:system
```

