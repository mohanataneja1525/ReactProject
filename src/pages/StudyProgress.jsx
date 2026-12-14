
import React from "react";
import { Card, ProgressBar } from "../components/UI";
import { ScheduleIcon, ProgressIcon, PomodoroIcon } from "../components/Icons";

export default function StudyProgress({ data }) {
  // Get today's date using local timezone
  const currentDate = new Date();
  const today = [
    currentDate.getFullYear(),
    String(currentDate.getMonth() + 1).padStart(2, "0"),
    String(currentDate.getDate()).padStart(2, "0")
  ].join("-");

  const todayMin = data.pomodoroSessions
    .filter(s => s.date === today)
    .reduce((a, s) => a + s.minutes, 0);

  const weekMin = data.pomodoroSessions
    .reduce((a, s) => a + s.minutes, 0);

  const goal = 12 * 60;
  const goalPercentage = Math.min(
    100,
    Math.round((weekMin / goal) * 100)
  );

  return (
    <div>
      <div className="page-title">
        <div>
          <span className="eyebrow">ANALYTICS</span>
          <h2>Study Progress</h2>
          <p className="muted">Your focus time, based on completed Pomodoro sessions.</p>
        </div>
      </div>

      <div className="stat-grid three">
        <div className="stat-card">
          <div className="stat-icon">
            <ScheduleIcon size={20} />
          </div>
          <div className="stat-content">
            <span>Today's study</span>
            <strong>{Math.floor(todayMin / 60)}h {todayMin % 60}m</strong>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <ProgressIcon size={20} />
          </div>
          <div className="stat-content">
            <span>Total study</span>
            <strong>{Math.floor(weekMin / 60)}h {weekMin % 60}m</strong>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <PomodoroIcon size={20} />
          </div>
          <div className="stat-content">
            <span>Sessions</span>
            <strong>{data.pomodoroSessions.length}</strong>
          </div>
        </div>
      </div>

      <Card>
        <div className="card-head">
          <h3>Weekly Goal</h3>
          <strong>{Math.min(weekMin, goal)}/{goal} min</strong>
        </div>
        <ProgressBar value={weekMin} max={goal} />
        <p className="muted">{goalPercentage}% of your 12-hour goal</p>
      </Card>
    </div>
  );
}
