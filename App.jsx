import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Goals from "./pages/Goals";
import Reminders from "./pages/Reminders";
import Schedule from "./pages/Schedule";
import Attendance from "./pages/Attendance";
import ClassBunker from "./pages/ClassBunker";
import CalendarPage from "./pages/CalendarPage";
import Notes from "./pages/Notes";
import Pomodoro from "./pages/Pomodoro";
import StudyProgress from "./pages/StudyProgress";
import Tests from "./pages/Tests";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import { useLocalStorage } from "./hooks/useLocalStorage";

const initial = {
  tasks: [],
  goals: [
    { id: "g1", title: "Complete Java Polymorphism", done: false },
    { id: "g2", title: "Finish React practice", done: false },
    { id: "g3", title: "Complete 3 coding problems", done: false }
  ],
  reminders: [],
  schedule: [],
  subjects: [],
  timetable: [],
  notes: [],
  tests: [],
  pomodoroSessions: [],
  auth: { loggedIn: true, email: "student@studyos.io" },
  users: []
};

export default function App() {
  const [data, setData] = useLocalStorage("studyos-data", initial);
  const [showAuth, setShowAuth] = useState(false);
  const location = useLocation();

  const loggedIn = data.auth?.loggedIn;

  useEffect(() => {
    if (location.state?.triggerAuth && !loggedIn) {
      setShowAuth(true);
      // Clean redirect state from history
      window.history.replaceState({}, document.title);
    }
  }, [location, loggedIn]);

  const props = { data, setData, showAuth, setShowAuth };

  const requireAuth = (element) => {
    return element;
  };

  return (
    <Routes>
      <Route element={<Layout data={data} setData={setData} showAuth={showAuth} setShowAuth={setShowAuth} />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard {...props} />} />
        <Route path="/tasks" element={requireAuth(<Tasks {...props} />)} />
        <Route path="/goals" element={requireAuth(<Goals {...props} />)} />
        <Route path="/reminders" element={requireAuth(<Reminders {...props} />)} />
        <Route path="/schedule" element={requireAuth(<Schedule {...props} />)} />
        <Route path="/attendance" element={requireAuth(<Attendance {...props} />)} />
        <Route path="/class-bunker" element={requireAuth(<ClassBunker {...props} />)} />
        <Route path="/calendar" element={requireAuth(<CalendarPage {...props} />)} />
        <Route path="/notes" element={requireAuth(<Notes {...props} />)} />
        <Route path="/pomodoro" element={requireAuth(<Pomodoro {...props} />)} />
        <Route path="/study-progress" element={requireAuth(<StudyProgress {...props} />)} />
        <Route path="/tests" element={requireAuth(<Tests {...props} />)} />
        <Route path="/settings" element={requireAuth(<Settings {...props} />)} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
