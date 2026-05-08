# ADR-0003: Stateless JWT Authentication with LocalStorage

## Status
Accepted

## Date
2026-05-04

## Context
The HabitForge frontend is a React Single Page Application (SPA) communicating with an Express REST API. We need a mechanism to securely identify users, persist their login state, and authorize requests across trust boundaries.

Constraints:
- Local development context for a university project.
- No external authentication services (e.g., Auth0, Firebase).
- Backend should remain stateless to minimize infrastructure dependencies (no Redis caching required).

## Decision
We will implement stateless authentication using **JSON Web Tokens (JWT)**.
- The backend will sign a JWT on login and return it to the client.
- The React frontend will store the token in the browser's `localStorage`.
- The frontend will attach the token as a `Bearer` token in the `Authorization` header for all protected API requests.
- The backend will verify the token statelessly via Express middleware.

## Alternatives Considered
- **Stateful Session Cookies (with Redis/Memory):** The server generates a session ID, stores it in a database/cache, and sends it as a cookie.
  - *Why it was rejected:* Requires additional infrastructure (Redis or database lookups on every request) to manage session state. This violates the desire for a simple, stateless backend architecture.
- **JWT Stored in HttpOnly Cookies:** The server sends the JWT in a cookie that JavaScript cannot read, mitigating XSS.
  - *Why it was rejected:* Managing `HttpOnly` cookies requires configuring complex CORS policies, CSRF (Cross-Site Request Forgery) protection tokens, and exact domain matching. This overhead was deemed too high for a local university project.

## Consequences

### Positive
- **Stateless Backend:** The Express server does not need to query the database or a cache to verify a user's logged-in status; it only needs to verify the JWT signature.
- **Simplicity:** Easy to implement on the frontend using basic HTTP interceptors (e.g., Axios or Fetch wrapper).
- **Scalability:** The backend can easily scale horizontally without worrying about sticky sessions or centralized session stores.

### Negative
- **XSS Vulnerability:** Storing tokens in `localStorage` exposes them to Cross-Site Scripting (XSS) attacks. If an attacker injects malicious scripts into the React app, they can easily steal the token.
- **Revocation Difficulties:** Because the token is stateless, it cannot be easily revoked before its expiration time. If a user logs out or changes their password, the token remains valid until it expires (unless a backend blocklist is implemented, which reintroduces state).

### Neutral
- Reliance on the React framework's auto-escaping features to mitigate the primary vector of XSS attacks.
- Requires careful tuning of JWT expiration times (e.g., 1 hour) to balance security and user experience.
