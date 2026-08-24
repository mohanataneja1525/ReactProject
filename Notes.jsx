
import { useMemo, useState } from "react";
import { Card, Empty, Modal } from "../components/UI";

export default function Notes({data,setData}) {
  const [subject,setSubject]=useState("");
  const [search,setSearch]=useState("");
  const [open,setOpen]=useState(null);
  const [draft,setDraft]=useState({title:"",content:""});
  const subjects=[...new Set(data.notes.map(n=>n.subject))];
  const current=open?.subject;
  const notes=useMemo(()=>data.notes.filter(n=>(!current||n.subject===current)&&(`${n.title} ${n.content}`).toLowerCase().includes(search.toLowerCase())),[data.notes,current,search]);
  const addSubject=e=>{e.preventDefault();if(subject.trim()&&!subjects.includes(subject.trim()))setData(d=>({...d,notes:[...d.notes,{id:crypto.randomUUID(),subject:subject.trim(),title:"",content:""}]}));setSubject("")};
  const save=e=>{e.preventDefault();if(!draft.title.trim()||!current)return;setData(d=>({...d,notes:[...d.notes,{id:crypto.randomUUID(),subject:current,...draft}]}));setDraft({title:"",content:""});setOpen(null)};
  const del=id=>setData(d=>({...d,notes:d.notes.filter(n=>n.id!==id)}));
  return <div><div className="page-title"><div><span className="eyebrow">KNOWLEDGE</span><h2>My Notes</h2><p className="muted">Keep notes separated by subject.</p></div></div>
    <div className="notes-layout"><aside className="folder-panel"><form onSubmit={addSubject} className="inline-form"><input value={subject} onChange={e=>setSubject(e.target.value)} placeholder="New subject"/><button>+</button></form><button className={!current?"folder active-folder":"folder"} onClick={()=>setOpen(null)}>📚 All Notes</button>{subjects.map(s=><button key={s} className={current===s?"folder active-folder":"folder"} onClick={()=>setOpen({subject:s})}>📁 {s}</button>)}</aside>
      <Card><div className="card-head"><div><h3>{current||"All Notes"}</h3><span className="muted">{notes.length} notes</span></div><div className="inline-form"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search notes"/>{current&&<button className="primary-btn" onClick={()=>{setDraft({title:"",content:""});setOpen({subject:current,new:true})}}>+ Note</button>}</div></div>
      {notes.filter(n=>n.title).length?notes.filter(n=>n.title).map(n=><article className="note-row" key={n.id}><div onClick={()=>setOpen(n)}><strong>{n.title}</strong><p>{n.content.slice(0,140)}</p><small>{n.subject}</small></div><button onClick={()=>del(n.id)}>Delete</button></article>):<Empty text={current?"No notes in this subject.":"Create a subject folder to begin."}/>}</Card>
    </div>
    {open?.new&&<Modal title={`New note · ${current}`} onClose={()=>setOpen(null)}><form onSubmit={save} className="modal-form"><label>Title<input value={draft.title} onChange={e=>setDraft({...draft,title:e.target.value})}/></label><label>Content<textarea rows="10" value={draft.content} onChange={e=>setDraft({...draft,content:e.target.value})}/></label><button className="primary-btn">Save note</button></form></Modal>}
    {open?.id&&<Modal title={open.title} onClose={()=>setOpen(null)}><div className="note-content"><small>{open.subject}</small><p>{open.content||"This note is empty."}</p></div></Modal>}
  </div>;
}

