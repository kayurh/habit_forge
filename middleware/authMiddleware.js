const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/env');
const { AuthenticationError, AuthorizationError } = require('../errors');

function authenticateRequired(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new AuthenticationError('No token provided'));
  }
  const token = authHeader.substring(7);
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    next(new AuthenticationError('Invalid token'));
  }
}

function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return next(new AuthorizationError('Admin privileges required'));
  }
  next();
}

module.exports = { authenticateRequired, requireAdmin };
