# Technical specification: Campus Skip API

Version 1.0.0, SE1 final build. Developer: Allen Jay G. Gloriat (ajgloriat15-ctrl), BSCS 3-2. Group: Team 6.

## 1. Purpose and scope

Campus Skip is a solo and multiplayer quiz-door game built for the SorSU Bulan Campus library. Hosts create question sets and open 6-digit game lobbies; players join, answer timed questions, and earn speed-based points. Hub Contract v1.3 exposes finished game results to the Library Game Hub. SE1 covers this Node.js, Express, and PostgreSQL backend API; SE2 will add the web frontend client.

## 2. Architecture

![Architecture](diagrams/architecture.png)

Requests pass through Helmet security headers, CORS origin validation, Morgan logging, JSON body parsing, JWT authentication (currentUser), role authorization (requireUser), express-validator rules, controllers, services, and Sequelize repositories.

| Layer | Folder | Responsibility | Never |
|---|---|---|---|
| Routes | src/routes | Map HTTP verbs and URLs to middleware and controllers | Run database queries or business logic |
| Validators | src/validators | Validate and sanitize params, queries, and request bodies | Touch the database or send responses |
| Controllers | src/controllers | Parse validated input and format JSON HTTP responses | Contain SQL or business rules |
| Services | src/services | Enforce game rules, permissions, transitions, and scoring | Read raw Express req or res objects |
| Repositories | src/repositories | Execute Sequelize queries and transactions | Enforce HTTP status codes |
| Models | src/models | Define table schemas, scopes, and associations | Handle HTTP requests |

## 3. Data

8 PostgreSQL tables documented in [data-dictionary.md](data-dictionary.md).

![ERD](diagrams/erd.png)

Database constraints (unique school IDs, unique emails, one seat per player per session, unique nicknames per session, one answer per player per question, and foreign keys) map to 409 Conflict codes in src/errors/constraint-map.js.

## 4. Security

| Concern | Decision |
|---|---|
| Passwords | Hashed with bcryptjs (10 salt rounds); excluded from default Sequelize scope |
| Login and tokens | HS256 signed JWTs via jsonwebtoken; verified per request against live database state |
| Roles | PLAYER, HOST, and ADMIN enforced server-side via requireUser middleware |
| Input | Validated with express-validator; multipart uploads restricted to 1 MB PNG/JPEG |
| Trust boundary | Server controls join codes, active question index, elapsed time, and score calculation |
| Browsers (CORS) | Restricted to origins listed in CORS_ORIGINS |
| The Hub | GET /results protected by timing-safe X-Hub-Key header verification |

## 5. Quality

25 automated Jest tests across 8 test files (unit tests with jest.mock and HTTP tests with Supertest) achieving 83.67% line coverage, 77 Postman/Newman requests with 79 passing assertions, and full ci-check verification.

## 6. Deployment

Configured via render.yaml on Render (Singapore region) with managed PostgreSQL and start command npm run start:render. Free-plan instances sleep after inactivity and wake on the first request.

## 7. Decisions and their reasons

| Decision | Reason | Alternative not taken |
|---|---|---|
| Pure pointsFor function in scoring.js | Deterministic unit testing without database setup | Computing scores inside SQL triggers |
| Fresh DB user lookup in currentUser | Admin role promotions take effect immediately | Trusting stale role claims inside JWT |
| Freezing question sets used in sessions | Protects historical match integrity and auditability | Allowing edits to active/past sets |
