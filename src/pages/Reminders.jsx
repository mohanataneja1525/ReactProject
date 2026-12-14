
import { useEffect, useState } from "react";
import { Card, Empty } from "../components/UI";
import { todayISO, formatDate } from "../utils/dateUtils";

const blank = {
  title: "",
  description: "",
  date: todayISO(),
  time: "",
  subject: ""
};

export default function Reminders({ data, setData }) {
  const [form, setForm] = useState(blank);
  const [now, setNow] = useState(new Date());

  // Update current time every second
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  // Save a new reminder
  const save = (e) => {
    e.preventDefault();

    const title = form.title.trim();

    if (!title || !form.date || !form.time) {
      return;
    }

    setData((d) => ({
      ...d,
      reminders: [
        ...d.reminders,
        {
          ...form,
          title,
          subject: form.subject.trim(),
          id: crypto.randomUUID(),
          done: false
        }
      ]
    }));

    setForm(blank);
  };

  // Mark reminder as complete
  const complete = (id) =>
    setData((d) => ({
      ...d,
      reminders: d.reminders.map((r) =>
        r.id === id ? { ...r, done: true } : r
      )
    }));

  // Delete reminder
  const remove = (id) =>
    setData((d) => ({
      ...d,
      reminders: d.reminders.filter((r) => r.id !== id)
    }));

  // Check whether reminder is due
  const due = (r) =>
    new Date(`${r.date}T${r.time}`) <= now;

  return (
    <div>
      <div className="page-title">
        <div>
          <span className="eyebrow">ALERTS</span>
          <h2>Reminders</h2>
          <p className="muted">
            Never lose track of a deadline.
          </p>
        </div>
      </div>

      <Card>
        <form className="form-grid" onSubmit={save}>
          <label>
            Title
            <input
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
              placeholder="Java Assignment"
              required
            />
          </label>

          <label>
            Description
            <input
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
          </label>

          <label>
            Date
            <input
              type="date"
              value={form.date}
              onChange={(e) =>
                setForm({ ...form, date: e.target.value })
              }
              required
            />
          </label>

          <label>
            Time
            <input
              type="time"
              value={form.time}
              onChange={(e) =>
                setForm({ ...form, time: e.target.value })
              }
              required
            />
          </label>

          <label>
            Subject
            <input
              value={form.subject}
              onChange={(e) =>
                setForm({ ...form, subject: e.target.value })
              }
            />
          </label>

          <div className="form-end">
            <button className="primary-btn">
              Set reminder
            </button>
          </div>
        </form>
      </Card>

      <Card>
        <div className="card-head">
          <h3>My reminders</h3>
          <span className="muted">Live time checking</span>
        </div>

        {data.reminders.length ? (
          data.reminders.map((r) => (
            <div
              className={"reminder-row " + (r.done ? "done-row" : "")}
              key={r.id}
            >
              <div>
                <strong>{r.title}</strong>
                <p>{r.description}</p>
                <small>
                  {formatDate(r.date)} · {r.time} · {r.subject || "General"}
                </small>
              </div>

              <div>
                {!r.done && due(r) && (
                  <span className="badge high">Due</span>
                )}

                {!r.done && (
                  <button onClick={() => complete(r.id)}>
                    Complete
                  </button>
                )}

                <button onClick={() => remove(r.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <Empty text="No reminders yet." />
        )}
      </Card>
    </div>
  );
}
