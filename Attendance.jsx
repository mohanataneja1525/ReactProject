
import { useState } from "react";
import { Card, ProgressBar, Empty } from "../components/UI";
import { attendancePercent, safeBunks, requiredClasses } from "../utils/attendance";

export default function Attendance({data,setData}) {
  const [form,setForm]=useState({name:"",total:"",attended:""});
  const add=e=>{
    e.preventDefault();
  };
  const update=(id,key,value)=>{};
  const remove=id=>{};
  return <div>
    <div className="page-title"><div><span className="eyebrow">ACADEMICS</span><h2>Attendance</h2><p className="muted">Keep every subject above the safe line.</p></div></div>
    <Card><form className="form-grid" onSubmit={add}>
      <label>Subject<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Java" required/></label>
      <label>Total classes<input type="number" min="1" value={form.total} onChange={e=>setForm({...form,total:e.target.value})} required/></label>
      <label>Attended classes<input type="number" min="0" value={form.attended} onChange={e=>setForm({...form,attended:e.target.value})} required/></label>
      <div className="form-end"><button className="primary-btn">Add subject</button></div>
    </form></Card>
    <div className="subject-grid">
      {data.subjects.length?data.subjects.map(s=>{
        const pct=attendancePercent(s.attended,s.total), bunk=safeBunks(s.attended,s.total), need=requiredClasses(s.attended,s.total);
        return <Card key={s.id}>
          <div className="card-head"><h3>{s.name}</h3><button onClick={()=>remove(s.id)}>Delete</button></div>
          <div className="big-number">{pct.toFixed(1)}<span>%</span></div>
          <ProgressBar value={pct}/>
          <div className="mini-stats"><span>Total<strong>{s.total}</strong></span><span>Attended<strong>{s.attended}</strong></span><span>Safe bunks<strong>{bunk}</strong></span></div>
          <p className={pct<75?"warning":"success"}>{pct<75?`You need ${need} consecutive classes to reach 75%.`:"You are above 75%."}</p>
          <div className="stepper"><label>Attended <input type="number" min="0" max={s.total} value={s.attended} readOnly/></label><label>Total <input type="number" min={s.attended||1} value={s.total} readOnly/></label></div>
        </Card>
      }):<Card><Empty text="No subjects yet. Add one above."/></Card>}
    </div>
  </div>;
}