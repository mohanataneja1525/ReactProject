import { useState } from "react";
import { Card, Empty } from "../components/UI";
import { daysUntil, formatDate } from "../utils/dateUtils";

// Empty form values
const blankForm = {
  name: "",
  subject: "",
  date: "",
  time: "10:00",
  syllabus: "",
  room: ""
};

export default function Tests({ data, setData }) {

  const [form, setForm] = useState(blankForm);

  // Add a new test
  const addTest = (e) => {
    e.preventDefault();

    if (!form.name || !form.date) {
      return;
    }

    const newTest = {
      ...form,
      id: crypto.randomUUID()
    };

    setData((previousData) => ({
      ...previousData,
      tests: [...previousData.tests, newTest]
    }));

    setForm(blankForm);
  };

  // Delete a test
  const deleteTest = (id) => {
    setData((previousData) => ({
      ...previousData,
      tests: previousData.tests.filter(
        (test) => test.id !== id
      )
    }));
  };

  // Separate upcoming and past tests
  const upcomingTests = data.tests
    .filter((test) => daysUntil(test.date) >= 0)
    .sort((a, b) => a.date.localeCompare(b.date));

  const pastTests = data.tests.filter(
    (test) => daysUntil(test.date) < 0
  );

  return (
    <div>

      <div className="page-title">
        <div>
          <span className="eyebrow">EXAMS</span>
          <h2>Upcoming Tests</h2>
          <p className="muted">
            Keep deadlines visible and prepare early.
          </p>
        </div>
      </div>

      {/* Form to add a test */}
      <Card>
        <form className="form-grid" onSubmit={addTest}>

          <label>
            Test name
            <input
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              placeholder="Java Mid Term"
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
            />
          </label>

          <label>
            Syllabus/topics
            <input
              value={form.syllabus}
              onChange={(e) =>
                setForm({ ...form, syllabus: e.target.value })
              }
              placeholder="Inheritance, Polymorphism"
            />
          </label>

          <label>
            Room
            <input
              value={form.room}
              onChange={(e) =>
                setForm({ ...form, room: e.target.value })
              }
            />
          </label>

          <div className="form-end">
            <button className="primary-btn">
              Add test
            </button>
          </div>

        </form>
      </Card>

      {/* Upcoming tests section */}
      <Card>

        <div className="card-head">
          <h3>Upcoming</h3>
          <span>{upcomingTests.length} tests</span>
        </div>

        {upcomingTests.length > 0 ? (

          upcomingTests.map((test) => (

            <div className="test-row" key={test.id}>

              <div>
                <span className="eyebrow">
                  {test.subject || "TEST"}
                </span>

                <h3>{test.name}</h3>

                <p>
                  {formatDate(test.date)} · {test.time}
                  {test.room && ` · ${test.room}`}
                </p>

                <small>
                  {test.syllabus || "No syllabus added."}
                </small>
              </div>

              <div className="countdown">
                {daysUntil(test.date)}
                <span>days left</span>
              </div>

              <button onClick={() => deleteTest(test.id)}>
                Delete
              </button>

            </div>

          ))

        ) : (

          <Empty text="No upcoming tests." />

        )}

      </Card>

      {/* Past tests section */}
      <Card>

        <div className="card-head">
          <h3>Past Tests</h3>
        </div>

        {pastTests.length > 0 ? (

          pastTests.map((test) => (

            <div className="list-row" key={test.id}>

              <strong>{test.name}</strong>

              <span>{test.subject}</span>

              <small>{formatDate(test.date)}</small>

            </div>

          ))

        ) : (

          <p className="muted">
            No past tests.
          </p>

        )}

      </Card>

    </div>
  );
}
