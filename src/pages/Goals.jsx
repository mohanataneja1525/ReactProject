
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addGoal, toggleGoal, deleteGoal } from "../redux/goalsSlice";
import { Card, ProgressBar, Empty } from "../components/UI";

export default function Goals() {
  // Read state from central Redux Toolkit Store
  const goals = useSelector((state) => state.goals.items);
  const dispatch = useDispatch();

  // Local state for the input field
  const [title, setTitle] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();

    const cleanTitle = title.trim();

    if (!cleanTitle || cleanTitle.length > 100) return;

    // Dispatch Redux action
    dispatch(addGoal(cleanTitle));
    setTitle("");
  };

  const handleToggle = (id) => {
    dispatch(toggleGoal(id));
  };

  const handleRemove = (id) => {
    dispatch(deleteGoal(id));
  };

  const completedCount = goals.filter((g) => g.done).length;
  const percentage = goals.length
    ? Math.round((completedCount / goals.length) * 100)
    : 0;

  return (
    <div>
      <div className="page-title">
        <div>
          <span className="eyebrow">REDUX TOOLKIT SLICE</span>
          <h2>My Goals (Redux Managed)</h2>
          <p className="muted">
            State is managed via Redux Toolkit (<code>goalsSlice</code>) using <code>useSelector</code> and <code>useDispatch</code>.
          </p>
        </div>
      </div>

      <div className="two-col">
        <Card>
          <div className="card-head">
            <h3>Weekly Progress</h3>
            <strong>
              {completedCount}/{goals.length}
            </strong>
          </div>

          <ProgressBar value={completedCount} max={goals.length || 1} />
          <p className="muted">{percentage}% completed</p>
        </Card>

        <Card>
          <form className="inline-form" onSubmit={handleAdd}>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Add a weekly goal via Redux..."
              maxLength={100}
            />

            <button className="primary-btn" disabled={!title.trim()}>
              Add to Redux
            </button>

            <small className="muted">
              {title.length}/100 characters
            </small>
          </form>
        </Card>
      </div>

      <Card>
        <div className="card-head">
          <h3>Weekly Goals List</h3>
          <span className="badge" style={{ fontSize: "11px" }}>
            Redux Store
          </span>
        </div>

        {goals.length ? (
          goals.map((g) => (
            <div className="goal-row" key={g.id}>
              <label>
                <input
                  type="checkbox"
                  checked={g.done}
                  onChange={() => handleToggle(g.id)}
                />
                <span className={g.done ? "strike" : ""}>
                  {g.title}
                </span>
              </label>

              <button onClick={() => handleRemove(g.id)}>
                Delete
              </button>
            </div>
          ))
        ) : (
          <Empty text="No goals in Redux store yet." />
        )}
      </Card>
    </div>
  );
}
