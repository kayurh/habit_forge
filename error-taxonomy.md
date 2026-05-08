# HabitForge Error Taxonomy

## Error Classification
HabitForge uses a structured, categorized error taxonomy. All backend errors map to a specific custom class extending a base `AppError`.

### 1. ValidationError (400 Bad Request)
- **Use Case:** Triggered when user input is invalid, missing, or improperly formatted.
- **Examples:** Missing email/password during registration, invalid habit type (e.g., not "build" or "break").
- **Resolution:** The user should correct their input and try again.

### 2. AuthenticationError (401 Unauthorized)
- **Use Case:** Triggered when a user attempts to access a protected resource without a valid session.
- **Examples:** Missing JWT token, expired token, incorrect login credentials.
- **Resolution:** The user is redirected to the login page to re-authenticate.

### 3. AuthorizationError (403 Forbidden)
- **Use Case:** Triggered when an authenticated user attempts to perform an action they do not have permission for.
- **Examples:** Attempting to edit or delete another user's habit, or accessing admin routes as a regular user.
- **Resolution:** The action is blocked, and an error is logged.

### 4. NotFoundError (404 Not Found)
- **Use Case:** Triggered when the requested resource does not exist in the database.
- **Examples:** Fetching a habit ID that was already deleted.
- **Resolution:** The UI informs the user that the data is unavailable.

### 5. ConflictError (409 Conflict)
- **Use Case:** Triggered when an operation violates a data integrity rule or unique constraint.
- **Examples:** Registering an email that is already in use, or submitting a duplicate check-in for the same habit on the same day.
- **Resolution:** The UI informs the user of the conflict (e.g., "Already checked in today").

## Standardized JSON Response
The centralized Express error handler intercepts these errors and formats them consistently for the frontend.

**Format:**
```json
{
  "error": "Meaningful error message string"
}
```
*Note: In a production environment, additional fields such as `traceId`, `timestamp`, or detailed validation failure arrays would be included.*
