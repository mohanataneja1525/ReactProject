import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useMemo } from "react";
import { useTheme } from "../context/ThemeContext";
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

export default function Layout({ data }) {
  const { isDark, toggleTheme } = useTheme();
  const pending = useMemo(() => (data?.tasks || []).filter(t => !t.done).length, [data?.tasks]);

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
            return (
              <NavLink key={path} to={"/" + path} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                <span className="nav-link-icon">{Icon && <Icon size={18} />}</span>
                <span className="nav-link-label">{label}</span>
                {label === "Tasks" && pending > 0 && <small className="nav-badge">{pending}</small>}
                {label === "Goals" && <small className="nav-badge" style={{ backgroundColor: "var(--primary-soft)", color: "var(--primary-dark)" }}>Redux</small>}
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="user-profile">
            <div className="avatar-small">M</div>
            <div className="user-info">
              <strong>Marcus Aurelius</strong>
              <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>Evaluation Component 2</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div>
            <span className="eyebrow">MY STUDY SPACE</span>
            <h1>Good morning 👋</h1>
          </div>
          <div className="top-actions" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <button
              type="button"
              className="ghost-btn"
              onClick={toggleTheme}
              title="Toggle Theme (Context API)"
              style={{ fontSize: "12px", padding: "6px 10px" }}
            >
              {isDark ? "☀️ Light" : "🌙 Dark"}
            </button>
            <NavLink className="icon-btn" to="/reminders" title="Reminders">
              <RemindersIcon size={18} />
            </NavLink>
            <NavLink className="avatar" to="/settings">M</NavLink>
          </div>
        </header>
        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
