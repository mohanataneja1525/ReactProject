import React from "react";
import { Card } from "../components/UI";

export default function Settings({ data, setData }) {
  const reset = () => {
    // Non-functional
  };

  const logout = () => {
    // Non-functional
  };

  return (
    <div>
      <div className="page-title">
        <div>
          <span className="eyebrow">PREFERENCES</span>
          <h2>Settings</h2>
          <p className="muted">Simple controls for your workspace.</p>
        </div>
      </div>

      {data.auth?.loggedIn && (
        <Card>
          <div className="settings-row">
            <div>
              <strong>Account</strong>
              <p>Signed in as <strong>{data.auth.email}</strong></p>
            </div>
            <button className="ghost-btn" onClick={logout}>Sign out</button>
          </div>
        </Card>
      )}

      <Card>
        <div className="settings-row">
          <div>
            <strong>Data storage</strong>
            <p>StudyOS currently stores your data in this browser's localStorage.</p>
          </div>
          <span className="badge">Local</span>
        </div>
      </Card>

      <Card>
        <div className="settings-row">
          <div>
            <strong>Reset StudyOS</strong>
            <p>This removes tasks, goals, attendance, notes and all saved data from this browser.</p>
          </div>
          <button className="danger-btn" onClick={reset}>Clear all data</button>
        </div>
      </Card>
    </div>
  );
}