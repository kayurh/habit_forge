# HabitForge Feature Decomposition

## 1. Authentication & User Management
**Description:** Securely handles user registration, login, and session management.
**Components:**
- **Frontend:** `Login`, `Register` pages. Token stored in `localStorage`.
- **Backend:** `/api/auth/login`, `/api/auth/register` routes. `authService` hashes passwords via `bcrypt` and generates `JWT` tokens.
- **Data:** `User` model in Prisma.

## 2. Habit Management
**Description:** Allows users to define positive habits to build and negative habits to break.
**Components:**
- **Frontend:** `Dashboard` handles creation, viewing, and deletion of habits.
- **Backend:** `/api/habits` routes enforcing ownership in `habitService`.
- **Data:** `Habit` model storing name, type (build/break), and `user_id`.

## 3. Daily Check-Ins
**Description:** The core interaction loop where users log their daily adherence to a habit.
**Components:**
- **Frontend:** "Check In Today" button on the `Dashboard`.
- **Backend:** `/api/habits/:habitId/checkins` POST route. `checkinService` ensures no duplicate check-ins for the same day.
- **Data:** `CheckIn` model with a unique constraint on `[habit_id, check_in_date]`.

## 4. Streaks & Progress Tracking (Basic)
**Description:** Reinforces motivation by showing historical check-in activity.
**Components:**
- **Frontend:** Dashboard lists check-in actions and provides visual feedback on successful operations.
- **Backend:** Handled alongside check-ins. (Streak entity exists in DB for future complex calculations).

## 5. Accountability Partners
**Description:** Allows users to pair up to view each other's progress.
**Components:**
- **Frontend:** `Partners` page handles adding, listing, and removing partners, as well as viewing a partner's habits and streaks.
- **Backend:** `/api/partners` routes handling email-based partner addition, ownership rules, and listing partner habits (`partnerService`).
- **Data:** `AccountabilityPartner` model with a unique constraint on `[user_id, partner_id]`.

## 6. Admin Dashboard
**Description:** A dedicated interface for administrators to view system usage and user accounts.
**Components:**
- **Frontend:** `Admin` page displays a tabular list of all registered users.
- **Backend:** `/api/admin` routes protected by `requireAdmin` middleware.
- **Data:** `User` model includes a `role` field ("user" or "admin").

## State Management Strategy (Frontend)
- **Local State:** Component-level state via React `useState` and `useEffect` (e.g., handling form inputs and fetched habits list).
- **Global Auth State:** Implicitly handled by checking for a valid `JWT` token in `localStorage`.
- **Reasoning:** For this initial scale, a lightweight approach without Redux or Context is sufficient, reducing boilerplate while ensuring components can access needed data seamlessly.
