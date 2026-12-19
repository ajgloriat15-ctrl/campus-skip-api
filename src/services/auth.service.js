const userRepository = require('../repositories/user.repository');
const password = require('../security/password');
const token = require('../security/token');
const env = require('../config/env');
const { unauthorized, notFound, conflict } = require('../errors/app-error');

async function register({ school_id, full_name, email, password: plainPassword }) {
  const password_hash = await password.hash(plainPassword);
  return userRepository.create({
    school_id,
    full_name,
    email,
    password_hash,
    role: 'PLAYER',
  });
}

async function login({ school_id, password: plainPassword }) {
  const user = await userRepository.findForLogin(school_id);
  const ok = await password.matches(plainPassword, user ? user.password_hash : null);
  if (!ok) {
    throw unauthorized('Invalid school ID or password.', 'INVALID_CREDENTIALS');
  }
  return {
    token: token.issue(user),
    token_type: 'Bearer',
    expires_in: env.jwt.expiresIn,
    user,
  };
}

function listUsers() {
  return userRepository.findAll();
}

async function changeRole(targetUserId, newRole, actor) {
  if (Number(targetUserId) === Number(actor.user_id)) {
    throw conflict('SELF_ROLE_CHANGE', 'You cannot change your own role.');
  }
  const user = await userRepository.findById(targetUserId);
  if (!user) {
    throw notFound('USER_NOT_FOUND', `No account has the id ${targetUserId}.`);
  }
  return userRepository.update(user, { role: newRole });
}

module.exports = { register, login, listUsers, changeRole };
