# HabitForge — Security Analysis & Threat Model

## 🎯 Task 1 — Identify Trust Boundaries

1. **React Frontend ↔ Express Backend**
   - **Description**: The boundary between the user's browser (React SPA) and the server API.
   - **What changes**: The backend does not trust any data originating from the frontend. Incoming data (headers, body, query parameters) crosses from an untrusted client environment into the backend and must undergo strict input validation and sanitization.

2. **Backend ↔ PostgreSQL Database**
   - **Description**: Communication between the Express server (via Prisma ORM) and the PostgreSQL database.
   - **What changes**: The database does not implicitly trust the backend to enforce data integrity. Data crosses into a strictly typed environment where schema constraints (e.g., unique keys, foreign keys, non-null fields) validate data integrity before storage.

3. **Authenticated ↔ Unauthenticated Requests**
   - **Description**: The boundary protected by the `authenticateRequired` middleware.
   - **What changes**: Requests crossing this boundary transition from an untrusted state to a partially trusted state. The JWT is validated, verifying the user's identity, and the `req.user` payload is injected for use in downstream authorization.

4. **User ↔ Admin Access**
   - **Description**: The boundary separating standard user capabilities from administrative privileges.
   - **What changes**: Trust level escalates. Operations crossing this boundary require explicit role-based authorization checks in the service layer to ensure standard users cannot access moderation or user management functions.

5. **Internal ↔ External Data Flow**
   - **Description**: The distinction between external user inputs and internal system-generated data (e.g., computed streaks).
   - **What changes**: Internal calculations (like longest streak derived from database rows) are highly trusted. External data modifying these values must be rejected or strictly validated, transforming external intent into safe internal operations.

---

## 🔄 Task 2 — Data Flow: Habit Check-In

**Scenario**: User clicks "Check In" in React frontend to when the check-in is stored and the streak updated.

**Step 1: Frontend Request Initiation**
- **Data Transmitted**: `habit_id` (URL), JWT token (Authorization header), check-in date/metadata (Body).
- **Boundary Crossed**: React Frontend ↔ Express Backend.
- **Validation/Transform**: No validation on the frontend. HTTP interceptor transforms the request by attaching the JWT.

**Step 2: Authentication Middleware (`authenticateRequired`)**
- **Data Transmitted**: JWT token.
- **Boundary Crossed**: Unauthenticated ↔ Authenticated Requests.
- **Validation/Transform**: JWT signature and expiration are validated. Token payload is transformed into the `req.user` object and attached to the request.

**Step 3: Route ↔ Service Layer Execution**
- **Data Transmitted**: `req.user.id`, `req.params.habit_id`, `req.body`.
- **Boundary Crossed**: Presentation Layer ↔ Business Logic Layer.
- **Validation/Transform**: Service validates business rules: checks if habit exists, verifies habit ownership (`habit.user_id === req.user.id`), and ensures no duplicate check-in exists for the given date. 

**Step 4: Service ↔ Repository ↔ Database**
- **Data Transmitted**: Validated `user_id`, `habit_id`, `date`, and streak increment commands.
- **Boundary Crossed**: Backend ↔ Database.
- **Validation/Transform**: Prisma transforms JavaScript objects into SQL queries. Database enforces schema constraints (e.g., unique constraints on `habit_id` + `date`).

**Step 5: Database ↔ Backend ↔ Frontend Response**
- **Data Transmitted**: Newly created check-in record and updated streak count.
- **Boundary Crossed**: Backend ↔ React Frontend.
- **Validation/Transform**: DB rows transformed to JSON objects. Frontend state is updated based on successful 201 response.

---

## 🛡️ Task 3 — STRIDE Threat Analysis

### **Spoofing — JWT Secret Default**
- **Affected component**: Backend Auth Service (`auth.service.js` / env config).
- **Attack scenario**: An attacker attempts to forge a JWT offline using a common default secret (e.g., "change-me"). Once forged, they inject the token into their browser and gain complete access to any user account by specifying their ID.
- **Current mitigation**: None (relies entirely on `.env` configuration correctness).
- **Risk level**: **High**

