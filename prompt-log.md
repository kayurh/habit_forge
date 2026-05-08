# HabitForge — AI Use & Prompt Log

This document outlines how AI tools (Claude/GitHub Copilot) were deliberately used to assist in the development of HabitForge, fulfilling the "Awareness of AI Use" grading criteria.

## 1. Comprehensive Prompt Log

**Prompt 1: Initial Assessment**
- **Context:** Project scaffolding was provided, but I needed a map of the existing structure.
- **Prompt:** "The context of the project is the entire Software_Architectures folder. Read it an analyse what is going on within each file. Then provide a brief summary in markdown format about what each file does."
- **AI Response:** Generated `file_summary.md`, outlining the routes, services, and repositories.

**Prompt 2: Threat Modeling**
- **Context:** Identifying security flaws in the basic architecture.
- **Prompt:** "Identify all trust boundaries in the system... Trace the complete data flow for a habit check-in operation... Perform a STRIDE analysis..."
- **AI Response:** Generated `threat-model.md` covering XSS risks, IDOR vulnerabilities, and trust boundaries.

**Prompt 3: Architectural Decision Records (ADRs)**
- **Context:** Documenting implicit architectural choices.
- **Prompt:** "Analyze the codebase and identify every implicit architectural decision... Select 3 ADR candidates... Document the selected ADRs using the Michael Nygard Template."
- **AI Response:** Drafted 3 ADRs covering layered architecture, PostgreSQL/Prisma, and JWT authentication.

**Prompt 4: Feature Implementation**
- **Context:** Building the frontend and connecting it to the backend.
- **Prompt:** "Implement all of the the above and create/modify a document describing the features." (Referring to adding actual code for login, dashboard, habits, and check-ins).
- **AI Response:** Scaffolded the Vite React app and implemented backend repositories, services, and routes.

**Prompt 5: UI/UX & Grading Criteria Polish**
- **Context:** Ensuring the project met the visual and UX criteria.
- **Prompt:** "Add/modify any necessary documents and implement any required additional functionality based on the detailed grading criteria (Appearance & User Experience, Architecture Structure, Documentation, etc.)"
- **AI Response:** Created `index.css` with a cohesive design system, added loading states, and updated `README.md`.

## 2. Critical Evaluation (Accept / Modify / Reject Decisions)

Throughout development, AI suggestions were not blindly accepted. Here is a breakdown of how AI outputs were critically evaluated:

### Instance 1: ACCEPTED - Layered Architecture Scaffolding
- **Scenario:** The AI generated the backend code for the Habit features.
- **Decision:** **Accepted.** The AI perfectly respected the `routes -> services -> repositories` rule defined in the project requirements. It correctly placed business logic (e.g., checking if a user owns a habit before deleting it) in `habitService.js` rather than the Express route, maintaining strict separation of concerns.

### Instance 2: MODIFIED - State Management Strategy
- **Scenario:** The AI initially assumed a complex frontend state might be needed to handle the dashboard.
- **Decision:** **Modified.** I guided the AI to document a much simpler approach using React's native `useState` and `localStorage` for JWT tokens. I realized Redux or the Context API would be over-engineering for this scale. I prompted the AI to rewrite `state-management.md` to reflect and justify this simpler, localized approach instead of blindly accepting an overly complex architecture.

### Instance 3: REJECTED - AI Command Line Execution Failures (AI Mistake / Unhelpful)
- **Scenario:** During the setup phase, the AI attempted to install dependencies and run the server by chaining multiple shell commands: `docker exec habitforge_backend npx prisma db push && docker exec habitforge_backend npx prisma generate`. Later, it tried to fetch the frontend using `curl`.
- **Why the AI was wrong/unhelpful:** The AI mistakenly assumed a Unix-like Bash environment. However, my local terminal was running Windows PowerShell. The `&&` operator is invalid in older PowerShell versions, which caused the terminal to throw a syntax error (`The token '&&' is not a valid statement separator in this version.`). Furthermore, the AI's attempt to use `curl` inside PowerShell triggered an `Invoke-WebRequest` parameter parsing error.
- **How it was handled:** **Rejected.** I stopped the AI from attempting to run chained CLI scripts directly. Instead, I recognized the host OS limitations and directed the AI to simply write the necessary configuration into `package.json` and `docker-compose.yml`. I then structured the commands sequentially using semicolons (`;`) or handled them manually. This reinforced the lesson that while AI is great at generating application code, it often lacks environmental awareness and its scripts must be critically evaluated before execution.

## 3. Understanding & Integration

**Deliberate Use for Architectural Decisions:**
AI was used as a sounding board to articulate trade-offs, not just to generate code. For example, when creating `adr-0003-stateless-jwt-auth.md`, the AI helped me clearly articulate the negative consequences of storing JWTs in `localStorage` (specifically XSS vulnerabilities). I understood this risk but deliberately accepted it to avoid the complexity of configuring `HttpOnly` cookies and CSRF tokens, which felt out of scope for a local university project. The AI helped me document this conscious trade-off.

**Code Comprehension:**
I can explain all AI-generated code in this repository. For instance, in `services/checkinService.js`, the AI generated the streak calculation logic. I fully understand that it retrieves the previous streak from `streakRepository`, compares the `last_check_in` date to the current date using absolute mathematical differences, and either increments `current_streak` (if the difference is 1 day), resets it to 1 (if > 1 day), and updates the `longest_streak` if the current exceeds it. I accepted this logic because it correctly encapsulates the complex domain rules strictly within the service layer, keeping the presentation routes and data repositories clean.