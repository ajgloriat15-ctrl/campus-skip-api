# SE2 handoff: building the Campus Skip frontend

## Connection

| Item | Value |
|---|---|
| Base URL (production) | https://onrender.com |
| Base URL (local) | http://localhost:3001/api/v1 |
| Contract | Hub Contract v1.3; Swagger UI at /api/v1/docs/, src/docs/openapi.yaml |
| CORS | Add the SE2 frontend origin (e.g. http://localhost:5173 or production URL) to CORS_ORIGINS |
| Login | Store the JWT from POST /auth/login and send Authorization: Bearer <token>; redirect to login on 401 |
| First request | Render free tier sleeps after inactivity; handle a ~30 second cold start on the first call |

## Screens and the endpoints they use

| Screen | Endpoints |
|---|---|
| Login and Register | POST /auth/register, POST /auth/login, GET /auth/me |
| Host Question Bank | GET /question-sets, POST /question-sets, GET/PATCH/DELETE /question-sets/:id, PUT /question-sets/:id/cover, POST/PATCH/DELETE /question-sets/:id/questions |
| Lobby and Gameplay | POST /sessions, GET/PATCH /sessions/:code, GET/POST /sessions/:code/players, GET /sessions/:code/question, POST /sessions/:code/answers, GET /sessions/:code/leaderboard |
| Admin Dashboard | GET /users, PATCH /users/:id/role |

## Known limits and the SE2 backlog

1. Add WebSockets or Server-Sent Events (SSE) so players receive question transitions without polling.
2. Migrate cover image uploads from local disk storage to persistent cloud object storage.
3. Implement refresh tokens or silent session renewal before the 1-hour JWT expiration.
