const { app, request, bearer } = require('../setup/helpers');
const { sequelize } = require('../../src/models');

afterAll(() => sequelize.close());

describe('Auth & Users API', () => {
  test('registers a new account as PLAYER even when body asks for ADMIN', async () => {
    const res = await request(app).post('/api/v1/auth/register').send({
      school_id: '2026-7701',
      full_name: 'Test Player',
      email: 'test7701@campus.test',
      password: 'Password123',
      role: 'ADMIN',
    });
    expect(res.status).toBe(201);
    expect(res.body.user.role).toBe('PLAYER');
    expect(res.body.user.password_hash).toBeUndefined();
  });

  test('rejects duplicate school_id with 409 SCHOOL_ID_TAKEN', async () => {
    const res = await request(app).post('/api/v1/auth/register').send({
      school_id: '2026-7701',
      full_name: 'Dup Player',
      email: 'dup7701@campus.test',
      password: 'Password123',
    });
    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe('SCHOOL_ID_TAKEN');
  });

  test('rejects weak password with 400 VALIDATION_FAILED', async () => {
    const res = await request(app).post('/api/v1/auth/register').send({
      school_id: '2026-7702',
      full_name: 'Weak User',
      email: 'weak7702@campus.test',
      password: 'abc',
    });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_FAILED');
  });

  test('GET /auth/me returns account for valid Bearer token and 401 without token', async () => {
    expect((await request(app).get('/api/v1/auth/me')).status).toBe(401);
    const auth = await bearer('2099-0001');
    const res = await request(app).get('/api/v1/auth/me').set('Authorization', auth);
    expect(res.status).toBe(200);
    expect(res.body.user.school_id).toBe('2099-0001');
  });

  test('admin can list users and promote a user role, player gets 403', async () => {
    const playerAuth = await bearer('2099-0002');
    expect((await request(app).get('/api/v1/users').set('Authorization', playerAuth)).status).toBe(403);

    const adminAuth = await bearer('2099-0099');
    const listRes = await request(app).get('/api/v1/users').set('Authorization', adminAuth);
    expect(listRes.status).toBe(200);
    const target = listRes.body.find((u) => u.school_id === '2026-7701');

    const patchRes = await request(app)
      .patch(`/api/v1/users/${target.id}/role`)
      .set('Authorization', adminAuth)
      .send({ role: 'HOST' });
    expect(patchRes.status).toBe(200);
    expect(patchRes.body.user.role).toBe('HOST');
  });
});
