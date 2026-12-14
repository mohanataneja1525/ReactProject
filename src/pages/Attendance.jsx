
import { useState } from "react";
import { Card, ProgressBar, Empty } from "../components/UI";
import {
  attendancePercent,
  safeBunks,
  requiredClasses
} from "../utils/attendance";

export default function Attendance({ data, setData }) {

  const [form, setForm] = useState({
    name: "",
    total: "",
    attended: ""
  });

  // Add a new subject
  const addSubject = (e) => {
    e.preventDefault();

    const total = Number(form.total);
    const attended = Number(form.attended);
    const name = form.name.trim();

    if (
      !name ||
      !Number.isInteger(total) ||
      !Number.isInteger(attended) ||
      total <= 0 ||
      attended < 0 ||
      attended > total
    ) {
      return;
    }

    const newSubject = {
      id: crypto.randomUUID(),
      name,
      total,
      attended
    };

    setData((previousData) => ({
      ...previousData,
      subjects: [...previousData.subjects, newSubject]
    }));

    setForm({
      name: "",
      total: "",
      attended: ""
    });
  };

  // Update subject details with validation
  const updateSubject = (id, key, value) => {
    if (value === "") return;

    const newValue = Number(value);

    if (!Number.isInteger(newValue)) return;

    setData((previousData) => ({
      ...previousData,
      subjects: previousData.subjects.map((subject) => {
        if (subject.id === id) {

          if (key === "attended") {
            if (newValue < 0 || newValue > subject.total) {
              return subject;
            }
          }

          if (key === "total") {
            if (newValue < 1 || newValue < subject.attended) {
              return subject;
            }
          }

          return {
            ...subject,
            [key]: newValue
          };
        }

        return subject;
      })
    }));
  };

  // Delete a subject
  const deleteSubject = (id) => {
    setData((previousData) => ({
      ...previousData,
      subjects: previousData.subjects.filter(
        (subject) => subject.id !== id
      )
    }));
  };

  return (
    <div>

      <div className="page-title">
        <div>
          <span className="eyebrow">ACADEMICS</span>
          <h2>Attendance</h2>
          <p className="muted">
            Keep every subject above the safe line.
          </p>
        </div>
      </div>

      {/* Form to add a subject */}
      <Card>
        <form className="form-grid" onSubmit={addSubject}>

          <label>
            Subject
            <input
              type="text"
              value={form.name}
              placeholder="Java"
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              required
            />
          </label>

          <label>
            Total classes
            <input
              type="number"
              min="1"
              step="1"
              value={form.total}
              onChange={(e) =>
                setForm({ ...form, total: e.target.value })
              }
              required
            />
          </label>

          <label>
            Attended classes
            <input
              type="number"
              min="0"
              step="1"
              value={form.attended}
              onChange={(e) =>
                setForm({ ...form, attended: e.target.value })
              }
              required
            />
          </label>

          <div className="form-end">
            <button className="primary-btn" type="submit">
              Add subject
            </button>
          </div>

        </form>
      </Card>

      {/* Display all subjects */}
      <div className="subject-grid">

        {data.subjects.length > 0 ? (

          data.subjects.map((subject) => {

            const percentage = attendancePercent(
              subject.attended,
              subject.total
            );

            const bunkCount = safeBunks(
              subject.attended,
              subject.total
            );

            const required = requiredClasses(
              subject.attended,
              subject.total
            );

            return (
              <Card key={subject.id}>

                <div className="card-head">
                  <h3>{subject.name}</h3>

                  <button
                    type="button"
                    onClick={() => deleteSubject(subject.id)}
                  >
                    Delete
                  </button>
                </div>

                <div className="big-number">
                  {percentage.toFixed(1)}
                  <span>%</span>
                </div>

                <ProgressBar value={percentage} />

                <div className="mini-stats">

                  <span>
                    Total
                    <strong>{subject.total}</strong>
                  </span>

                  <span>
                    Attended
                    <strong>{subject.attended}</strong>
                  </span>

                  <span>
                    Safe bunks
                    <strong>{bunkCount}</strong>
                  </span>

                </div>

                <p className={percentage < 75 ? "warning" : "success"}>
                  {percentage < 75
                    ? `You need ${required} consecutive classes to reach 75%.`
                    : "You are above 75%."}
                </p>

                {/* Update attendance counts */}
                <div className="stepper">

                  <label>
                    Attended
                    <input
                      type="number"
                      min="0"
                      max={subject.total}
                      step="1"
                      value={subject.attended}
                      onChange={(e) =>
                        updateSubject(
                          subject.id,
                          "attended",
                          e.target.value
                        )
                      }
                    />
                  </label>

                  <label>
                    Total
                    <input
                      type="number"
                      min={Math.max(1, subject.attended)}
                      step="1"
                      value={subject.total}
                      onChange={(e) =>
                        updateSubject(
                          subject.id,
                          "total",
                          e.target.value
                        )
                      }
                    />
                  </label>

                </div>

              </Card>
            );
          })

        ) : (

          <Card>
            <Empty text="No subjects yet. Add one above." />
          </Card>

        )}

      </div>
    </div>
  );
}