### **Tampering — Duplicate Check-In**
- **Affected component**: Backend Check-in Service (`checkin.service.js`).
- **Attack scenario**: A user bypasses frontend UI restrictions and fires dozens of simultaneous POST check-in requests. If service-layer validation is asynchronous and not atomic, multiple check-ins for the same day might slip through.
- **Current mitigation**: Database schema unique constraints (e.g., `UNIQUE(habit_id, check_in_date)`).
- **Risk level**: **Medium**

### **Repudiation — No Audit Trail**
- **Affected component**: Backend Services (`habit.service.js`, `checkin.service.js`).
- **Attack scenario**: A malicious or confused user deletes a habit or claims a check-in was maliciously added. The system lacks historical logs or soft-deletion, meaning the action cannot be traced or proven.
- **Current mitigation**: None.
- **Risk level**: **Low**

### **Information Disclosure — Unauthorized Access to Habits**
- **Affected component**: Backend Habit Service (`habit.service.js`).
- **Attack scenario**: An authenticated user modifies the `habit_id` in their GET or PATCH request to an ID belonging to another user. If ownership checks are missing, the API returns the victim's habit data.
- **Current mitigation**: Ownership checks in the service layer (potentially inconsistent).
- **Risk level**: **High**

### **Denial of Service — No Rate Limiting**
- **Affected component**: Backend Routes (`/api/auth/login`, `/api/habits/:id/checkins`).
- **Attack scenario**: An attacker runs a script to spam the login or check-in endpoints, exhausting server CPU (bcrypt hashing) or database connection pools, taking the service offline.
- **Current mitigation**: None.
- **Risk level**: **High**

### **Elevation of Privilege — Missing Admin Enforcement**
- **Affected component**: Backend Admin Routes (`/api/admin`).
- **Attack scenario**: A regular user discovers the `/api/admin/users` endpoint and issues a DELETE request. Because role validation is missing or incomplete, the server processes the request and deletes arbitrary users.
- **Current mitigation**: None (or incomplete).
- **Risk level**: **High**

---

## 🔐 Task 4 — Authentication & Authorization Vulnerabilities

1. **Vulnerability: Hardcoded/Fallback JWT Secret**
   - **Description**: If `JWT_SECRET` is missing from the environment, the app might fallback to a weak default string.
   - **Exploit**: Attackers can guess the secret and sign their own valid tokens containing any `user_id` or `role: admin`.
   - **Severity**: **Critical**

2. **Vulnerability: LocalStorage Token Storage (XSS Risk)**
   - **Description**: Storing the JWT in `localStorage` exposes it to Cross-Site Scripting (XSS).
   - **Exploit**: If the React app renders unsanitized user input (e.g., habit names), an attacker can inject malicious JavaScript to read `localStorage.getItem('habitforge_token')` and exfiltrate it.
   - **Severity**: **High**

