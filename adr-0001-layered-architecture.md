# ADR-0001: Strict Layered Architecture

## Status
Accepted

## Date
2026-05-04

## Context
HabitForge requires a backend architecture that is easy to navigate, test, and maintain. As the project grows to include features like habits, check-ins, streaks, and accountability partners, mixing HTTP transport logic, business rules, and database queries in the same files will lead to tight coupling and unmaintainable code. 

The constraints for this project are:
- Built with Node.js and Express.js.
- Must be easy to understand for a university course submission.
- High modifiability to allow swapping out database technologies or modifying business rules independently.

## Decision
We will implement a strict 3-tier Layered Architecture consisting of:
1. **Routes (Presentation Layer):** Responsible only for parsing HTTP requests, calling services, and formatting HTTP responses.
2. **Services (Business Logic Layer):** Contains all core application rules, validations, and authorization checks (e.g., habit ownership).
3. **Repositories (Data Access Layer):** Handles all communication with the database via the ORM.

**Rule:** Dependencies must flow downwards only. Routes may depend on Services, and Services may depend on Repositories. A Route must never bypass a Service to call a Repository directly.

## Alternatives Considered
- **Model-View-Controller (MVC):** A traditional Express.js pattern where Controllers handle both HTTP logic and business rules. 
  - *Why it was rejected:* It frequently leads to "fat controllers" that are difficult to unit test without mocking the Express `req` and `res` objects.
- **Hexagonal Architecture (Ports and Adapters):** A pattern that isolates the domain entirely from external frameworks.
  - *Why it was rejected:* While highly decoupled, it introduces significant boilerplate and abstractions (interfaces, ports) that are overly complex for the scope of this project.

## Consequences

### Positive
- **Separation of Concerns:** Developers know exactly where to put different types of logic.
- **Testability:** Business logic in the Service layer can be unit tested without requiring a mock HTTP server.
- **Modifiability:** The database layer can be refactored without affecting the HTTP routing.

### Negative
- **Boilerplate Penalty:** Simple CRUD operations (e.g., fetching a list of users) require creating three separate files (route, service, repository) even when no complex business logic is needed.
- **Anemic Domain:** There is a risk that services become mere pass-throughs to the repositories if business rules are not complex enough.

### Neutral
- Developers must be disciplined to enforce the dependency rules, as JavaScript/Node.js does not natively prevent layers from bypassing one another.
