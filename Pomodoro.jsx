
import { useEffect, useRef, useState } from "react";
import { Card } from "../components/UI";

export default function Pomodoro({data,setData}) {
  const [seconds,setSeconds]=useState(25*60),[running,setRunning]=useState(false),[mode,setMode]=useState("Work");
  const ref=useRef(null);
  useEffect(()=>{if(!running)return;ref.current=setInterval(()=>setSeconds(s=>{if(s<=1){clearInterval(ref.current);setRunning(false);if(mode==="Work"){setData(d=>({...d,pomodoroSessions:[...d.pomodoroSessions,{id:crypto.randomUUID(),minutes:25,date:new Date().toISOString().slice(0,10)}]}));setMode("Break");return 5*60}setMode("Work");return 25*60}return s-1}),1000);return()=>clearInterval(ref.current)},[running,mode,setData]);
  const reset=()=>{setRunning(false);setSeconds(mode==="Work"?25*60:5*60)};
  const mins=String(Math.floor(seconds/60)).padStart(2,"0"), secs=String(seconds%60).padStart(2,"0");
  return <div><div className="page-title"><div><span className="eyebrow">FOCUS</span><h2>Pomodoro</h2><p className="muted">One focused session at a time.</p></div></div>
    <div className="pomodoro-wrap"><Card className="timer-card"><span className="eyebrow">{mode.toUpperCase()} SESSION</span><div className="timer">{mins}:{secs}</div><div className="timer-actions"><button className="primary-btn" onClick={()=>setRunning(!running)}>{running?"Pause":"Start"}</button><button className="ghost-btn" onClick={reset}>Reset</button></div></Card>
    <Card><div className="card-head"><h3>Completed sessions</h3><strong>{data.pomodoroSessions.length}</strong></div>{data.pomodoroSessions.slice(-8).reverse().map(s=><div className="list-row" key={s.id}><span>Focus session</span><strong>{s.minutes} min</strong><small>{s.date}</small></div>)}{!data.pomodoroSessions.length&&<p className="muted">Complete a work session to see it here.</p>}</Card></div>
  </div>;
}