3. **Vulnerability: Inconsistent Habit Ownership (IDOR)**
   - **Description**: The service layer relies on manual checks (`if (habit.userId !== req.user.id)`) to enforce ownership. These checks might be forgotten on newly added endpoints.
   - **Exploit**: Insecure Direct Object Reference (IDOR). A user requests `DELETE /api/habits/123` (where 123 is another user's habit) and successfully deletes it.
   - **Severity**: **High**

4. **Vulnerability: Missing Admin Role Enforcement**
   - **Description**: Admin routes check for authentication (`authenticateRequired`) but fail to verify the specific `admin` role before executing logic.
   - **Exploit**: Any logged-in user can access administrative endpoints, modify system configurations, or ban other users.
   - **Severity**: **Critical**

---

## 🛠️ Task 5 — Mitigation Plan

| Threat Addressed | Required Code Changes | Estimated Effort | Decision |
| :--- | :--- | :--- | :--- |
| **Missing Admin Enforcement** | Create `requireAdmin` middleware in `middleware/authMiddleware.js`. Apply to all `/api/admin` routes. | Small (<1h) | **Implement** |
| **Inconsistent Ownership Checks** | Centralize ownership validation in `habit.service.js` methods or introduce a generic validation utility. | Medium (1–3h) | **Implement** |
| **Weak JWT Secret** | Remove fallback values in `config/env.js`. Throw fatal error on startup if `JWT_SECRET` is missing. | Small (<1h) | **Implement** |
| **No Rate Limiting** | Add `express-rate-limit` middleware to `/api/auth` and global API router. | Small (<1h) | **Implement** |
| **LocalStorage XSS Risk** | Migrate to `HttpOnly` cookies for JWT storage via frontend/backend refactor. | Large (3h+) | **Accept** (Scope too large for uni project; rely on React's built-in XSS protection for now). |

---

## 📄 Task 6 — HabitForge Threat Model Document

### 1. System Overview
HabitForge is a layered Node.js/Express API with a React SPA frontend and a PostgreSQL database. It allows users to track habits, log daily check-ins, and manage accountability partners via JWT-based authentication. The system ensures robust data flow downward through routes, services, and repositories, but relies heavily on application-level logic to secure user data and permissions.

### 2. Trust Boundary Diagram

```text
       [ React SPA (Browser) ]
                 │
                 ▼
  ======= Trust Boundary ======= (Network / HTTP Interceptor)
                 │
                 ▼
     [ Express API (Backend) ]
    (Routes → Services → Repos)
                 │
                 ▼
  ======= Trust Boundary ======= (Prisma ORM / Network)
                 │
                 ▼
     [ PostgreSQL Database ]
```

### 3. Threat Table

| ID | Threat | STRIDE Category | Affected Component | Severity | Mitigation | Status |
|---|---|---|---|---|---|---|
| 01 | JWT Secret Fallback | Spoofing | `auth.service.js` | Critical | Enforce strict env variables | Planned |
| 02 | Missing Admin Enforcement | Elevation of Privilege | `/api/admin` routes | Critical | Add `requireAdmin` middleware | Planned |
| 03 | Unauthorized Habit Access (IDOR) | Information Disclosure | `habit.service.js` | High | Centralize ownership validation | Planned |
| 04 | JWT in LocalStorage (XSS) | Spoofing | Frontend Auth | High | Use HttpOnly Cookies | Accepted |
| 05 | No API Rate Limiting | Denial of Service | API Routes | Medium | Add `express-rate-limit` | Planned |
| 06 | Duplicate Check-In Submissions | Tampering | `checkin.service.js` | Medium | DB Unique Constraints | Mitigated |
| 07 | No Audit Logging | Repudiation | Service Layer | Low | Add basic console/winston logs | Accepted |

### 4. Accepted Risks
- **JWT in LocalStorage**: While using `HttpOnly` cookies is best practice for JWTs, configuring CSRF and CORS for cookies adds significant complexity. React automatically escapes strings to prevent XSS, mitigating the primary risk. This is acceptable for a local deployment/university project scope.
- **Lack of Audit Logs**: Implementing full soft-deletes and event sourcing for repudiation threats is overkill for a simple tracker. We accept the risk that users can permanently delete their own data without a historical trace.

### 5. Recommendations
To achieve production-readiness, the top 3 architectural changes required are:
1. **Remove JWT Fallbacks**: Crash the application on startup if the `JWT_SECRET` is missing. Never default to a weak key.
2. **Implement Role-Based Middleware**: Add a strict `requireAdmin` middleware to instantly patch privilege escalation vulnerabilities on admin endpoints.
3. **Standardize Ownership Checks**: Implement a consistent pattern in the service layer (e.g., a helper `validateOwner(resource, user)`) to prevent IDOR and ensure users can only ever view or modify their own habits.

## Diagrams

### Trust Boundaries
![Trust Boundaries Diagram](./diagrams/trust-boundaries.png)

### Data Flow: Habit Check-In
![Data Flow Diagram](./diagrams/data-flow-checkin.png)

## Mitigations

1. **React Frontend  Express Backend**:
   - Mitigation: Validate all incoming data and sanitize inputs.

2. **Backend  PostgreSQL Database**:
   - Mitigation: Use parameterized queries to prevent SQL injection.

3. **Authenticated  Unauthenticated Requests**:
   - Mitigation: Enforce JWT validation and expiration checks.

4. **User  Admin Access**:
   - Mitigation: Implement role-based access control (RBAC).

5. **Internal  External Data Flow**:
   - Mitigation: Validate and sanitize all external data before processing.
