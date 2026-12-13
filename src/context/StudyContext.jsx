import React, { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

// 1. Create Study Context
const StudyContext = createContext();

const initialData = {
  tasks: [],
  reminders: [],
  schedule: [],
  subjects: [],
  timetable: [],
  notes: [],
  tests: [],
  pomodoroSessions: []
};

// 2. Create Study Provider (Solves prop-drilling across all 13 pages)
export function StudyProvider({ children }) {
  const [data, setData] = useLocalStorage("studyos-data", initialData);

  const value = {
    data,
    setData,
  };

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
}

// 3. Custom Hook for easy component consumption
export function useStudy() {
  const context = useContext(StudyContext);
  if (!context) {
    throw new Error("useStudy must be used within a StudyProvider");
  }
  return context;
}
