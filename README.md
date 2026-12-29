# Blogging Platform API (Node.js + TypeScript)

**Project URL:** https://roadmap.sh/projects/blogging-platform-api

Solution for the [Blogging Platform API project](https://roadmap.sh/projects/blogging-platform-api) on [roadmap.sh](https://roadmap.sh/).

A REST API for a personal blog. It creates, reads, updates, deletes and searches blog posts, and keeps them in a PostgreSQL database.

## What it should do

| Request | Success | Errors |
|---|---|---|
| `POST /posts` creates a post | 201 with the new post | 400 with error messages when the body is invalid |
| `PUT /posts/:id` updates a post | 200 with the updated post | 400 when the body is invalid, 404 when the post does not exist |
| `DELETE /posts/:id` deletes a post | 204 without a body | 404 when the post does not exist |
| `GET /posts/:id` returns one post | 200 with the post | 404 when the post does not exist |
| `GET /posts` returns all posts | 200 with an array | |
| `GET /posts?term=tech` returns posts with the term in the title, content or category | 200 with an array | |

### Constraints

- Any language, framework and database is allowed. This repo uses **Node.js** with **TypeScript**, Express and **PostgreSQL**.
- Pagination, authentication and authorization are not required.

## Post

| Field | Type | Set by |
|---|---|---|
| `id` | number | server |
| `title` | string | client |
| `content` | string | client |
| `category` | string | client |
| `tags` | array of strings | client |
| `createdAt` | date and time (ISO 8601, UTC) | server |
| `updatedAt` | date and time (ISO 8601, UTC) | server |

## Example

```
POST /posts
{
  "title": "My First Blog Post",
  "content": "This is the content of my first blog post.",
  "category": "Technology",
  "tags": ["Tech", "Programming"]
}
```

Response, with status 201:

```json
{
  "id": 1,
  "title": "My First Blog Post",
  "content": "This is the content of my first blog post.",
  "category": "Technology",
  "tags": ["Tech", "Programming"],
  "createdAt": "2021-09-01T12:00:00Z",
  "updatedAt": "2021-09-01T12:00:00Z"
}
```

## Requirements

- [Node.js](https://nodejs.org/) **22.18 or newer**. It runs the TypeScript files directly, without a build step. TypeScript itself is a dev dependency, used only for `pnpm typecheck`.
- [pnpm](https://pnpm.io/installation), the package manager used in this project.
- [PostgreSQL](https://www.postgresql.org/), for example in [Docker](https://docs.docker.com/get-started/get-docker/)

## Setup

**1. Install the packages:**

```bash
pnpm install
```

**2. Start PostgreSQL in Docker.** Replace `change_me_admin` with your own password:

```bash
docker run -d --name blog-postgres -e POSTGRES_PASSWORD=change_me_admin -e POSTGRES_DB=blog -p 127.0.0.1:5432:5432 -v blog-postgres-data:/var/lib/postgresql postgres:18
```

The data is kept in the `blog-postgres-data` volume, so it survives removing the container.

**3. Create the user for the API.** The server doesn't connect as the admin, so it can only read and change posts. Open `psql`:

```bash
docker exec -it blog-postgres psql -U postgres -d blog
```

Create the `blog_app` user, set its password when asked, and leave:

```
CREATE ROLE blog_app LOGIN;
\password blog_app
\q
```

**4. Create `.env`** from the example, then replace both `change_me` passwords with the ones from steps 2 and 3:

```bash
cp .env.example .env
```

Use only letters and digits in the passwords, because characters like `@` or `/` have a special meaning in a connection string. `openssl rand -hex 24` generates a suitable one.

**5. Create the tables:**

```bash
pnpm migrate
```

## Usage

Start the server:

```bash
pnpm start
```

It runs on `http://localhost:3000`, unless you change `PORT` in `.env`. Ctrl+C stops it after the running requests finish.

Create a post:

```bash
curl -i -X POST http://localhost:3000/posts -H "Content-Type: application/json" -d '{"title":"My First Blog Post","content":"This is the content of my first blog post.","category":"Technology","tags":["Tech","Programming"]}'
```

Search the posts:

```bash
curl -i "http://localhost:3000/posts?term=tech"
```

### Health check

`GET /health` checks that the server can reach the database. It returns 200 with `{"status":"ok"}`, or 503 when the database is unavailable.

### Other commands

| Command | What it does |
|---|---|
| `pnpm migrate` | runs the SQL files from `migrations/` that haven't been applied yet |
| `pnpm typecheck` | checks the types, without creating any files |
| `pnpm format` | formats the code in `src/` and sorts the imports |
