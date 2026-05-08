# REST API Design for HabitForge

## Endpoints

### 1. Authentication
| HTTP Method | URL               | Description                  | Permission Level | Status Codes |
|-------------|-------------------|------------------------------|------------------|--------------|
| POST        | /auth/register    | Register a new user          | Public           | 201, 400     |
| POST        | /auth/login       | Authenticate user and get JWT| Public           | 200, 401     |

### 2. Users
| HTTP Method | URL               | Description                  | Permission Level | Status Codes |
|-------------|-------------------|------------------------------|------------------|--------------|
| GET         | /users/me         | Get current user profile     | Authenticated    | 200, 401     |
| PATCH       | /users/me         | Update current user profile  | Authenticated    | 200, 400, 401|

### 3. Habits
| HTTP Method | URL               | Description                  | Permission Level | Status Codes |
|-------------|-------------------|------------------------------|------------------|--------------|
| POST        | /habits           | Create a new habit           | Authenticated    | 201, 400, 401|
| GET         | /habits           | List all habits for user     | Authenticated    | 200, 401     |
| GET         | /habits/:id       | Get habit details            | Authenticated    | 200, 404, 401|
| PATCH       | /habits/:id       | Update habit details         | Owner            | 200, 400, 404|
| DELETE      | /habits/:id       | Delete a habit               | Owner            | 204, 404, 401|

### 4. Check-ins
| HTTP Method | URL               | Description                  | Permission Level | Status Codes |
|-------------|-------------------|------------------------------|------------------|--------------|
| POST        | /checkins         | Log a daily check-in         | Authenticated    | 201, 400, 401|
| GET         | /checkins         | List check-ins for a habit   | Authenticated    | 200, 401     |

### 5. Accountability Partners
| HTTP Method | URL               | Description                  | Permission Level | Status Codes |
|-------------|-------------------|------------------------------|------------------|--------------|
| POST        | /partners         | Add an accountability partner| Authenticated    | 201, 400, 401|
| GET         | /partners         | List accountability partners | Authenticated    | 200, 401     |
| DELETE      | /partners/:id     | Remove an accountability partner | Authenticated | 204, 404, 401|

### 6. Admin
| HTTP Method | URL               | Description                  | Permission Level | Status Codes |
|-------------|-------------------|------------------------------|------------------|--------------|
| GET         | /admin/users      | List all users               | Admin            | 200, 401     |
| DELETE      | /admin/users/:id  | Delete a user                | Admin            | 204, 404, 401|

### Example Payloads

#### 1. Authentication
- **Register**:
  ```json
  {
    "username": "john_doe",
    "password": "securepassword123"
  }
  ```
- **Login**:
  ```json
  {
    "username": "john_doe",
    "password": "securepassword123"
  }
  ```

#### 2. Habits
- **Create Habit**:
  ```json
  {
    "name": "Morning Run",
    "goal": "Run 5km every day"
  }
  ```

### Error Responses

- **400 Bad Request**:
  ```json
  {
    "error": "Invalid input",
    "details": "Password must be at least 8 characters long."
  }
  ```