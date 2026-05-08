# Trust Boundaries in HabitForge

## 1. React Frontend ↔ Express Backend
- **Description**: Communication between the React SPA and the Express API.
- **What Changes**:
  - Trust level: The backend does not trust the frontend.
  - Validation: All incoming requests must be validated (e.g., JWT tokens, input data).
  - Transformation: Data from the frontend is sanitized and transformed into backend-compatible formats.

## 2. Backend ↔ Database
- **Description**: Communication between the Express backend and the PostgreSQL database via Prisma ORM.
- **What Changes**:
  - Trust level: The database does not trust the backend.
  - Validation: Prisma enforces schema constraints (e.g., unique keys, foreign keys).
  - Transformation: Backend data is mapped to database tables and vice versa.

## 3. Authenticated vs Unauthenticated Requests
- **Description**: Differentiation between requests with and without valid JWT tokens.
- **What Changes**:
  - Trust level: Authenticated requests are trusted to a certain extent (e.g., user identity is verified).
  - Validation: JWT tokens are verified, and `req.user` is attached for authenticated requests.
  - Transformation: None.

## 4. User vs Admin Access
- **Description**: Differentiation between regular users and admin users.
- **What Changes**:
  - Trust level: Admin users have higher privileges.
  - Validation: Role-based checks are performed in the service layer.
  - Transformation: None.

## 5. Internal vs External Data Flow
- **Description**: Differentiation between data generated internally (e.g., streak calculations) and data provided externally (e.g., user input).
- **What Changes**:
  - Trust level: Internal data is trusted, while external data is not.
  - Validation: External data is validated and sanitized.
  - Transformation: External data is transformed into internal representations.