# HabitForge — A Habit Tracker & Accountability Platform

This is a web-based application designed to help users build positive habits or break negative ones through daily tracking, streak visualization, and social accountability.

---

## Core Capabilities

HabitForge allows:

- **Users** to create, track, and manage their habits (both building and breaking habits)  
- **Accountability Partners** to monitor each other's progress and provide motivation  
- **Administrators** to manage users, moderate content, and ensure platform integrity  

---

## Key User Stories

| ID | As a... | I want to... | So that... |
|----|---------|-------------|------------|
| US-01 | User | create and manage habits | I can track behaviors I want to improve |
| US-02 | User | log daily check-ins | I can stay consistent and accountable |
| US-03 | User | view my streaks and progress | I stay motivated by seeing results |
| US-04 | User | edit or delete habits | I can adjust my goals over time |
| US-05 | User | invite an accountability partner | I can stay committed with external support |
| US-06 | Partner | view my partner’s progress | I can encourage them and keep them accountable |
| US-07 | User | receive reminders or notifications | I don’t forget to log my habits |
| US-08 | Admin | manage users and reported content | the platform remains safe and reliable |

---

## “But what if…?” Questions & Quality Attributes

### US-01: User creates and manages habits

- **But what if a user creates hundreds of habits?**  
  → *Performance, Scalability*

- **But what if the system needs to support new habit types in the future?**  
  → *Modifiability*

---

### US-02: User logs daily check-ins

- **But what if many users log check-ins at the same time (e.g., midnight)?**  
  → *Scalability, Performance*

- **But what if a check-in fails due to network issues?**  
  → *Availability, Reliability*

---

### US-03: User views streaks and progress

- **But what if streak calculations become slow with large datasets?**  
  → *Performance*

- **But what if the streak logic changes (e.g., flexible schedules)?**  
  → *Modifiability, Testability*

---

### US-04: User edits or deletes habits

- **But what if deleting a habit causes inconsistent data (e.g., orphaned check-ins)?**  
  → *Data Integrity, Security*

- **But what if users accidentally delete important habits?**  
  → *Usability*

---

### US-05: User invites an accountability partner

- **But what if invitations are abused (spam or harassment)?**  
  → *Security*

- **But what if the partner system needs expansion (groups instead of pairs)?**  
  → *Scalability, Modifiability*

---

### US-06: Partner views progress

- **But what if unauthorized users try to access private habit data?**  
  → *Security*

- **But what if real-time updates are expected but not supported?**  
  → *Usability, Availability*

---

### US-07: User receives reminders

- **But what if notifications fail or are delayed?**  
  → *Availability*

- **But what if users want customizable notification settings?**  
  → *Usability, Modifiability*

---

### US-08: Admin manages users

- **But what if admin actions accidentally delete critical data?**  
  → *Security, Reliability*

- **But what if the number of users grows significantly?**  
  → *Scalability*

---

## Summary of Key Quality Attributes

- **Performance** → Fast habit tracking and streak calculations  
- **Scalability** → Supporting many users and habits  
- **Availability** → Reliable daily check-ins and access  
- **Security** → Protecting user data and relationships  
- **Modifiability** → Adapting habit logic and features  
- **Testability** → Ensuring correctness of streak logic and APIs  
- **Usability** → Simple, motivating user experience  
- **Deployability** → Easy local setup and iteration.

---

## Quality Attribute Scenarios

### US-01: User creates and manages habits

| Part | Description |
|------|-------------|
| **Source** | A user with 100+ habits |
| **Stimulus** | Creates a new habit |
| **Artifact** | Habit management service |
| **Environment** | Normal operation |
| **Response** | Habit is created successfully |
| **Response Measure** | Response time < 1 second |

---

### US-02: User logs daily check-ins

| Part | Description |
|------|-------------|
| **Source** | 10,000 concurrent users |
| **Stimulus** | Log check-ins at midnight |
| **Artifact** | Check-in service |
| **Environment** | Peak load |
| **Response** | All check-ins are processed |
| **Response Measure** | 99.9% processed in < 2 seconds |

---

### US-03: User views streaks and progress

| Part | Description |
|------|-------------|
| **Source** | A user with 1,000+ check-ins |
| **Stimulus** | Views streaks |
| **Artifact** | Streak calculation service |
| **Environment** | Normal operation |
| **Response** | Streaks are displayed correctly |
| **Response Measure** | Response time < 2 seconds |

