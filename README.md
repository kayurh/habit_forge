# HabitForge

[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/42UwNkYc)

## Overview
HabitForge is a full-stack application for habit tracking and accountability. It features a React (Vite) frontend and a Node.js/Express backend with a PostgreSQL database managed by Prisma ORM.

## Project Structure
This project follows a strict layered architecture:

1. **Routes (Presentation Layer)**: Handles HTTP requests and responses. No business logic allowed.
2. **Services (Business Logic Layer)**: Contains all core application logic. Orchestrates calls to repositories.
3. **Repositories (Data Access Layer)**: Handles all communication with the database via Prisma.

### Key Principle
Dependencies must flow **DOWNWARD only**:
`Routes` → `Services` → `Repositories`

---

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- Docker & Docker Compose (for the PostgreSQL database)

### Installation & Running Locally (Recommended)

The easiest way to run the entire stack (Database, Backend, Frontend) is using Docker Compose:

1. **Start the infrastructure**:
   ```bash
   docker-compose up -d --build
   ```
   *This starts the PostgreSQL database on port 5432, the Express backend on port 3000, and the React frontend on port 5173.*

2. **Initialize the Database**:
   Once the containers are running, you need to synchronize the Prisma schema and seed the initial admin user. Run the following commands:
   ```bash
   docker exec habitforge_backend npx prisma db push
   docker exec habitforge_backend npx prisma generate
   docker exec habitforge_backend node seed-admin.js
   ```

3. **Access the application**:
   - Frontend UI: [http://localhost:5173](http://localhost:5173)
   - Backend API: [http://localhost:3000](http://localhost:3000)

4. **Testing Admin Access**:
   You can log in to the frontend with the seeded admin account to access the Admin dashboard:
   - **Email:** `admin@example.com`
   - **Password:** `adminpassword`

### Manual Development Setup (Without full Docker)

If you prefer to run the Node.js services locally outside of Docker:

1. **Start only the database**:
   ```bash
   docker-compose up -d postgres
   ```

2. **Install Backend Dependencies**:
   ```bash
   npm install
   ```

3. **Initialize the Database**:
   Create a `.env` file in the root directory with the following content:
   `DATABASE_URL="postgresql://habitforge_user:habitforge_password@localhost:5432/habitforge_db"`
   
   Then run:
   ```bash
   npx prisma db push
   npx prisma generate
   node seed-admin.js
   ```

4. **Start the Backend**:
   ```bash
   npm run dev
   ```

5. **Install and Start Frontend**:
   Open a new terminal window:
   ```bash
   cd client
   npm install
   npm run dev
   ```

---

## Technical Documentation
For architectural details, please refer to the following files:
- [Architectural Analysis](./architectural-analysis.md)
- [Server Architecture & Diagram](./server-architecture.md)
- [Feature Decomposition](./feature-decomposition.md)
- [Threat Model & Security](./threat-model.md)
- [Error Taxonomy](./error-taxonomy.md)
- [State Management Strategy](./state-management.md)
- [ADRs](./adr-0001-layered-architecture.md) (See `adr-*.md` files)
- [OpenAPI Specification](./openapi.yaml)
- [Prompt Log](./prompt-log.md)