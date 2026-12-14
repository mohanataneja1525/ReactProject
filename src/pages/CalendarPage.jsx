
import { useMemo, useState } from "react";
import { Card } from "../components/UI";
import { todayISO } from "../utils/dateUtils";
import { attendancePercent, afterClass } from "../utils/attendance";

export default function CalendarPage({ data }) {
  const [selected, setSelected] = useState(todayISO());

  const items = useMemo(
    () => ({
      classes: data.timetable.filter((x) => x.date === selected),
      schedule: data.schedule.filter((x) => x.date === selected),
      reminders: data.reminders.filter((x) => x.date === selected),
      tests: data.tests.filter((x) => x.date === selected)
    }),
    [data, selected]
  );

  // Get unique dates and sort them chronologically
  const dates = [
    ...new Set([
      ...data.timetable.map((x) => x.date),
      ...data.schedule.map((x) => x.date),
      ...data.reminders.map((x) => x.date),
      ...data.tests.map((x) => x.date)
    ])
  ]
    .filter(Boolean)
    .sort();

  const events = [
    ...items.schedule.map((x) => ["Schedule", x.title, x.start]),
    ...items.reminders.map((x) => ["Reminder", x.title, x.time]),
    ...items.tests.map((x) => ["Test", x.name, x.time])
  ];

  return (
    <div>
      <div className="page-title">
        <div>
          <span className="eyebrow">PLANNER</span>
          <h2>Calendar</h2>
          <p className="muted">
            Pick a date to see your academic day.
          </p>
        </div>
      </div>

      <Card>
        <div className="date-strip">
          <input
            type="date"
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
          />

          {dates.slice(0, 8).map((d) => (
            <button
              className={d === selected ? "selected" : ""}
              key={d}
              onClick={() => setSelected(d)}
            >
              {d.slice(8)}
              <small>{d.slice(5, 7)}</small>
            </button>
          ))}
        </div>
      </Card>

      <div className="two-col">
        <Card>
          <div className="card-head">
            <h3>Classes</h3>
            <span>{items.classes.length}</span>
          </div>

          {items.classes.length ? (
            items.classes.map((c) => (
              <div className="schedule-row" key={c.id}>
                <strong>{c.start} – {c.end}</strong>
                <span>{c.subject}</span>
                <small>{c.room || "Room not set"}</small>

                {data.subjects
                  .filter((s) => s.name === c.subject)
                  .map((s) => {
                    const pct = attendancePercent(s.attended, s.total);
                    const attend = afterClass(s.attended, s.total, true);
                    const miss = afterClass(s.attended, s.total, false);

                    return (
                      <p
                        className={miss < 75 ? "warning" : "muted"}
                        key={s.id}
                      >
                        {pct.toFixed(1)}% now · attend → {attend.toFixed(1)}%
                        · miss → {miss.toFixed(1)}%
                        {miss < 75 ? " ⚠ Do not bunk." : ""}
                      </p>
                    );
                  })}
              </div>
            ))
          ) : (
            <p className="muted">No classes on this date.</p>
          )}
        </Card>

        <Card>
          <div className="card-head">
            <h3>Other events</h3>
            <span>{events.length}</span>
          </div>

          {events.length ? (
            events.map((x, i) => (
              <div className="list-row" key={i}>
                <span className="badge">{x[0]}</span>
                <strong>{x[1]}</strong>
                <small>{x[2]}</small>
              </div>
            ))
          ) : (
            <p className="muted">No events on this date.</p>
          )}
        </Card>
      </div>
    </div>
  );
}
