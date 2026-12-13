
import { Routes, Route, Navigate } from "react-router-dom";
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
    {id:"g1",title:"Complete Java Polymorphism",done:false},
    {id:"g2",title:"Finish React practice",done:false},
    {id:"g3",title:"Complete 3 coding problems",done:false}
  ],
  reminders: [],
  schedule: [],
  subjects: [],
  timetable: [],
  notes: [],
  tests: [],
  pomodoroSessions: []
};

export default function App(){
  const [data,setData]=useLocalStorage("studyos-data",initial);
  const props={data,setData};
  return <Routes>
    <Route element={<Layout data={data}/>}>
      <Route path="/" element={<Navigate to="/dashboard" replace/>}/>
      <Route path="/dashboard" element={<Dashboard {...props}/>}/>
      <Route path="/tasks" element={<Tasks {...props}/>}/>
      <Route path="/goals" element={<Goals {...props}/>}/>
      <Route path="/reminders" element={<Reminders {...props}/>}/>
      <Route path="/schedule" element={<Schedule {...props}/>}/>
      <Route path="/attendance" element={<Attendance {...props}/>}/>
      <Route path="/class-bunker" element={<ClassBunker {...props}/>}/>
      <Route path="/calendar" element={<CalendarPage {...props}/>}/>
      <Route path="/notes" element={<Notes {...props}/>}/>
      <Route path="/pomodoro" element={<Pomodoro {...props}/>}/>
      <Route path="/study-progress" element={<StudyProgress {...props}/>}/>
      <Route path="/tests" element={<Tests {...props}/>}/>
      <Route path="/settings" element={<Settings {...props}/>}/>
      <Route path="*" element={<NotFound/>}/>
    </Route>
  </Routes>;
}
