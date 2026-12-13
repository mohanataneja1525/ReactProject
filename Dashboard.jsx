import React from "react";
import { Link } from "react-router-dom";
import { useMemo } from "react";
import { Card, ProgressBar } from "../components/UI";
import { attendancePercent } from "../utils/attendance";
import { todayISO } from "../utils/dateUtils";
import {
  TasksIcon,
  GoalsIcon,
  AttendanceIcon,
  CalendarIcon,
  PomodoroIcon,
  TestsIcon,
  ArrowRightIcon
} from "../components/Icons";

export default function Dashboard({ data, setShowAuth }) {
  const today = todayISO();
  const loggedIn = data.auth?.loggedIn;

  const stats = useMemo(() => ({
    tasks: data.tasks.length,
    pending: data.tasks.filter(t => !t.done).length,
    goalsDone: data.goals.filter(g => g.done).length,
    goalsTotal: data.goals.length,
    attendance: data.subjects.length
      ? data.subjects.reduce((a, s) => a + attendancePercent(s.attended, s.total), 0) / data.subjects.length
      : 0,
    todayTasks: data.tasks.filter(t => t.date === today),
    todaySchedule: data.schedule.filter(s => s.date === today),
    tests: data.tests.filter(t => new Date(t.date + "T23:59:59") >= new Date())
  }), [data, today]);

  const tiles = [
    { path: "tasks", Icon: TasksIcon, title: "My Tasks", value: stats.pending, label: "pending" },
    { path: "goals", Icon: GoalsIcon, title: "Goals", value: `${stats.goalsDone}/${stats.goalsTotal}`, label: "completed" },
    { path: "attendance", Icon: AttendanceIcon, title: "Attendance", value: `${stats.attendance.toFixed(0)}%`, label: "average" },
    { path: "calendar", Icon: CalendarIcon, title: "Calendar", value: data.timetable.length, label: "classes" },
    { path: "pomodoro", Icon: PomodoroIcon, title: "Pomodoro", value: data.pomodoroSessions.length, label: "sessions" },
    { path: "tests", Icon: TestsIcon, title: "Upcoming Tests", value: stats.tests.length, label: "tests" }
  ];

  const handleActionClick = (e) => {
    if (!loggedIn) {
      e.preventDefault();
      setShowAuth(true);
    }
  };

  return (
    <div className="dashboard">
      <div className="hero-row">
        <div>
          <span className="eyebrow">OVERVIEW</span>
          <h2>Your study day at a glance.</h2>
          <p className="muted">Everything important, without the clutter.</p>
        </div>
        <Link className="primary-btn" to="/tasks" onClick={handleActionClick}>+ Add task</Link>
      </div>

      <div className="stat-grid">
        {tiles.map(({ path, Icon, title, value, label }) => (
          <Link
            className="stat-card"
            to={"/" + path}
            key={path}
            onClick={handleActionClick}
          >
            <div className="stat-icon">
              <Icon size={20} />
            </div>
            <div className="stat-content">
              <span>{title}</span>
              <strong>{value}</strong>
              <small>{label}</small>
            </div>
            <span className="stat-arrow">
              <ArrowRightIcon size={14} />
            </span>
          </Link>
        ))}
      </div>

      <div className="two-col">
        <Card>
          <div className="card-head">
            <div>
              <span className="eyebrow">TODAY</span>
              <h3>Today's Tasks</h3>
            </div>
            <Link to="/tasks" className="card-action-link" onClick={handleActionClick}>View all</Link>
          </div>
          {stats.todayTasks.length ? (
            stats.todayTasks.slice(0, 5).map(t => (
              <div className="list-row" key={t.id}>
                <span className={"dot " + (t.done ? "done" : "")}></span>
                <span className={t.done ? "strike" : ""}>{t.title}</span>
                <small>{t.time || "—"}</small>
              </div>
            ))
          ) : (
            <p className="muted">No tasks for today.</p>
          )}
        </Card>

        <Card>
          <div className="card-head">
            <div>
              <span className="eyebrow">CLASSES</span>
              <h3>Today's Schedule</h3>
            </div>
            <Link to="/schedule" className="card-action-link" onClick={handleActionClick}>View all</Link>
          </div>
          {stats.todaySchedule.length ? (
            stats.todaySchedule.slice(0, 5).map(s => (
              <div className="schedule-row" key={s.id}>
                <strong>{s.start} – {s.end}</strong>
                <span>{s.title}</span>
                <small>{s.subject}</small>
              </div>
            ))
          ) : (
            <p className="muted">No schedule added for today.</p>
          )}
        </Card>
      </div>

      <div className="two-col">
        <Card>
          <div className="card-head">
            <div>
              <span className="eyebrow">GOALS</span>
              <h3>Weekly Progress</h3>
            </div>
            <Link to="/goals" className="card-action-link" onClick={handleActionClick}>Manage</Link>
          </div>
          <div className="big-number">
            {stats.goalsDone}
            <span>/{stats.goalsTotal} completed</span>
          </div>
          <ProgressBar value={stats.goalsDone} max={stats.goalsTotal || 1} />
        </Card>

        <Card>
          <div className="card-head">
            <div>
              <span className="eyebrow">ATTENDANCE</span>
              <h3>Average Attendance</h3>
            </div>
            <Link to="/attendance" className="card-action-link" onClick={handleActionClick}>Details</Link>
          </div>
          <div className="big-number">
            {stats.attendance.toFixed(1)}
            <span>%</span>
          </div>
          <ProgressBar value={stats.attendance} />
          <p className="muted small">75% is treated as the minimum safe level.</p>
        </Card>
      </div>
    </div>
  );
}
