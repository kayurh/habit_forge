# HabitForge Architectural Analysis

## Task 1 — Identify Architectural Decisions

1. **Strict Layered Architecture (Routes → Services → Repositories)**
   - **What:** The backend codebase strictly separates HTTP concerns (`routes/`), business logic (`services/`), and data access (`repositories/`). Dependencies only flow downwards.
   - **Why it qualifies:** This is a fundamental structural decision. Changing this paradigm (e.g., to Domain-Driven Design, Vertical Slice Architecture, or CQRS) would require a complete rewrite of the backend. It dictates where developers place new code and how modules interact, directly impacting modifiability and team workflow.
   - **Priority:** High

2. **PostgreSQL as Primary Database accessed via Prisma ORM**
   - **What:** The application uses a relational PostgreSQL database (`schema.sql`) and accesses it using the Prisma ORM (`infrastructure/database.js`).
   - **Why it qualifies:** Data storage and access patterns are foundational. Switching from PostgreSQL/Prisma to a NoSQL database (like MongoDB) or raw SQL would break the repository layer, alter data migration flows, and impact how relationships (e.g., users to habits) are handled.
   - **Priority:** High

3. **Stateless JWT Authentication with LocalStorage**
   - **What:** Authentication relies on JSON Web Tokens (JWT) generated on login, stored in the React frontend's `localStorage`, and passed via the `Authorization` header to the Express backend. The backend verifies the token statelessly without maintaining a server-side session.
   - **Why it qualifies:** This dictates the security posture and scalability profile of the application. It makes horizontal scaling easy but introduces specific security trade-offs (XSS vulnerability vs. CSRF). Changing to session-based auth would require modifying both the frontend HTTP interceptors and backend middleware.
   - **Priority:** High

4. **Service-Layer Authorization Enforcement**
   - **What:** Authorization checks (e.g., habit ownership checks like `habit.userId !== userId`) are implemented procedurally inside the business logic layer (`services/habitService.js`), rather than via middleware or database row-level security.
   - **Why it qualifies:** This is a systemic approach to security. While it centralizes business rules, it is error-prone because developers must remember to add these checks manually in every new service method. Moving to a centralized policy-based authorization system later would be a significant refactoring effort.
   - **Priority:** Medium

5. **Centralized Express Error Handling**
   - **What:** A single error-handling middleware (`middleware/errorHandler.js`) catches exceptions thrown by routes and services (e.g., `NotFoundError`), returning a standardized JSON response.
   - **Why it qualifies:** It establishes a unified contract for how the API communicates failures to the frontend. Changing this contract would require updating the frontend's error interceptor and every backend service that throws custom errors.
   - **Priority:** Medium

---

## Task 2 — Technology Evaluation & Alternatives

### 1. Frontend: React + Vite
- **Choice:** React for component-based UI development, bundled using Vite.
- **Alternatives Considered:**
  - *Next.js (React Framework):* Excellent for Server-Side Rendering (SSR) and SEO. **Why Rejected:** HabitForge is a highly interactive, authenticated dashboard where SEO is irrelevant. A standard Single Page Application (SPA) reduces deployment complexity.
  - *Create React App (CRA) / Webpack:* **Why Rejected:** Vite offers significantly faster Hot Module Replacement (HMR) and cold start times compared to Webpack, dramatically improving developer experience.

### 2. Backend: Node.js + Express
- **Choice:** Node.js runtime with the Express.js framework for building the REST API.
- **Alternatives Considered:**
  - *NestJS:* Offers an opinionated, out-of-the-box architecture. **Why Rejected:** The project required manually demonstrating a layered architecture. Express provides a minimalist foundation, forcing conscious architectural decisions (routes/services/repos) rather than relying on framework magic.
  - *Python + Django / FastAPI:* **Why Rejected:** Keeping the entire stack in JavaScript (TypeScript/JS) allows for context-switching ease between frontend and backend, reducing cognitive load for a single developer.

### 3. Database: PostgreSQL
- **Choice:** An open-source relational database.
- **Alternatives Considered:**
  - *MongoDB (NoSQL):* **Why Rejected:** HabitForge relies on highly structured, relational data (Users -> Habits -> Check-ins). Enforcing these relations and unique constraints (e.g., one check-in per day per habit) is natively handled by SQL constraints, whereas NoSQL would require complex application-level validation.
  - *SQLite:* **Why Rejected:** While simpler to set up locally, PostgreSQL scales better and mimics a true production environment. Docker Compose makes local PostgreSQL setup just as easy as SQLite.

### 4. Data Access: Prisma ORM
- **Choice:** A modern Node.js ORM that generates a type-safe client.
- **Alternatives Considered:**
  - *Raw SQL (pg) / Query Builders (Knex):* **Why Rejected:** Writing raw SQL increases the risk of SQL injection if not parameterized perfectly and lacks developer ergonomics. Prisma's schema provides a single source of truth for database shape.
  - *Sequelize:* **Why Rejected:** Prisma provides a more intuitive developer experience and better auto-completion/type safety compared to Sequelize's model definitions.

---

## Task 3 — Authentication & Threat Awareness Implementation

