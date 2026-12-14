
import { useState } from "react";
import { Card } from "../components/UI";
import {
  attendancePercent,
  safeBunks,
  requiredClasses
} from "../utils/attendance";

export default function ClassBunker({ data }) {

  const [total, setTotal] = useState(40);
  const [attended, setAttended] = useState(32);

  // Validate attendance inputs
  const isValid =
    Number.isInteger(total) &&
    Number.isInteger(attended) &&
    total > 0 &&
    attended >= 0 &&
    attended <= total;

  // Calculate current attendance percentage
  const percentage = isValid
    ? attendancePercent(attended, total)
    : 0;

  return (
    <div>

      <div className="page-title">
        <div>
          <span className="eyebrow">ATTENDANCE TOOL</span>
          <h2>Class Bunker</h2>
          <p className="muted">
            Check before you decide to miss a class.
          </p>
        </div>
      </div>

      <Card>

        <div className="form-grid bunker-input">

          <label>
            Total Classes
            <input
              type="number"
              min="1"
              step="1"
              value={total}
              onChange={(e) => setTotal(Number(e.target.value))}
            />
          </label>

          <label>
            Attended Classes
            <input
              type="number"
              min="0"
              max={total}
              step="1"
              value={attended}
              onChange={(e) => setAttended(Number(e.target.value))}
            />
          </label>

        </div>

        {!isValid && (
          <p className="warning">
            Please enter valid whole numbers. Attended classes
            cannot exceed total classes.
          </p>
        )}

        {isValid && (

          <div className="bunker-result">

            <span>Current attendance</span>

            <strong>
              {percentage.toFixed(1)}%
            </strong>

            <div className="three-results">

              <div>
                <b>{safeBunks(attended, total)}</b>
                <span>Safe bunks</span>
              </div>

              <div>
                <b>{requiredClasses(attended, total)}</b>
                <span>Classes needed</span>
              </div>

              <div>
                <b>{percentage >= 75 ? "YES" : "NO"}</b>
                <span>Safe to bunk?</span>
              </div>

            </div>

            <p className={percentage >= 75 ? "success" : "warning"}>
              {percentage >= 75
                ? "You are currently above 75%. Check the safe-bunks number before missing another class."
                : "You are below 75%. Focus on attending consecutive classes to recover."}
            </p>

          </div>

        )}

      </Card>

    </div>
  );
}
