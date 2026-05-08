# STRIDE Threat Analysis for HabitForge

## Spoofing
### Threat: JWT Secret Default
- **Affected Component**: Backend (auth.service.js)
- **Attack Scenario**: An attacker guesses the weak default JWT secret (e.g., "change-me") and forges tokens.
- **Current Mitigation**: None.
- **Risk Level**: High.

## Mitigations

### Spoofing
- **Mitigation**: Use a strong, randomly generated JWT secret stored securely in environment variables.

### Tampering
- **Mitigation**: Add server-side validation to prevent duplicate check-ins.

### Repudiation
- **Mitigation**: Implement an audit trail for all user actions.

### Information Disclosure
- **Mitigation**: Enforce strict ownership checks and use parameterized queries to prevent ID tampering.

### Denial of Service
- **Mitigation**: Implement rate limiting on sensitive endpoints.

### Elevation of Privilege
- **Mitigation**: Add role-based access control (RBAC) for admin routes.

## Tampering
### Threat: Duplicate Check-In
- **Affected Component**: Backend (checkin.service.js)
- **Attack Scenario**: A user bypasses frontend validation and submits multiple check-ins for the same day.
- **Current Mitigation**: Database unique constraint.
- **Risk Level**: Medium.

## Repudiation
### Threat: No Audit Trail
- **Affected Component**: Backend (checkin.service.js, habit.service.js)
- **Attack Scenario**: A user denies performing a check-in or modifying a habit.
- **Current Mitigation**: None.
- **Risk Level**: Medium.

## Information Disclosure
### Threat: Unauthorized Access to Habits
- **Affected Component**: Backend (habit.service.js)
- **Attack Scenario**: A user accesses another user’s habit by modifying the habit ID in the request.
- **Current Mitigation**: Ownership checks in service layer.
- **Risk Level**: High.

## Denial of Service
### Threat: No Rate Limiting
- **Affected Component**: Backend (auth.service.js, checkin.service.js)
- **Attack Scenario**: An attacker floods the login or check-in endpoints with requests, overwhelming the server.
- **Current Mitigation**: None.
- **Risk Level**: High.

## Elevation of Privilege
### Threat: Missing Admin Enforcement
- **Affected Component**: Backend (admin routes)
- **Attack Scenario**: A regular user accesses admin-only endpoints by modifying their JWT payload.
- **Current Mitigation**: None.
- **Risk Level**: High.