---

### US-04: User edits or deletes habits

| Part | Description |
|------|-------------|
| **Source** | A user |
| **Stimulus** | Deletes a habit |
| **Artifact** | Habit management service |
| **Environment** | Normal operation |
| **Response** | Habit is deleted without orphaned data |
| **Response Measure** | Data integrity maintained |

---

### US-05: User invites an accountability partner

| Part | Description |
|------|-------------|
| **Source** | A user |
| **Stimulus** | Sends multiple invitations |
| **Artifact** | Invitation service |
| **Environment** | Normal operation |
| **Response** | Invitations are sent securely |
| **Response Measure** | No spam or abuse detected |

---

### US-06: Partner views progress

| Part | Description |
|------|-------------|
| **Source** | A partner |
| **Stimulus** | Views user progress |
| **Artifact** | Progress viewing service |
| **Environment** | Normal operation |
| **Response** | Progress is displayed correctly |
| **Response Measure** | Response time < 1 second |

---

### US-07: User receives reminders

| Part | Description |
|------|-------------|
| **Source** | Notification system |
| **Stimulus** | Sends reminders |
| **Artifact** | Notification service |
| **Environment** | Normal operation |
| **Response** | Reminders are delivered on time |
| **Response Measure** | 99% delivered within 1 minute |

---

### US-08: Admin manages users

| Part | Description |
|------|-------------|
| **Source** | An admin |
| **Stimulus** | Deletes a user |
| **Artifact** | User management service |
| **Environment** | Normal operation |
| **Response** | User is deleted securely |
| **Response Measure** | No critical data lost |

---

## Prioritization of Scenarios

| Scenario | Business Importance | Technical Risk | Why? |
|----------|----------------------|----------------|------|
| US-02 | High | High | Critical for user engagement and technically challenging |
| US-03 | High | High | Key motivator for users, complex logic |
| US-01 | High | Medium | Core functionality, moderate complexity |
| US-07 | High | Medium | Essential for habit tracking, manageable risk |
| US-04 | Medium | High | Important for data integrity, technically challenging |
| US-08 | Medium | Medium | Necessary for platform integrity, moderate complexity |
| US-05 | Low | Medium | Nice-to-have, manageable risk |
| US-06 | Low | Low | Low priority, simple implementation |

---

## Decision Matrix Criteria

| Criterion | Why it matters? |
|-----------|-----------------|
| Performance | Ensures fast and responsive user experience |
| Scalability | Supports growth in users and data |
| Availability | Guarantees reliable access and operations |
| Security | Protects user data and prevents abuse |
| Modifiability | Adapts to future requirements |

---

## Criterion Weights

| Criterion | Weight |
|-----------|-------|
| Performance | 30 |
| Scalability | 25 |
| Availability | 20 |
| Security | 15 |
| Modifiability | 10 |

---

## Frontend Framework Options

| Framework | Performance | Scalability | Availability | Security | Modifiability | Total |
|-----------|-------------|-------------|--------------|----------|---------------|-------|
| React | 5 | 5 | 4 | 4 | 5 | 4.75 |
| Angular | 4 | 4 | 4 | 5 | 4 | 4.25 |
| Vue.js | 5 | 4 | 4 | 4 | 5 | 4.5 |
| Svelte | 5 | 4 | 3 | 4 | 5 | 4.3 |

---

## Backend Framework Options

| Framework | Performance | Scalability | Availability | Security | Modifiability | Total |
|-----------|-------------|-------------|--------------|----------|---------------|-------|
| Node.js | 5 | 5 | 4 | 4 | 5 | 4.75 |
| Django | 4 | 4 | 5 | 5 | 4 | 4.5 |
| Spring Boot | 5 | 5 | 5 | 5 | 4 | 4.8 |
| Ruby on Rails | 4 | 4 | 4 | 4 | 4 | 4.0 |

---

## Database Options

| Database | Performance | Scalability | Availability | Security | Modifiability | Total |
|----------|-------------|-------------|--------------|----------|---------------|-------|
| PostgreSQL | 5 | 5 | 5 | 5 | 5 | 5.0 |
| MySQL | 4 | 4 | 4 | 4 | 4 | 4.0 |
| MongoDB | 5 | 5 | 4 | 4 | 5 | 4.6 |
| Firebase | 4 | 4 | 5 | 4 | 4 | 4.2 |
