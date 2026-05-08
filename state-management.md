# HabitForge State Management Strategy

## Frontend State Management
HabitForge utilizes a combination of **Local Component State** and **LocalStorage** for managing the state of the React application.

### Local Component State (useState / useEffect)
- Used for UI-specific, ephemeral state that does not need to be shared across the entire application.
- **Examples:**
  - Form inputs (e.g., `newHabitName`, `newHabitType` in the Dashboard).
  - Fetched data lists (e.g., `habits` array retrieved from the API).
- **Reasoning:** It keeps components self-contained and avoids the unnecessary boilerplate of global state management libraries like Redux or Zustand for data that is only required by a single view.

### Global Authentication State (LocalStorage)
- Used to persist user authentication across page reloads and sessions.
- **Examples:**
  - The `JWT` token is saved directly to the browser's `localStorage` upon successful login.
  - The `App` component checks `!!localStorage.getItem('token')` to determine routing logic (e.g., redirecting unauthenticated users from `/dashboard` to `/login`).
  - Axios/Fetch calls retrieve the token from `localStorage` to attach to the `Authorization` header.
- **Reasoning:** For a simple project, extracting the token from `localStorage` on demand is incredibly lightweight and solves the persistence problem out-of-the-box. 

### Why not Redux, Context API, or Zustand?
While libraries like Redux provide robust dev tools and strict unidirectional data flow, they introduce significant cognitive load and boilerplate. The data flow in HabitForge is currently flat and simple: components fetch the data they need, display it, and mutate it via API calls. React's built-in hooks are fully capable of handling this complexity natively.
