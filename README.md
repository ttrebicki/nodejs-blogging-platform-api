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

```bash
pnpm install
```

## Usage

```bash
pnpm start
```

To check the types:

```bash
pnpm typecheck
```
