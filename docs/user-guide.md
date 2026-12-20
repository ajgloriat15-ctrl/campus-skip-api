# User guide: Campus Skip API

How each kind of user works with the API. Base URL: https://onrender.com. Every endpoint can be tried in Swagger UI at /api/v1/docs/.

## Players

1. Register an account via POST /auth/register (created with role PLAYER).
2. Log in via POST /auth/login and keep the returned Bearer token.
3. Join a waiting game via POST /sessions/{code}/players; rejoining the same session returns 200 with the existing seat.
4. Read the active question via GET /sessions/{code}/question and submit answers via POST /sessions/{code}/answers.
5. Check standings anytime via GET /sessions/{code}/leaderboard.

A player counts as having completed a game when they have submitted answers to all questions in that session.

## Hosts

1. Create a question set via POST /question-sets, add questions via POST /question-sets/{id}/questions, and optionally upload a cover via PUT /question-sets/{id}/cover.
2. Start a game session via POST /sessions and share the 6-digit join code.
3. Start the match (status RUNNING), advance questions (current_position), and end the game (status CLOSED) via PATCH /sessions/{code}.

## Admins

Admins view all accounts via GET /users and promote or update roles via PATCH /users/{id}/role. On a fresh deployment, the initial admin account is seeded from ADMIN_SCHOOL_ID and ADMIN_PASSWORD.

## The Library Game Hub

The Library Game Hub calls GET /results with the X-Hub-Key header (and optional ?since= ISO timestamp) to retrieve finished games, participant scores, and top-3 podium rankings.

## When something goes wrong

Every error returns { "error": { "code", "message" } } with standard HTTP statuses: 400 (VALIDATION_FAILED), 401 (AUTH_REQUIRED / INVALID_CREDENTIALS), 403 (FORBIDDEN), 404 (NOT_FOUND), 409 (NICKNAME_TAKEN / ALREADY_ANSWERED / QUESTION_SET_IN_USE), and 413 (FILE_TOO_LARGE).
