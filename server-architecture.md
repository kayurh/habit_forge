# Server Architecture for HabitForge

## Folder Structure

```
project/
├── client/                # React Vite Frontend SPA
├── routes/                # Presentation Layer (HTTP handlers)
│   ├── auth.js            # Authentication routes
│   ├── users.js           # User-related routes
│   ├── habits.js          # Habit-related routes
│   ├── checkins.js        # Check-in-related routes
│   ├── partners.js        # Accountability partner routes
│   └── admin.js           # Admin routes
├── services/              # Business Logic Layer
│   ├── authService.js     # Authentication logic
│   ├── habitService.js    # Habit-related logic
│   └── checkinService.js  # Check-in-related logic
├── repositories/          # Data Access Layer
│   ├── userRepository.js  # User database operations
│   ├── habitRepository.js # Habit database operations
│   └── checkinRepository.js # Check-in database operations
├── middleware/            # Express middleware
│   ├── authMiddleware.js  # JWT authentication middleware
│   └── errorHandler.js    # Centralized error handling
├── config/                # Configuration files
│   └── env.js             # Environment variable management
├── prisma/                # Prisma ORM setup
│   └── schema.prisma      # Prisma schema definition
├── app.js                 # Express app entry point
└── server.js              # Server startup script
```

## High-Level Architecture Diagram

```mermaid
graph TD
    subgraph Client [Frontend SPA]
        React[React Application / Vite]
        State[Local Component State & LocalStorage]
        React <--> State
    end

    subgraph Backend [Node.js / Express API]
        Router[Express Routes / Controllers]
        Services[Service Layer / Business Logic]
        Repos[Repository Layer / Data Access]
        
        Router -->|Delegates to| Services
        Services -->|Queries via| Repos
    end

    subgraph Database [Persistence]
        Postgres[(PostgreSQL)]
        Prisma[Prisma ORM]
        Prisma <--> Postgres
    end

    React -->|HTTP / JSON / JWT| Router
    Repos -->|Uses| Prisma
```

## File Responsibilities

### Routes
- **auth.js**: Handles `/auth` endpoints (e.g., login, register).
- **habits.js**: Handles `/habits` endpoints (e.g., create, update, delete habits).
- **checkins.js**: Handles `/checkins` endpoints (e.g., log daily check-ins).

### Services
- **authService.js**: Implements authentication logic (e.g., JWT generation, password hashing).
- **habitService.js**: Implements habit-related business rules (e.g. ownership validation).
- **checkinService.js**: Implements check-in-related business rules (e.g. anti-duplication).

### Repositories
- **userRepository.js**: Handles database operations for users.
- **habitRepository.js**: Handles database operations for habits.
- **checkinRepository.js**: Handles database operations for check-ins.

### Middleware
- **authMiddleware.js**: Verifies JWT tokens for protected routes.
- **errorHandler.js**: Centralized error handling mapping custom Error classes to JSON responses.

---

This structure ensures strict adherence to the layered architecture principles.
