class AppError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}
class ValidationError extends AppError { constructor(msg) { super(msg, 400); } }
class AuthenticationError extends AppError { constructor(msg) { super(msg, 401); } }
class AuthorizationError extends AppError { constructor(msg) { super(msg, 403); } }
class NotFoundError extends AppError { constructor(msg) { super(msg, 404); } }
class ConflictError extends AppError { constructor(msg) { super(msg, 409); } }

module.exports = {
  AppError, ValidationError, AuthenticationError, AuthorizationError, NotFoundError, ConflictError
};