
import { useState } from "react";
import { Card, ProgressBar, Empty } from "../components/UI";

export default function Goals({data,setData}) {
  const [title,setTitle]=useState("");
  const add=e=>{e.preventDefault();};
  const toggle=id=>{};
  const remove=id=>{};
  const done=data.goals.filter(g=>g.done).length;
  return <div>
    <div className="page-title"><div><span className="eyebrow">TARGETS</span><h2>My Goals</h2><p className="muted">Small wins add up.</p></div></div>
    <div className="two-col">
      <Card><div className="card-head"><h3>Weekly Progress</h3><strong>{done}/{data.goals.length}</strong></div><ProgressBar value={done} max={data.goals.length||1}/><p className="muted">{data.goals.length?Math.round(done/data.goals.length*100):0}% completed</p></Card>
      <Card><form className="inline-form" onSubmit={add}><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Add a weekly goal..."/><button className="primary-btn">Add</button></form></Card>
    </div>
    <Card><div className="card-head"><h3>Weekly Goals</h3></div>{data.goals.length?data.goals.map(g=><div className="goal-row" key={g.id}><label><input type="checkbox" checked={g.done} onChange={()=>toggle(g.id)}/><span className={g.done?"strike":""}>{g.title}</span></label><button onClick={()=>remove(g.id)}>Delete</button></div>):<Empty text="No goals yet."/>}</Card>
  </div>;
}
