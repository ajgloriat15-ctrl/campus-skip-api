# Data dictionary

Generated from the database by `npm run docs:dictionary` on 2026-12-19, then described by hand.

### `answers`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `answer_id` | integer | no | auto number | ; PK | Stores answer id for this record. |
| `player_id` | integer | no |  | ; FK REFERENCES users(user_id) ON UPDATE CASCADE ON DELETE CASCADE; UNIQUE (uq_one_answer_per_question) | Stores player id for this record. |
| `question_id` | integer | no |  | ; FK REFERENCES question(question_id) ON UPDATE CASCADE ON DELETE CASCADE; UNIQUE (uq_one_answer_per_question) | Stores question id for this record. |
| `choices_index` | integer | no |  |  | Stores choices index for this record. |
| `is_correct` | boolean | no |  |  | Stores is correct for this record. |
| `answer_at` | timestamp with time zone | no | `CURRENT_TIMESTAMP` |  | Stores answer at for this record. |
| `session_id` | integer | yes |  | FK REFERENCES session(session_id) ON UPDATE CASCADE ON DELETE CASCADE; UNIQUE (uq_one_answer_per_question) | Stores session id for this record. |
| `points_awarded` | integer | no | `0` |  | Stores points awarded for this record. |

### `question`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `question_id` | integer | no | auto number | ; PK | Stores question id for this record. |
| `question_set__id` | integer | no |  | ; FK REFERENCES question_set(question_set_id) ON UPDATE CASCADE ON DELETE CASCADE | Stores question set  id for this record. |
| `question_text` | text | no |  |  | Stores question text for this record. |
| `question_type` | USER-DEFINED | no |  |  | Stores question type for this record. |
| `difficulty_level` | integer | no |  |  | Stores difficulty level for this record. |
| `time_limit_sec` | integer | no | `20` |  | Stores time limit sec for this record. |
| `correct_index` | integer | no |  |  | Stores correct index for this record. |

### `question_choices`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `question_choices_id` | integer | no | auto number | ; PK | Stores question choices id for this record. |
| `question_id` | integer | no |  | ; FK REFERENCES question(question_id) ON UPDATE CASCADE ON DELETE CASCADE | Stores question id for this record. |
| `choices_index` | integer | no |  |  | Stores choices index for this record. |
| `choices_text` | text | no |  |  | Stores choices text for this record. |

### `question_set`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `question_set_id` | integer | no | auto number | ; PK | Stores question set id for this record. |
| `user_id` | integer | no |  | ; FK REFERENCES users(user_id) ON UPDATE CASCADE ON DELETE CASCADE | Stores user id for this record. |
| `title` | character varying(80) | no |  |  | Stores title for this record. |
| `description` | text | yes |  |  | Stores description for this record. |
| `subject` | character varying(255) | no |  |  | Stores subject for this record. |
| `grase_level` | character varying(255) | no |  |  | Stores grase level for this record. |
| `created_at` | timestamp with time zone | no | `CURRENT_TIMESTAMP` |  | Stores created at for this record. |
| `picture` | character varying(255) | yes |  |  | Stores picture for this record. |

### `reward_claim`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `reward_claim_id` | integer | no | auto number | ; PK | Stores reward claim id for this record. |
| `player_id` | integer | no |  | ; FK REFERENCES users(user_id) ON UPDATE CASCADE ON DELETE CASCADE | Stores player id for this record. |
| `target_player_id` | integer | no |  | ; FK REFERENCES users(user_id) ON UPDATE CASCADE ON DELETE CASCADE | Stores target player id for this record. |
| `stage` | character varying(255) | no |  |  | Stores stage for this record. |
| `box_index` | character varying(255) | no |  |  | Stores box index for this record. |
| `points_rewarded` | integer | no | `0` |  | Stores points rewarded for this record. |
| `claimed_at` | timestamp with time zone | no | `CURRENT_TIMESTAMP` |  | Stores claimed at for this record. |

### `session`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `session_id` | integer | no | auto number | ; PK | Stores session id for this record. |
| `question_set_id` | integer | no |  | ; FK REFERENCES question_set(question_set_id) ON UPDATE CASCADE ON DELETE CASCADE | Stores question set id for this record. |
| `join_code` | character varying(20) | no |  |  | Stores join code for this record. |
| `statu` | USER-DEFINED | no | `'waiting'` |  | Stores statu for this record. |
| `duration_sec` | integer | no | `360` |  | Stores duration sec for this record. |
| `started_at` | timestamp with time zone | yes |  |  | Stores started at for this record. |
| `ended_at` | timestamp with time zone | yes |  |  | Stores ended at for this record. |
| `current_position` | integer | no | `0` |  | Stores current position for this record. |
| `question_started_at` | timestamp with time zone | yes |  |  | Stores question started at for this record. |

### `session_players`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `session_player_id` | integer | no | auto number | ; PK | Stores session player id for this record. |
| `user_id` | integer | no |  | ; FK REFERENCES users(user_id) ON UPDATE CASCADE ON DELETE RESTRICT; UNIQUE (uq_one_seat) | Stores user id for this record. |
| `session_id` | integer | no |  | ; FK REFERENCES session(session_id) ON UPDATE CASCADE ON DELETE CASCADE; UNIQUE (uq_one_seat); UNIQUE (uq_player_nickname) | Stores session id for this record. |
| `nickname` | character varying(24) | no |  | ; UNIQUE (uq_player_nickname) | Stores nickname for this record. |
| `score` | integer | no | `0` |  | Stores score for this record. |
| `session_rank` | integer | yes |  |  | Stores session rank for this record. |
| `current_stage` | character varying(255) | yes |  |  | Stores current stage for this record. |
| `time_penalty_sec` | integer | no | `0` |  | Stores time penalty sec for this record. |
| `token_expires_at` | timestamp with time zone | yes |  |  | Stores token expires at for this record. |
| `joined_at` | timestamp with time zone | no | `now()` |  | Stores joined at for this record. |
| `last_seen_at` | timestamp with time zone | yes |  |  | Stores last seen at for this record. |

### `users`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `user_id` | integer | no | auto number | ; PK | Stores user id for this record. |
| `email` | character varying(255) | no |  | ; UNIQUE (users_email_key) | Stores email for this record. |
| `password_hash` | character varying(60) | yes |  |  | Stores password hash for this record. |
| `role` | character varying(255) | no | `'player'` |  | Stores role for this record. |
| `created_at` | timestamp with time zone | no | `CURRENT_TIMESTAMP` |  | Stores created at for this record. |
| `school_id` | character varying(32) | no |  | ; UNIQUE (users_school_id_key) | Stores school id for this record. |
| `full_name` | character varying(100) | no |  |  | Stores full name for this record. |

