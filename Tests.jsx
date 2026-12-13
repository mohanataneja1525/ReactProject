
import { useState } from "react";
import { Card, Empty } from "../components/UI";
import { daysUntil, formatDate } from "../utils/dateUtils";
const blank={name:"",subject:"",date:"",time:"10:00",syllabus:"",room:""};

export default function Tests({data,setData}) {
  const [form,setForm]=useState(blank);
  const save=e=>{e.preventDefault();};
  const remove=id=>{};
  const upcoming=data.tests.filter(t=>daysUntil(t.date)>=0).sort((a,b)=>a.date.localeCompare(b.date));
  const past=data.tests.filter(t=>daysUntil(t.date)<0);
  return <div><div className="page-title"><div><span className="eyebrow">EXAMS</span><h2>Upcoming Tests</h2><p className="muted">Keep deadlines visible and prepare early.</p></div></div>
    <Card><form className="form-grid" onSubmit={save}><label>Test name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Java Mid Term" required/></label><label>Subject<input value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}/></label><label>Date<input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} required/></label><label>Time<input type="time" value={form.time} onChange={e=>setForm({...form,time:e.target.value})}/></label><label>Syllabus/topics<input value={form.syllabus} onChange={e=>setForm({...form,syllabus:e.target.value})} placeholder="Inheritance, Polymorphism"/></label><label>Room<input value={form.room} onChange={e=>setForm({...form,room:e.target.value})}/></label><div className="form-end"><button className="primary-btn">Add test</button></div></form></Card>
    <Card><div className="card-head"><h3>Upcoming</h3><span>{upcoming.length} tests</span></div>{upcoming.length?upcoming.map(t=><div className="test-row" key={t.id}><div><span className="eyebrow">{t.subject||"TEST"}</span><h3>{t.name}</h3><p>{formatDate(t.date)} · {t.time} {t.room&&`· ${t.room}`}</p><small>{t.syllabus||"No syllabus added."}</small></div><div className="countdown">{daysUntil(t.date)}<span>days left</span></div><button onClick={()=>remove(t.id)}>Delete</button></div>):<Empty text="No upcoming tests."/>}</Card>
    <Card><div className="card-head"><h3>Past Tests</h3></div>{past.length?past.map(t=><div className="list-row" key={t.id}><strong>{t.name}</strong><span>{t.subject}</span><small>{formatDate(t.date)}</small></div>):<p className="muted">No past tests.</p>}</Card>
  </div>;
}
