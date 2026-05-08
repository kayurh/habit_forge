# Project Files Summary

## Documentation
- **README.md**: Describes the backend project structure, architectural rules (layered architecture: routes -> services -> repositories), and provides npm scripts to run the server or tests.
- **api-design.md**: Outlines the REST API endpoints for the HabitForge application, detailing authentication, users, habits, check-ins, accountability partners, and admin endpoints.
- **data-flow-habit-checkin.md**: Explains the data flow for the habit check-in process, detailing steps from the React frontend, through the Express backend, service layer, repository layer, and down to the database, including trust boundaries and validation steps.
- **openapi.yaml**: OpenAPI 3.0.0 specification defining the API schema, including endpoints, parameters, request bodies, and responses for Auth, Users, and Habits.
- **server-architecture.md**: Provides a comprehensive overview of the folder structure and responsibilities of each file in the layered architecture, including routes, services, repositories, middleware, and database configuration.
- **stride-analysis.md**: Details a STRIDE threat analysis for the application, highlighting potential threats (spoofing, tampering, repudiation, info disclosure, DoS, elevation of privilege) and current mitigations.
- **trust-boundaries.md**: Describes the trust boundaries within the system, such as between frontend/backend, backend/database, authenticated/unauthenticated requests, and internal/external data flows.

## Configuration & Deployment
- **docker-compose.yml**: Configures Docker services for the application, including a PostgreSQL database, a Node.js backend, and a Vite-based frontend.

## Database (SQL)
- **schema.sql**: Defines the PostgreSQL database schema with tables for `users`, `habits`, `check_ins`, `streaks`, and `accountability_partners`.
- **seed.sql**: Provides initial seed data to populate the database with users, habits, check-ins, streaks, and accountability partners for testing and development.

## Source Code
### Entry Points
- **app.js**: The main Express application setup. It configures middleware, defines all route prefixes (e.g., `/auth`, `/users`, `/habits`), and attaches the centralized error handler.
- **index.js**: A secondary entry point (likely older or specific to an events feature) setting up an Express app with an `/api/events` route and error handler.
- **server.js**: Imports the Express app from `app.js` and starts the HTTP server listening on a specified port.

### Routes (Presentation Layer)
- **routes/events.js**: Defines the `/api/events` GET endpoint, delegating the logic to `eventsService`.

### Services (Business Logic Layer)
- **services/eventsService.js**: Contains business logic for events, calling `eventsRepository.findAll()`.
- **services/habitService.js**: Implements business rules for habits, checking permissions and fetching habits via `habitRepository` and `userRepository`.

### Repositories (Data Access Layer)
- **repositories/eventsRepository.js**: Handles database operations for events using Prisma ORM.

### Middleware
- **middleware/errorHandler.js**: Centralized error-handling middleware that catches errors and formats them into standardized JSON responses.

### Infrastructure
- **infrastructure/database.js**: Initializes and exports a PrismaClient instance for database interactions.
