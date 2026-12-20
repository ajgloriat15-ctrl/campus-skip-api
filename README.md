# Campus Skip API

Backend API for **Campus Skip**, a tournament game for the SorSU Bulan Campus library.
CS 313 Software Engineering 1, A.Y. 2026-2027.

- Developer: Allen Jay G. Gloriat(ajgloriat15-ctrl), BSCS 3-2
- Group and game concept: Team 6 (A Solo/Multiplayer quiz game were player have to choose the correct anwer to open doors)

This is my own build of my group's game concept. Every commit in this repository was made by me, with Git, on my own computer or in my own Codespace.

## Tech stack

| Layer | Tool |
|---|---|
| Runtime | Node.js 22 LTS or newer |
| Web framework | Express 5 |
| Database | PostgreSQL 16 or newer |
| ORM and migrations | Sequelize 6 with sequelize-cli |

## Setup

```
git clone [repository-url]
cd [folder-name]
npm install
```

Copy `.env.example` to `.env`, then put your own PostgreSQL password in `DB_PASSWORD`.

```
npm run db:create     (first time only)
npm run db:migrate
npm run db:seed
npm run db:check
npm run dev
```

## Environment variables

| Key | Example | Purpose |
|---|---|---|
| NODE_ENV | development | Which config block to use |
| PORT | 3001 | Port the API listens on (the library assigns the final port at deployment) |
| DB_HOST | 127.0.0.1 | PostgreSQL host |
| DB_PORT | 5432 | PostgreSQL port |
| DB_NAME | your_game_slug | Database name: your game slug, with underscores |
| DB_USER | postgres | Database user |
| DB_PASSWORD | (your own) | Database password. Never commit this. |
| HUB_API_KEY | dev-hub-key | Key the Library Game Hub sends to read results. The library gives the real one at deployment. |

## Endpoints (Hub Contract v1.2)

Base URL: `http://localhost:3001/api/v1`

| Method | Path | Purpose | Success |
|---|---|---|---|
| GET | /health | Is the API up and can it reach the database? | 200 (503 when the database is down) |
| GET | /game-info | Slug, name, group, developer, description, player limits, version | 200 |
| GET | /results | Finished games, every player, and the top 3. Needs the `X-Hub-Key` header. Optional `?since=` | 200 (401 without the key) |

## What "completed" means in my game

[One or two sentences: when does a player count as having completed a game? For example: "A player completed the game when they answered every question, even if some answers were wrong or timed out."]

## Tables

[List your tables, one line each, in the order of your migrations.]

## Database scripts

| Command | What it does |
|---|---|
| npm run db:migrate | Runs migrations that have not run yet |
| npm run db:migrate:status | Lists every migration as up or down |
| npm run db:seed | Loads the seed data |
| npm run db:check | Counts the rows in every table |
| npm run db:reset | Empties the database, rebuilds every table and reloads the seed data |
| npm run check | Runs the same automatic check that GitHub runs after every push |


## Week 11 API Endpoints

| Verb | URL | Who May Call It | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/question-sets` | Host, Admin | Lists the caller's question sets (or all sets for an admin) |
| `POST` | `/api/v1/question-sets` | Host, Admin | Creates a new question set owned by the caller |
| `GET` | `/api/v1/question-sets/:id` | Owner Host, Admin | Reads one question set by ID |
| `PATCH` | `/api/v1/question-sets/:id` | Owner Host, Admin | Updates fields on a question set |
| `DELETE` | `/api/v1/question-sets/:id` | Owner Host, Admin | Deletes a question set |
| `POST` | `/api/v1/sessions` | Host, Admin | Starts a new game session and generates a 6-digit join code |
| `GET` | `/api/v1/sessions/:code` | Anyone | Reads a game session by its 6-digit join code |
| `PATCH` | `/api/v1/sessions/:code` | Host of that game, Admin | Transitions session status (`waiting` -> `playing` -> `ended`) |
| `POST` | `/api/v1/sessions/:code/players` | Any signed-in account | Joins a waiting game (`201`) or rejoins an existing seat (`200`) |
| `GET` | `/api/v1/sessions/:code/players` | Anyone | Lists player nicknames and scores in a session |

## Demo accounts

All seeded demo accounts use the password **`DemoPass123`**:

| Role | School ID | Email |
| :--- | :--- | :--- |
| `HOST` | `2099-0001` | `host.arena@campus.test` |
| `HOST` | `2099-0010` | `host2.beta@campus.test` |
| `PLAYER` | `2099-0002` | `player1.star@campus.test` |
| `PLAYER` | `2099-0003` | `player2.comet@campus.test` |
| `ADMIN` | `2099-0099` | `admin.system@campus.test` |

## How to run the tests

Run the automated Jest unit and HTTP test suite (automatically builds and seeds `<DB_NAME>_test`):

```bash
npm test
npm run test:coverage
```

## SE1 Portfolio

- [Technical Specification](docs/technical-spec.md)
- [Data Dictionary](docs/data-dictionary.md)
- [API Reference](docs/api-reference.md)
- [User Guide](docs/user-guide.md)
- [SE2 Handoff](docs/se2-handoff.md)
- [Development Journey](docs/development-journey.md)
- [Changelog](CHANGELOG.md)

## Live Deployment

Live API: https://campus-skip-ajgloriat.onrender.com/api/v1
Swagger UI: https://campus-skip-ajgloriat.onrender.com/api/v1/docs/
