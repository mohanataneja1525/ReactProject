
import { useState } from "react";
import { Card, Empty } from "../components/UI";
import { todayISO } from "../utils/dateUtils";

const blank = {title:"",subject:"",date:todayISO(),time:"",priority:"Medium"};

export default function Tasks({data,setData}) {
  const [form,setForm] = useState(blank);
  const [editing,setEditing] = useState(null);

  const save = e => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setData(d => ({...d, tasks: editing
      ? d.tasks.map(t => t.id===editing ? {...t,...form} : t)
      : [...d.tasks,{...form,id:crypto.randomUUID(),done:false}]
    }));
    setForm(blank); setEditing(null);
  };
  const remove = id => setData(d=>({...d,tasks:d.tasks.filter(t=>t.id!==id)}));
  const toggle = id => setData(d=>({...d,tasks:d.tasks.map(t=>t.id===id?{...t,done:!t.done}:t)}));
  const edit = t => {setEditing(t.id); setForm({...t}); window.scrollTo({top:0,behavior:"smooth"});};

  return <div>
    <div className="page-title"><div><span className="eyebrow">PRODUCTIVITY</span><h2>My Tasks</h2><p className="muted">Plan, prioritize and finish your work.</p></div></div>
    <Card>
      <form className="form-grid" onSubmit={save}>
        <label>Task title<input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. Complete Java assignment" required/></label>
        <label>Subject<input value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} placeholder="Java"/></label>
        <label>Date<input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></label>
        <label>Time<input type="time" value={form.time} onChange={e=>setForm({...form,time:e.target.value})}/></label>
        <label>Priority<select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}><option>Low</option><option>Medium</option><option>High</option></select></label>
        <div className="form-end"><button className="primary-btn">{editing?"Update task":"Add task"}</button>{editing&&<button type="button" className="ghost-btn" onClick={()=>{setEditing(null);setForm(blank)}}>Cancel</button>}</div>
      </form>
    </Card>
    <Card className="table-card">
      <div className="card-head"><h3>Task list</h3><span className="muted">{data.tasks.length} total</span></div>
      {data.tasks.length ? <div className="table-wrap"><table><thead><tr><th>Status</th><th>Task</th><th>Subject</th><th>Date</th><th>Time</th><th>Priority</th><th></th></tr></thead><tbody>
        {data.tasks.map(t=><tr key={t.id}><td><input type="checkbox" checked={t.done} onChange={()=>toggle(t.id)}/></td><td className={t.done?"strike":""}>{t.title}</td><td>{t.subject||"—"}</td><td>{t.date}</td><td>{t.time||"—"}</td><td><span className={"badge "+t.priority.toLowerCase()}>{t.priority}</span></td><td className="actions"><button onClick={()=>edit(t)}>Edit</button><button onClick={()=>remove(t.id)}>Delete</button></td></tr>)}
      </tbody></table></div> : <Empty text="No tasks yet."/>}
    </Card>
  </div>;
}
