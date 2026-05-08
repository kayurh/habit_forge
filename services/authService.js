const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userRepository = require('../repositories/userRepository');
const { JWT_SECRET } = require('../config/env');
const { ValidationError, AuthenticationError, ConflictError } = require('../errors');

async function register(email, password) {
  if (!email || !password) throw new ValidationError('Email and password are required');
  
  const existingUser = await userRepository.findByEmail(email);
  if (existingUser) throw new ConflictError('Email already in use');

  const password_hash = await bcrypt.hash(password, 10);
  const user = await userRepository.create({ email, password_hash });
  
  return { id: user.id, email: user.email };
}

async function login(email, password) {
  if (!email || !password) throw new ValidationError('Email and password are required');

  const user = await userRepository.findByEmail(email);
  if (!user) throw new AuthenticationError('Invalid credentials');

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) throw new AuthenticationError('Invalid credentials');

  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '24h' });
  return { token, user: { id: user.id, email: user.email, role: user.role } };
}

module.exports = { register, login };
