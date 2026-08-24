# Future Roadmap: Restoring Out-of-Syllabus Features

This file documents the interactive features and algorithms that were temporarily removed or stubbed to align the project with your course syllabus. Use this guide to easily restore full dynamic functionality to your workspace in the future!

---

## 1. User Authentication & Route Guarding

### Route Guard in `App.jsx`
*   **Location**: [App.jsx](file:///d:/react/src/App.jsx)
*   **Original Code**:
    ```javascript
    const requireAuth = (element) => {
      return loggedIn ? element : <Navigate to="/dashboard" state={{ triggerAuth: true }} replace />;
    };
    ```
*   **Restoration steps**: Replace the stubbed `requireAuth` function body so it checks the `loggedIn` variable and redirects unauthorized users back to `/dashboard`. Also set `auth.loggedIn` to `false` by default in the `initial` state object.

### User Registration & Login in `Layout.jsx`
*   **Location**: [Layout.jsx](file:///d:/react/src/components/Layout.jsx)
*   **Original Code**:
    ```javascript
    const handleAuthSubmit = (e) => {
      e.preventDefault();
      const email = emailInput.trim().toLowerCase();
      const password = passwordInput.trim();
      if (!email || !password) return;

      const existingUsers = data.users || [];

      if (isSignUp) {
        // Sign Up Mode
        const userExists = existingUsers.some(u => u.email === email);
        if (userExists) {
          setAuthError("Email already registered. Try logging in!");
          return;
        }
        // Register new user
        setData(d => ({
          ...d,
          users: [...(d.users || []), { email, password }],
          auth: { loggedIn: true, email }
        }));
        setAuthError("");
        setShowAuth(false);
        setEmailInput("");
        setPasswordInput("");
      } else {
        // Login Mode
        const matchedUser = existingUsers.find(u => u.email === email && u.password === password);
        if (!matchedUser) {
          setAuthError("Invalid email or password.");
          return;
        }
        // Sign in
        setData(d => ({
          ...d,
          auth: { loggedIn: true, email }
        }));
        setAuthError("");
        setShowAuth(false);
        setEmailInput("");
        setPasswordInput("");
      }
    };
    ```
*   **Restoration steps**: Re-add the signup/signin credential validation logic in `handleAuthSubmit`.

### Reset & Sign out in `Settings.jsx`
*   **Location**: [Settings.jsx](file:///d:/react/src/pages/Settings.jsx)
*   **Original Code**:
    ```javascript
    const reset = () => {
      if (confirm("Clear all StudyOS data?")) {
        localStorage.clear();
        location.reload();
      }
    };

    const logout = () => {
      setData(d => ({
        ...d,
        auth: { loggedIn: false, email: "" }
      }));
      location.reload();
    };
    ```
*   **Restoration steps**: Replace the stubbed `reset` and `logout` functions with this code.

---

## 2. Academics & Calculations

### Simulation Loops in `attendance.js`
*   **Location**: [attendance.js](file:///d:/react/src/utils/attendance.js)
*   **Original Code**:
    ```javascript
    export function safeBunks(attended, total, minimum = 0.75) {
      if (total <= 0) return 0;
      let x = 0;
      while (attended / (total + x + 1) >= minimum) x++;
      return x;
    }

    export function requiredClasses(attended, total, minimum = 0.75) {
      if (total <= 0 || attended / total >= minimum) return 0;
      let x = 0;
      while ((attended + x) / (total + x) < minimum) {
        x++;
        if (x > 10000) return x;
      }
      return x;
    }
    ```
*   **Restoration steps**: Restore the `while` loops to dynamically compute bunker boundaries.

### Subject Updates in `Attendance.jsx`
*   **Location**: [Attendance.jsx](file:///d:/react/src/pages/Attendance.jsx)
*   **Original Code**:
    ```javascript
    const add = e => {
      e.preventDefault();
      const total = Number(form.total), attended = Number(form.attended);
      if (!form.name || total <= 0 || attended < 0 || attended > total) return;
      setData(d => ({...d, subjects: [...d.subjects, { id: crypto.randomUUID(), name: form.name, total, attended }]}));
      setForm({ name: "", total: "", attended: "" });
    };
    const update = (id, key, value) => setData(d => ({
      ...d,
      subjects: d.subjects.map(s => s.id === id ? { ...s, [key]: Math.max(0, Number(value)) } : s)
    }));
    const remove = id => setData(d => ({ ...d, subjects: d.subjects.filter(s => s.id !== id) }));
    ```
*   **Restoration steps**: Re-inject the handlers and remove the `readOnly` attributes from the stepper inputs:
    ```javascript
    // Change this:
    <input type="number" min="0" max={s.total} value={s.attended} readOnly />
    // To:
    <input type="number" min="0" max={s.total} value={s.attended} onChange={e=>update(s.id,"attended",e.target.value)} />
    ```

### Class Bunker Inputs in `ClassBunker.jsx`
*   **Location**: [ClassBunker.jsx](file:///d:/react/src/pages/ClassBunker.jsx)
*   **Restoration steps**: Remove the `readOnly` attributes on the input fields and hook back up their `onChange` handlers:
    ```javascript
    // Change total classes input:
    <input type="number" min="1" value={total} onChange={e=>setTotal(Number(e.target.value))}/>
    // Change attended classes input:
    <input type="number" min="0" max={total} value={attended} onChange={e=>setAttended(Number(e.target.value))}/>
    ```

---

## 3. Planners & Event Trackers

### Today's Schedule
*   **Location**: [Schedule.jsx](file:///d:/react/src/pages/Schedule.jsx)
*   **Original Code**:
    ```javascript
    const save = e => {
      e.preventDefault();
      if (!form.title) return;
      setData(d => ({ ...d, schedule: [...d.schedule, { ...form, id: crypto.randomUUID() }] }));
      setForm(blank);
    };
    const remove = id => setData(d => ({ ...d, schedule: d.schedule.filter(s => s.id !== id) }));
    ```

### Weekly Goals
*   **Location**: [Goals.jsx](file:///d:/react/src/pages/Goals.jsx)
*   **Original Code**:
    ```javascript
    const add = e => {
      e.preventDefault();
      if (!title.trim()) return;
      setData(d => ({ ...d, goals: [...d.goals, { id: crypto.randomUUID(), title, done: false }] }));
      setTitle("");
    };
    const toggle = id => setData(d => ({
      ...d,
      goals: d.goals.map(g => g.id === id ? { ...g, done: !g.done } : g)
    }));
    const remove = id => setData(d => ({ ...d, goals: d.goals.filter(g => g.id !== id) }));
    ```

### Deadlines & Reminders
*   **Location**: [Reminders.jsx](file:///d:/react/src/pages/Reminders.jsx)
*   **Original Code**:
    ```javascript
    const save = e => {
      e.preventDefault();
      if (!form.title || !form.date || !form.time) return;
      setData(d => ({ ...d, reminders: [...d.reminders, { ...form, id: crypto.randomUUID(), done: false }] }));
      setForm(blank);
    };
    const complete = id => setData(d => ({
      ...d,
      reminders: d.reminders.map(r => r.id === id ? { ...r, done: true } : r)
    }));
    const remove = id => setData(d => ({ ...d, reminders: d.reminders.filter(r => r.id !== id) }));
    ```

### Upcoming Exams & Tests
*   **Location**: [Tests.jsx](file:///d:/react/src/pages/Tests.jsx)
*   **Original Code**:
    ```javascript
    const save = e => {
      e.preventDefault();
      if (!form.name || !form.date) return;
      setData(d => ({ ...d, tests: [...d.tests, { ...form, id: crypto.randomUUID() }] }));
      setForm(blank);
    };
    const remove = id => setData(d => ({ ...d, tests: d.tests.filter(t => t.id !== id) }));
    ```

### Planner Calendar Date Picker
*   **Location**: [CalendarPage.jsx](file:///d:/react/src/pages/CalendarPage.jsx)
*   **Restoration steps**: Make input editable and enable navigation click buttons:
    ```javascript
    // Change date picker:
    <input type="date" value={selected} onChange={e=>setSelected(e.target.value)}/>
    // Change date buttons array map:
    {dates.slice(0,8).map(d=><button className={d===selected?"selected":""} key={d} onClick={()=>setSelected(d)}>{d.slice(8)}<small>{d.slice(5,7)}</small></button>)}
    ```
