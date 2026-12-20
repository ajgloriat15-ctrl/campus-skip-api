# Development journey: Campus Skip API

Student: Allen Jay G. Gloriat ? Section: BSCS 3-2 ? Group: Team 6

One entry per milestone, written the week completed. Newest at the bottom.

## M1 ? Accounts, passwords and tokens
- Dates worked: Dec 19, 2026 ? Time spent: 2 hours
- Goal: Replace header-based demo auth with bcrypt password hashing, JWT login, and admin user management.
- What I built: src/validators/auth.validator.js, src/services/auth.service.js, src/controllers/auth.controller.js, src/routes/auth.routes.js, src/routes/user.routes.js, and demo-passwords seeder.
- Problem I hit: Sequelize bulkUpdate parsed $2b inside the bcrypt hash as a named bind parameter.
- How I solved it: Switched the seeder update query to parameterized SQL replacements (:hash).
- Decision I made and why: Kept defaultScope excluding password_hash on User so hashes never leak in responses.
- Changes to my design set: Updated users password_hash column to nullable STRING(60).
- What I would explain to a classmate: Always compare passwords against a dummy hash when an account does not exist so timing does not leak valid school IDs.

## M2 ? The question bank
- Dates worked: Dec 19, 2026 ? Time spent: 2 hours
- Goal: Add paginated question-set listing, nested questions and choices, and cover image uploads.
- What I built: Question and QuestionChoice models, question.repository.js, question.service.js, question.controller.js, and PUT /question-sets/:id/cover with multer.
- Problem I hit: The oversize fixture in Postman was under 1 MB and returned 200 instead of 413.
- How I solved it: Generated a 1.1 MB PNG fixture file in postman/fixtures/oversize.png so multer reliably enforces the 1 MB limit.
- Decision I made and why: Locked edits and deletes on question sets already referenced by a game session (409 QUESTION_SET_IN_USE).

## M3 ? Gameplay
- Dates worked: Dec 19, 2026 ? Time spent: 2 hours
- Goal: Deliver active questions without exposing answers, score responses by speed, and compute leaderboards.
- What I built: src/services/scoring.js, src/services/gameplay.service.js, src/controllers/gameplay.controller.js, and add-gameplay-columns migration.
- Problem I hit: Postman /results verification initially sent X-Hub-Api-Key instead of X-Hub-Key.
- How I solved it: Aligned the Postman header to X-Hub-Key matching src/middlewares/hub-key.js.
- Decision I made and why: Added a composite unique constraint on (session_id, player_id, question_id) to guarantee one answer per player per question.

## M4 ? Automated tests and server preparation
- Dates worked: Dec 19, 2026 ? Time spent: 1.5 hours
- Goal: Configure CORS, Helmet, DATABASE_URL, Render Blueprint, and achieve over 60% Jest test coverage.
- What I built: Updated src/app.js, src/config/env.js, src/config/database.js, render.yaml, and 8 Jest unit/HTTP test files.
- Problem I hit: An accidental duplicate file uestion.service.js lowered overall coverage.
- How I solved it: Removed the stray file, bringing line coverage to 83.67% across 25 tests.

## M5 ? API documentation and deployment
- Dates worked: Dec 20, 2026 ? Time spent: 1.5 hours
- Goal: Document all API endpoints in OpenAPI 3.0.3, mount Swagger UI, and prepare Render production deployment.
- What I built: src/docs/openapi.yaml (26 documented operations) and src/routes/docs.routes.js mounted at /api/v1/openapi.json and /api/v1/docs.

## M6 ? The SE1 portfolio and the release
- Dates worked: Dec 20, 2026 ? Time spent: 1 hour
- Goal: Complete the SE1 technical specification, data dictionary, API reference, user guide, SE2 handoff, diagrams, and v1.0.0 release.
- What I built: Generated data-dictionary.md and api-reference.md, completed all markdown docs, and exported the 6 architecture and UML diagrams.

## M7 ? The Test Report
- Dates worked: Dec 20, 2026 ? Time spent: 1 hour
- Goal: Verify all endpoints locally and on Render across the 8 required testing tools and complete CS313_Test_Report_Template.pdf.