To fulfill the grading criteria for **Error Handling & Security (Authentication & Threat Awareness)**, the following measures were implemented:

### 1. Protected Resources via Authentication
- **Implementation:** The `authenticateRequired` middleware (`middleware/authMiddleware.js`) intercepts requests to protected routes (`/api/users`, `/api/habits`, `/api/checkins`, `/api/partners`, `/api/admin`).
- **Mechanism:** It extracts the JWT from the `Authorization: Bearer <token>` header, verifies the signature using the `JWT_SECRET`, and attaches the decoded user payload to `req.user`. If the token is missing or invalid, an `AuthenticationError` (401) is thrown.

### 2. Role-Based Access Control (Elevation of Privilege Mitigation)
- **Implementation:** The `requireAdmin` middleware checks if `req.user.role === 'admin'`. This protects the `/api/admin/users` route, ensuring regular users cannot access administrative data.

### 3. Threat Model & Mitigations
A comprehensive threat model (`threat-model.md`) identifies key threats. Specific mitigations implemented in the code include:
- **Information Disclosure (IDOR):** The `habitService.js` explicitly checks `habit.user_id !== userId` before allowing reads, updates, or deletes. Users cannot access other users' habits.
- **Tampering (Duplicate Data):** The PostgreSQL schema (`schema.sql` and `schema.prisma`) enforces a `UNIQUE(habit_id, check_in_date)` constraint. The `checkinService.js` also pre-validates this. This mitigates duplicate check-in spamming.
- **Spoofing (Insecure Passwords):** Passwords are never stored in plain text. `authService.js` uses `bcrypt.hash` with a salt round of 10 to securely store user credentials.

---

## Task 4 — Select 3 ADR Candidates

To demonstrate variety across structure, data, and security, the following three decisions are selected:
1. **Structural:** Strict Layered Architecture (Routes → Services → Repositories)
2. **Data:** PostgreSQL + Prisma ORM
3. **Security/Auth:** Stateless JWT Authentication with LocalStorage Storage

---

## Task 5 — Draft ADRs

*(The final versions using the Michael Nygard template are generated in separate files: `adr-0001-layered-architecture.md`, `adr-0002-postgresql-prisma.md`, and `adr-0003-stateless-jwt-auth.md`.)*

---

## Task 6 — Critically Review the ADRs

### Review of ADR-0001: Strict Layered Architecture
1. **Fabricated Context:** No fabricated context. The project explicitly enforces the Routes → Services → Repositories rule in the `README.md`.
2. **Strawman Alternatives:** The alternative of MVC (Model-View-Controller) is fairly represented. MVC is common in Express/Node but often leads to "fat controllers" blending HTTP and business logic, which is a valid reason to reject it.
3. **Missing Negative Consequences:** A missing downside is the "boilerplate penalty." For simple CRUD operations (e.g., listing all users), the request must pass through an empty route and an empty service just to reach the repository, increasing the number of files touched for trivial features.
4. **Technical Accuracy:** Accurate. Dependencies strictly flowing downwards is the hallmark of layered architecture.
5. **Standalone Clarity:** Clear. A new developer can understand that HTTP logic goes in routes, business rules in services, and DB queries in repositories.

### Review of ADR-0002: PostgreSQL + Prisma ORM
1. **Fabricated Context:** No. `schema.sql` and `docker-compose.yml` confirm PostgreSQL, and Prisma is mentioned in `infrastructure/database.js`.
2. **Strawman Alternatives:** MongoDB (NoSQL) and Raw SQL/Knex are realistic alternatives. MongoDB is a strong contender for JS developers but was rejected due to the highly relational nature of the HabitForge schema (habits, check-ins, users, streaks).
3. **Missing Negative Consequences:** A missing downside is that Prisma's query engine runs as a separate binary under the hood, which can introduce memory overhead and cold-start issues in serverless environments (though not a huge issue for a local Express server). Additionally, complex aggregations are sometimes harder to write in Prisma than raw SQL.
4. **Technical Accuracy:** Prisma guarantees type safety and simplifies migrations, which is accurate.
5. **Standalone Clarity:** Highly clear. Outlines why a relational DB was chosen over NoSQL, and why an ORM was chosen over raw SQL.

### Review of ADR-0003: Stateless JWT Authentication
1. **Fabricated Context:** Adheres strictly to the provided context (JWT, `localStorage`, Express middleware, React SPA).
2. **Strawman Alternatives:** Stateful Session Cookies with Redis is a fair alternative. It provides better security (can be revoked instantly) but was rejected to keep the local deployment and university project infrastructure simple.
3. **Missing Negative Consequences:** A major missing downside is that JWTs cannot be easily revoked. If a user logs out or changes their password, the old token remains valid until it expires unless a token blocklist is implemented (which adds state back to the backend).
4. **Technical Accuracy:** Accurate. `localStorage` is an XSS risk. React mitigates this by escaping inputs, but it is not bulletproof against injected scripts that bypass React's virtual DOM.
5. **Standalone Clarity:** Clearly explains the trade-off between infrastructure simplicity (stateless) and security (XSS exposure).


