# API reference: Campus Skip API 1.0.0

Generated from `src/docs/openapi.yaml` by `npm run docs:api`. Base URL: `/api/v1`. Try every endpoint in Swagger UI at `/api/v1/docs/`.

Every error answers `{ "error": { "code": "...", "message": "..." } }`. "Login" means the header `Authorization: Bearer <token>`.

## Hub Contract

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| GET | `/health` | Check API health and database connectivity | nothing | 200, 503 |
| GET | `/game-info` | Read game metadata for the Library Game Hub | nothing | 200 |
| GET | `/results` | List finished games, players, and podium rankings | X-Hub-Key | 200, 400, 401 |

## Accounts

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| POST | `/auth/register` | Register a new PLAYER account | nothing | 201, 400, 409 |
| POST | `/auth/login` | Authenticate with school ID and password to receive a JWT | nothing | 200, 400, 401 |
| GET | `/auth/me` | Get the profile of the currently authenticated user | login | 200, 401 |
| GET | `/users` | List all user accounts (ADMIN only) | login | 200, 401, 403 |
| PATCH | `/users/{id}/role` | Change another user role (ADMIN only) | login | 200, 400, 401, 403, 404, 409 |

## Question Sets

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| GET | `/question-sets` | List question sets with pagination, search, and sorting | login | 200, 400, 401, 403 |
| POST | `/question-sets` | Create a new question set (HOST or ADMIN) | login | 201, 400, 401, 403 |
| GET | `/question-sets/{id}` | Read a single question set, optionally including its questions | login | 200, 400, 401, 403, 404 |
| PATCH | `/question-sets/{id}` | Update metadata on an unused question set | login | 200, 400, 401, 403, 404, 409 |
| DELETE | `/question-sets/{id}` | Delete an unused question set | login | 204, 400, 401, 403, 404, 409 |
| PUT | `/question-sets/{id}/cover` | Upload a PNG or JPEG cover image (max 1 MB) | login | 200, 400, 401, 403, 404, 413 |

## Questions

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| GET | `/question-sets/{id}/questions` | List all questions in a question set | login | 200, 401, 403, 404 |
| POST | `/question-sets/{id}/questions` | Add a question with 2 to 6 choices to an unused set | login | 201, 400, 401, 403, 409 |
| PATCH | `/question-sets/{id}/questions/{questionId}` | Update a question or its choices in an unused set | login | 200, 400, 404, 409 |
| DELETE | `/question-sets/{id}/questions/{questionId}` | Delete a question from an unused set | login | 204, 404, 409 |

## Sessions

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| POST | `/sessions` | Create a new game session with a 6-digit join code | login | 201, 400, 401, 403, 404 |
| GET | `/sessions/{code}` | Read game session details by 6-digit join code | nothing | 200, 400, 404 |
| PATCH | `/sessions/{code}` | Transition game status or advance the active question | login | 200, 400, 403, 404, 409 |
| GET | `/sessions/{code}/players` | List seated players and scores in a session | nothing | 200, 400, 404 |
| POST | `/sessions/{code}/players` | Join a waiting session or rejoin an existing seat | login | 200, 201, 400, 401, 404, 409 |

## Gameplay

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| GET | `/sessions/{code}/question` | Read the currently active question without revealing the answer | nothing | 200, 404, 409 |
| POST | `/sessions/{code}/answers` | Submit an answer to the active question and calculate speed points | login | 201, 400, 401, 403, 409 |
| GET | `/sessions/{code}/leaderboard` | Get ranked player leaderboard for a session | nothing | 200, 400, 404 |

