# ADR-0002: PostgreSQL and Prisma ORM

## Status
Accepted

## Date
2026-05-04

## Context
HabitForge needs a persistent data store to manage users, habits, daily check-ins, streaks, and accountability partners. The domain involves highly relational data. For example, a single check-in belongs to a habit, which belongs to a user. Accountability partners involve self-referencing many-to-many relationships between users.

Constraints:
- Node.js environment.
- Rapid local development using Docker Compose.
- Must ensure data integrity to prevent corrupt states (e.g., duplicate check-ins for the same day).

## Decision
We will use **PostgreSQL** as our primary relational database and interact with it using the **Prisma ORM**. All database interactions will be encapsulated within the Repository layer.

## Alternatives Considered
- **MongoDB (NoSQL):** A document database highly popular in the Node.js ecosystem.
  - *Why it was rejected:* HabitForge's data is inherently relational. Enforcing strict relationships, unique constraints (like one check-in per habit per day), and complex JOINs (for streaks and partners) is much more difficult and less performant in a schema-less NoSQL database.
- **Raw SQL with a Query Builder (e.g., Knex.js):**
  - *Why it was rejected:* While it offers maximum control and performance, it lacks type safety and requires manual maintenance of TypeScript interfaces and migration files, slowing down developer velocity.

## Consequences

### Positive
- **Data Integrity:** PostgreSQL enforces strict schema constraints, foreign keys, and unique indexes at the database level.
- **Developer Experience:** Prisma provides auto-generated, type-safe database clients, significantly reducing runtime errors.
- **Easy Migrations:** Prisma's schema file acts as a single source of truth, automating database migrations.

### Negative
- **Abstraction Leaks & Performance:** Prisma generates SQL under the hood. For highly complex queries (e.g., calculating advanced streak metrics), the generated SQL might be inefficient, requiring developers to drop down to raw SQL anyway.
- **Engine Overhead:** Prisma relies on a Rust-based query engine, which adds memory overhead and binary size to the deployment.

### Neutral
- Ties the Data Access Layer closely to Prisma's specific API, requiring a rewrite of the Repository layer if we ever switch ORMs.
