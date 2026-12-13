
import { useState } from "react";
import { Card, Empty } from "../components/UI";
import { todayISO } from "../utils/dateUtils";
const blank={title:"",subject:"",date:todayISO(),start:"10:00",end:"11:00",description:""};

export default function Schedule({data,setData}) {
  const [form,setForm]=useState(blank);
  const save=e=>{e.preventDefault();if(!form.title)return;setData(d=>({...d,schedule:[...d.schedule,{...form,id:crypto.randomUUID()}]}));setForm(blank)};
  const remove=id=>setData(d=>({...d,schedule:d.schedule.filter(s=>s.id!==id)}));
  const today=data.schedule.filter(s=>s.date===todayISO()).sort((a,b)=>a.start.localeCompare(b.start));
  return <div><div className="page-title"><div><span className="eyebrow">DAILY PLAN</span><h2>Today's Schedule</h2><p className="muted">Add classes, practice sessions or breaks.</p></div></div>
    <Card><form className="form-grid" onSubmit={save}><label>Activity<input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Java Class" required/></label><label>Subject<input value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}/></label><label>Date<input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></label><label>Start<input type="time" value={form.start} onChange={e=>setForm({...form,start:e.target.value})}/></label><label>End<input type="time" value={form.end} onChange={e=>setForm({...form,end:e.target.value})}/></label><label>Description<input value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label><div className="form-end"><button className="primary-btn">Add schedule</button></div></form></Card>
    <Card><div className="card-head"><h3>Today</h3><span className="muted">{today.length} items</span></div>{today.length?today.map(s=><div className="schedule-row large" key={s.id}><strong>{s.start} – {s.end}</strong><div><h4>{s.title}</h4><span>{s.subject}</span><p>{s.description}</p></div><button onClick={()=>remove(s.id)}>Delete</button></div>):<Empty text="No schedule added for today."/>}</Card>
    <Card><div className="card-head"><h3>All schedule items</h3></div>{data.schedule.length?data.schedule.map(s=><div className="list-row" key={s.id}><strong>{s.date}</strong><span>{s.start}–{s.end} · {s.title}</span><button onClick={()=>remove(s.id)}>Delete</button></div>):<Empty text="No schedule items yet."/>}</Card>
  </div>;
}
