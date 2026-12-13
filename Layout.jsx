import React, { useMemo, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { Modal } from "./UI";
import {
  DashboardIcon,
  TasksIcon,
  GoalsIcon,
  RemindersIcon,
  ScheduleIcon,
  AttendanceIcon,
  BunkerIcon,
  CalendarIcon,
  NotesIcon,
  PomodoroIcon,
  ProgressIcon,
  TestsIcon,
  SettingsIcon
} from "./Icons";

const links = [
  ["dashboard", "Dashboard"],
  ["tasks", "Tasks"],
  ["goals", "Goals"],
  ["reminders", "Reminders"],
  ["schedule", "Today's Schedule"],
  ["attendance", "Attendance"],
  ["class-bunker", "Class Bunker"],
  ["calendar", "Calendar"],
  ["notes", "Notes"],
  ["pomodoro", "Pomodoro"],
  ["study-progress", "Study Progress"],
  ["tests", "Upcoming Tests"],
  ["settings", "Settings"]
];

const iconMap = {
  dashboard: DashboardIcon,
  tasks: TasksIcon,
  goals: GoalsIcon,
  reminders: RemindersIcon,
  schedule: ScheduleIcon,
  attendance: AttendanceIcon,
  "class-bunker": BunkerIcon,
  calendar: CalendarIcon,
  notes: NotesIcon,
  pomodoro: PomodoroIcon,
  "study-progress": ProgressIcon,
  tests: TestsIcon,
  settings: SettingsIcon
};

export default function Layout({ data, setData, showAuth, setShowAuth }) {
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [authError, setAuthError] = useState("");

  const pending = useMemo(() => data.tasks.filter(t => !t.done).length, [data.tasks]);

  const loggedIn = data.auth?.loggedIn;
  const userEmail = loggedIn ? data.auth.email : "guest@studyos.io";
  const userName = loggedIn ? data.auth.email.split("@")[0] : "Guest Student";
  const userInitials = userName.slice(0, 2).toUpperCase();

  const handleLinkClick = (e, path) => {
    if (!loggedIn && path !== "dashboard") {
      e.preventDefault();
      setAuthError("");
      setShowAuth(true);
    }
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setShowAuth(false);
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">S</div>
          <div className="brand-text">
            <strong>StudyOS</strong>
            <span>Student workspace</span>
          </div>
        </div>

        <nav className="side-nav" aria-label="Main navigation">
          {links.map(([path, label]) => {
            const Icon = iconMap[path];
            const isLocked = !loggedIn && path !== "dashboard";
            return (
              <NavLink
                key={path}
                to={"/" + path}
                className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                onClick={(e) => handleLinkClick(e, path)}
              >
                <span className="nav-link-icon">{Icon && <Icon size={18} />}</span>
                <span className="nav-link-label">{label}</span>
                {isLocked ? (
                  <span className="nav-lock" style={{ marginLeft: "auto", fontSize: "10px", opacity: 0.6 }}>🔒</span>
                ) : (
                  label === "Tasks" && pending > 0 && <small className="nav-badge">{pending}</small>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="user-profile">
            <div className="avatar-small">{userInitials}</div>
            <div className="user-info">
              <strong style={{ textTransform: "capitalize" }}>{userName}</strong>
              <span>{userEmail}</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-area">
        {/* Cozy Background Doodles */}
        <div className="bg-doodles-container" aria-hidden="true">
          <svg className="doodle doodle-sparkle-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M12 2v6M12 16v6M2 12h6M16 12h6M6.34 6.34l4.25 4.25M13.41 13.41l4.25 4.25M17.66 6.34l-4.25 4.25M10.59 13.41l-4.25 4.25" />
          </svg>
          <svg className="doodle doodle-book" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
          <svg className="doodle doodle-pencil" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
          </svg>
          <svg className="doodle doodle-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M12 3a9 9 0 1 0 9 9 9.75 9.75 0 0 1-9-9z" />
          </svg>
          <svg className="doodle doodle-sparkle-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M12 3c.13 4.5 1.5 5.87 6 6-4.5.13-5.87 1.5-6 6-.13-4.5-1.5-5.87-6-6 4.5-.13 5.87-1.5 6-6Z" />
          </svg>
        </div>

        <header className="topbar">
          <div>
            <span className="eyebrow">MY STUDY SPACE</span>
            <h1>Good morning 👋</h1>
          </div>
          <div className="top-actions">
            <NavLink
              className="icon-btn"
              to="/reminders"
              title="Reminders"
              onClick={(e) => handleLinkClick(e, "reminders")}
            >
              <RemindersIcon size={18} />
            </NavLink>
            <NavLink
              className="avatar"
              to="/settings"
              onClick={(e) => handleLinkClick(e, "settings")}
            >
              {userInitials}
            </NavLink>
          </div>
        </header>
        <div className="page-content">
          <Outlet />
        </div>
      </main>

      {/* Auth Modal Overlay */}
      {showAuth && (
        <Modal
          title={isSignUp ? "Create an Account" : "Sign In to StudyOS"}
          onClose={() => {
            setShowAuth(false);
            setAuthError("");
          }}
        >
          <form className="modal-form" onSubmit={handleAuthSubmit}>
            <p className="muted small" style={{ marginBottom: "8px" }}>
              {isSignUp
                ? "Create a StudyOS account to save your study timetable, notes, tasks, and focus sessions."
                : "Enter your email and password to log in and unlock your student workspace."}
            </p>
            <label>
              Email address
              <input
                type="email"
                placeholder="e.g. name@student.com"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                required
                autoFocus
              />
            </label>
            <label>
              Password
              <input
                type="password"
                placeholder="••••••••"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                required
              />
            </label>

            {authError && (
              <p style={{ color: "var(--red-text)", fontSize: "12px", fontWeight: "600", marginTop: "4px" }}>
                ⚠️ {authError}
              </p>
            )}

            <button className="primary-btn" style={{ marginTop: "8px" }}>
              {isSignUp ? "Register Account" : "Sign In"}
            </button>

            <p className="muted small" style={{ marginTop: "12px", textAlign: "center" }}>
              {isSignUp ? "Already have an account?" : "Don't have an account yet?"}{" "}
              <button
                type="button"
                style={{ color: "var(--primary)", fontWeight: "700", textDecoration: "underline" }}
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setAuthError("");
                }}
              >
                {isSignUp ? "Log In" : "Sign Up"}
              </button>
            </p>
          </form>
        </Modal>
      )}
    </div>
  );
}
