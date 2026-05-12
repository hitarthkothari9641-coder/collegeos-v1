"use client";

import { useState } from "react";

const allWorkflows = [
  {title:"Student Leave - A. Kumar",type:"Leave Request",from:"Student Portal",time:"14 min ago",priority:"High"},
  {title:"Lab Equipment - Physics Dept",type:"Procurement",from:"HOD Physics",time:"2 hours ago",priority:"Medium"},
  {title:"Event: Annual Tech Fest",type:"Event Approval",from:"Student Council",time:"1 day ago",priority:"Normal"},
  {title:"Faculty Travel - Prof. Smith",type:"Travel Request",from:"Dept. of Economics",time:"2 days ago",priority:"Low"},
];

export default function StaffWorkflows() {
  const [tab, setTab] = useState("Pending (8)");
  const [approved, setApproved] = useState({});

  return (<>
    <section><span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 block mb-2">Approval Queue</span>
      <h2 className="text-5xl font-bold tracking-tighter text-primary">Workflows</h2></section>
    <div className="flex gap-3">{["All (12)","Pending (8)","Approved (3)","Rejected (1)"].map((t)=>(
      <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest ${tab===t?"bg-primary text-on-primary":"bg-surface-container-low text-stone-500 hover:text-black"}`}>{t}</button>
    ))}</div>
    <div className="space-y-3">
      {allWorkflows.map(w=>(
        <div key={w.title} className="bg-surface-container-lowest p-6 flex items-center justify-between border border-stone-100 hover:border-stone-300 transition-all">
          <div className="flex items-center gap-4">
            <div className={`w-1 h-12 ${w.priority==="High"?"bg-error":w.priority==="Medium"?"bg-amber-500":"bg-stone-300"}`}/>
            <div><p className="font-bold text-sm">{w.title}</p>
              <div className="flex gap-4 mt-1"><span className="text-[10px] text-stone-400 uppercase tracking-widest">{w.type}</span><span className="text-[10px] text-stone-400">From: {w.from}</span><span className="text-[10px] text-stone-400">{w.time}</span></div>
            </div>
          </div>
          <div className="flex gap-2">
            {approved[w.title] ? (
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 px-3 py-2">✓ Approved</span>
            ) : (<>
              <button className="text-[10px] font-bold uppercase tracking-widest text-stone-400 hover:text-black px-3 py-2">View</button>
              <button className="text-[10px] font-bold uppercase tracking-widest bg-stone-100 hover:bg-stone-200 px-3 py-2">Forward</button>
              <button onClick={() => setApproved(p => ({...p, [w.title]: true}))} className="text-[10px] font-bold uppercase tracking-widest bg-primary text-on-primary px-3 py-2">Approve</button>
            </>)}
          </div>
        </div>
      ))}
    </div>
  </>);
}
