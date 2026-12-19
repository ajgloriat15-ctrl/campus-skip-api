jest.mock('../../src/repositories/user.repository');
jest.mock('../../src/security/password');

const userRepository = require('../../src/repositories/user.repository');
const password = require('../../src/security/password');
const authService = require('../../src/services/auth.service');

beforeEach(() => {
  jest.clearAllMocks();
});

test('unknown school ID and wrong password throw the exact same 401 INVALID_CREDENTIALS error', async () => {
  userRepository.findForLogin.mockResolvedValue(null);
  password.matches.mockResolvedValue(false);

  let unknownErr;
  try {
    await authService.login({ school_id: '9999-9999', password: 'WrongPassword1' });
  } catch (err) {
    unknownErr = err;
  }

  userRepository.findForLogin.mockResolvedValue({
    user_id: 1,
    school_id: '2099-0001',
    password_hash: '$2b$10$validhash',
  });
  password.matches.mockResolvedValue(false);

  let wrongPassErr;
  try {
    await authService.login({ school_id: '2099-0001', password: 'WrongPassword1' });
  } catch (err) {
    wrongPassErr = err;
  }

  expect(unknownErr).toMatchObject({ status: 401, code: 'INVALID_CREDENTIALS', message: wrongPassErr.message });
});

test('changeRole blocks an admin from changing their own role', async () => {
  await expect(
    authService.changeRole(8, 'PLAYER', { user_id: 8, role: 'ADMIN' })
  ).rejects.toMatchObject({ status: 409, code: 'SELF_ROLE_CHANGE' });
});
