const { unauthorized, forbidden } = require('../errors/app-error');

function requireUser(...roles) {
  const allowed = roles.map((r) => String(r).toUpperCase());
  return function guard(req, res, next) {
    if (!req.user) throw unauthorized();
    const userRole = String(req.user.role || '').toUpperCase();
    if (allowed.length > 0 && !allowed.includes(userRole)) {
      throw forbidden(`Only these roles may do this: ${roles.join(', ')}.`);
    }
    next();
  };
}

module.exports = requireUser;
