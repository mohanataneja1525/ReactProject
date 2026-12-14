
import React, { useState } from "react";
import { Card, Empty } from "../components/UI";
import { todayISO } from "../utils/dateUtils";

const blank = {
  title: "",
  subject: "",
  date: todayISO(),
  time: "",
  priority: "Medium",
};

export default function Tasks({ data, setData }) {
  const [form, setForm] = useState(blank);
  const [errors, setErrors] = useState({});
  const [editing, setEditing] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");

  // Validation Logic
  const validateField = (name, value) => {
    let error = "";

    if (name === "title") {
      if (!value.trim()) {
        error = "Task title is required.";
      } else if (value.trim().length < 3) {
        error = "Title must be at least 3 characters long.";
      }
    } else if (name === "subject") {
      if (!value.trim()) {
        error = "Subject name is required.";
      }
    } else if (name === "date") {
      if (!value) {
        error = "Please select a valid date.";
      }
    }

    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      const fieldError = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: fieldError }));
    }
  };

  // Form Submission Handler
  const save = (e) => {
    e.preventDefault();

    const validationErrors = {
      title: validateField("title", form.title),
      subject: validateField("subject", form.subject),
      date: validateField("date", form.date),
    };

    const activeErrors = {};

    if (validationErrors.title) activeErrors.title = validationErrors.title;
    if (validationErrors.subject) activeErrors.subject = validationErrors.subject;
    if (validationErrors.date) activeErrors.date = validationErrors.date;

    if (Object.keys(activeErrors).length > 0) {
      setErrors(activeErrors);
      setSuccessMsg("");
      return;
    }

    // Remove unnecessary spaces before saving
    const cleanedForm = {
      ...form,
      title: form.title.trim(),
      subject: form.subject.trim(),
    };

    // Save to StudyOS state
    setData((d) => ({
      ...d,
      tasks: editing
        ? d.tasks.map((t) =>
            t.id === editing ? { ...t, ...cleanedForm } : t
          )
        : [
            ...d.tasks,
            {
              ...cleanedForm,
              id: crypto.randomUUID
                ? crypto.randomUUID()
                : "t_" + Date.now(),
              done: false,
            },
          ],
    }));

    setSuccessMsg(
      editing
        ? "Task updated successfully!"
        : "Task added successfully!"
    );

    setForm(blank);
    setErrors({});
    setEditing(null);

    setTimeout(() => setSuccessMsg(""), 2500);
  };

  // Delete task
  const remove = (id) =>
    setData((d) => ({
      ...d,
      tasks: d.tasks.filter((t) => t.id !== id),
    }));

  // Toggle task completion
  const toggle = (id) =>
    setData((d) => ({
      ...d,
      tasks: d.tasks.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      ),
    }));

  // Edit task
  const edit = (t) => {
    setEditing(t.id);
    setForm({ ...t });
    setErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Reset or cancel editing
  const cancel = () => {
    setEditing(null);
    setForm(blank);
    setErrors({});
  };

  return (
    <div>
      <div className="page-title">
        <div>
          <span className="eyebrow">FORM HANDLING & VALIDATION</span>
          <h2>My Tasks</h2>
          <p className="muted">
            Plan, prioritize, and track tasks with controlled input validation.
          </p>
        </div>
      </div>

      {successMsg && (
        <div
          style={{
            padding: "10px 14px",
            backgroundColor: "var(--green-soft)",
            color: "var(--green-text)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-sm)",
            marginBottom: "14px",
            fontSize: "14px",
            fontWeight: "600",
          }}
        >
          ✓ {successMsg}
        </div>
      )}

      <Card>
        <form className="form-grid" onSubmit={save} noValidate>
          <label>
            Task title <span style={{ color: "var(--red)" }}>*</span>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Complete Java Polymorphism assignment"
              style={{
                borderColor: errors.title ? "var(--red)" : undefined,
                backgroundColor: errors.title ? "var(--red-soft)" : undefined,
              }}
            />
            {errors.title && (
              <span
                style={{
                  color: "var(--red)",
                  fontSize: "12px",
                  marginTop: "2px",
                  display: "block",
                }}
              >
                ⚠️ {errors.title}
              </span>
            )}
          </label>

          <label>
            Subject <span style={{ color: "var(--red)" }}>*</span>
            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="e.g. Java / React"
              style={{
                borderColor: errors.subject ? "var(--red)" : undefined,
                backgroundColor: errors.subject ? "var(--red-soft)" : undefined,
              }}
            />
            {errors.subject && (
              <span
                style={{
                  color: "var(--red)",
                  fontSize: "12px",
                  marginTop: "2px",
                  display: "block",
                }}
              >
                ⚠️ {errors.subject}
              </span>
            )}
          </label>

          <label>
            Date <span style={{ color: "var(--red)" }}>*</span>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              style={{
                borderColor: errors.date ? "var(--red)" : undefined,
                backgroundColor: errors.date ? "var(--red-soft)" : undefined,
              }}
            />
            {errors.date && (
              <span
                style={{
                  color: "var(--red)",
                  fontSize: "12px",
                  marginTop: "2px",
                  display: "block",
                }}
              >
                ⚠️ {errors.date}
              </span>
            )}
          </label>

          <label>
            Time
            <input
              type="time"
              name="time"
              value={form.time}
              onChange={handleChange}
            />
          </label>

          <label>
            Priority
            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </label>

          <div className="form-end">
            <button className="primary-btn">
              {editing ? "Update Task" : "Add Task"}
            </button>
            <button
              type="button"
              className="ghost-btn"
              onClick={cancel}
              title="Reset form fields"
            >
              {editing ? "Cancel Edit" : "Reset Form"}
            </button>
          </div>
        </form>
      </Card>

      <Card className="table-card">
        <div className="card-head">
          <h3>Task List</h3>
          <span className="muted">{data.tasks.length} total</span>
        </div>

        {data.tasks.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Status</th>
                  <th>Task</th>
                  <th>Subject</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Priority</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {data.tasks.map((t) => (
                  <tr key={t.id}>
                    <td>
                      <input
                        type="checkbox"
                        checked={t.done}
                        onChange={() => toggle(t.id)}
                      />
                    </td>

                    <td className={t.done ? "strike" : ""}>
                      {t.title}
                    </td>

                    <td>{t.subject || "—"}</td>
                    <td>{t.date}</td>
                    <td>{t.time || "—"}</td>

                    <td>
                      <span className={"badge " + t.priority.toLowerCase()}>
                        {t.priority}
                      </span>
                    </td>

                    <td className="actions">
                      <button onClick={() => edit(t)}>Edit</button>
                      <button onClick={() => remove(t.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty text="No tasks yet." />
        )}
      </Card>
    </div>
  );
}
