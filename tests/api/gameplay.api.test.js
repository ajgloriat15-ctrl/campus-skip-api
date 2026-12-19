const { app, request, bearer } = require('../setup/helpers');
const { sequelize } = require('../../src/models');

afterAll(() => sequelize.close());

describe('Question Bank & Gameplay Flow', () => {
  test('host creates set + question, players join, answer, and close game', async () => {
    const hostAuth = await bearer('2099-0001');
    const otherHostAuth = await bearer('2099-0010');
    const player1Auth = await bearer('2099-0002');
    const player2Auth = await bearer('2099-0003');

    // Create question set
    const setRes = await request(app)
      .post('/api/v1/question-sets')
      .set('Authorization', hostAuth)
      .send({ title: 'Jest Test Set', subject: 'CS', grade_level: '3rd Year' });
    expect(setRes.status).toBe(201);
    const setId = setRes.body.id;

    // Other host gets 403
    const forbidRes = await request(app)
      .patch(`/api/v1/question-sets/${setId}`)
      .set('Authorization', otherHostAuth)
      .send({ title: 'Stolen' });
    expect(forbidRes.status).toBe(403);

    // Reject question with two correct choices (400)
    const badQRes = await request(app)
      .post(`/api/v1/question-sets/${setId}/questions`)
      .set('Authorization', hostAuth)
      .send({
        prompt: 'Two right answers?',
        choices: [
          { text: 'A', is_correct: true },
          { text: 'B', is_correct: true },
        ],
      });
    expect(badQRes.status).toBe(400);

    // Add valid question (201)
    const qRes = await request(app)
      .post(`/api/v1/question-sets/${setId}/questions`)
      .set('Authorization', hostAuth)
      .send({
        prompt: 'What does HTTP 201 mean?',
        choices: [
          { text: 'Created', is_correct: true },
          { text: 'Not Found', is_correct: false },
        ],
      });
    expect(qRes.status).toBe(201);

    // List question sets with pagination (200)
    const listRes = await request(app)
      .get('/api/v1/question-sets?page=1&limit=5')
      .set('Authorization', hostAuth);
    expect(listRes.status).toBe(200);
    expect(listRes.body.meta).toBeDefined();

    // Start game session (201)
    const sessRes = await request(app)
      .post('/api/v1/sessions')
      .set('Authorization', hostAuth)
      .send({ question_set_id: setId });
    expect(sessRes.status).toBe(201);
    const code = sessRes.body.code;

    // Nonexistent session returns 404
    expect((await request(app).get('/api/v1/sessions/999999')).status).toBe(404);

    // Player 1 joins (201) and rejoins (200)
    const join1 = await request(app)
      .post(`/api/v1/sessions/${code}/players`)
      .set('Authorization', player1Auth)
      .send({ nickname: 'JestRunner' });
    expect(join1.status).toBe(201);

    const rejoin1 = await request(app)
      .post(`/api/v1/sessions/${code}/players`)
      .set('Authorization', player1Auth)
      .send({ nickname: 'JestRunner' });
    expect(rejoin1.status).toBe(200);
    expect(rejoin1.body.rejoined).toBe(true);

    // Duplicate nickname returns 409 NICKNAME_TAKEN
    const dupNick = await request(app)
      .post(`/api/v1/sessions/${code}/players`)
      .set('Authorization', player2Auth)
      .send({ nickname: 'JestRunner' });
    expect(dupNick.status).toBe(409);
    expect(dupNick.body.error.code).toBe('NICKNAME_TAKEN');

    // Start game (RUNNING -> 200)
    const startRes = await request(app)
      .patch(`/api/v1/sessions/${code}`)
      .set('Authorization', hostAuth)
      .send({ status: 'RUNNING' });
    expect(startRes.status).toBe(200);

    // Read active question (200)
    const activeQ = await request(app).get(`/api/v1/sessions/${code}/question`);
    expect(activeQ.status).toBe(200);
    const question = activeQ.body.question;

    // Submit answer (201) and duplicate answer (409)
    const ansRes = await request(app)
      .post(`/api/v1/sessions/${code}/answers`)
      .set('Authorization', player1Auth)
      .send({ question_id: question.id, choice_id: question.choices[0].id });
    expect(ansRes.status).toBe(201);
    expect(ansRes.body.is_correct).toBe(true);

    const dupAns = await request(app)
      .post(`/api/v1/sessions/${code}/answers`)
      .set('Authorization', player1Auth)
      .send({ question_id: question.id, choice_id: question.choices[0].id });
    expect(dupAns.status).toBe(409);

    // Leaderboard (200) and close game (200)
    const lbRes = await request(app).get(`/api/v1/sessions/${code}/leaderboard`);
    expect(lbRes.status).toBe(200);
    expect(lbRes.body.leaderboard[0].nickname).toBe('JestRunner');

    const closeRes = await request(app)
      .patch(`/api/v1/sessions/${code}`)
      .set('Authorization', hostAuth)
      .send({ status: 'CLOSED' });
    expect(closeRes.status).toBe(200);
  });
});
