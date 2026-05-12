"use client";

import { useState } from "react";

export default function AdminInstitutions() {
  const [showForm, setShowForm] = useState(false);
  const [instName, setInstName] = useState("");
  const [subdomain, setSubdomain] = useState("");
  const [template, setTemplate] = useState("Standard University");
  const [institutions, setInstitutions] = useState([
    { name: "Evergreen Institute of Technology", location: "Washington, USA", status: "Active", users: "12,402", plan: "Enterprise" },
    { name: "Summit Medical Academy", location: "Zurich, Switzerland", status: "Active", users: "4,120", plan: "Professional" },
    { name: "Novus Design University", location: "Milan, Italy", status: "Maintenance", users: "2,890", plan: "Enterprise" },
    { name: "Meridian Law School", location: "London, UK", status: "Active", users: "1,840", plan: "Starter" },
    { name: "Pacific Arts College", location: "Sydney, Australia", status: "Suspended", users: "960", plan: "Professional" },
  ]);

  const handleCreate = () => {
    if (!instName || !subdomain) return;
    setInstitutions([{ name: instName, location: "New", status: "Active", users: "0", plan: "Starter" }, ...institutions]);
    setInstName(""); setSubdomain(""); setShowForm(false);
  };

  return (<>
    <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div>
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 block mb-2">Platform Management</span>
        <h2 className="text-[3.5rem] font-black tracking-tighter leading-none text-primary">Institutions</h2>
        <p className="text-on-surface-variant font-medium mt-2 max-w-md">Create, manage, and monitor all tenant institutions on the College OS network.</p>
      </div>
      <button onClick={() => setShowForm(!showForm)} className="bg-primary text-on-primary font-bold px-6 py-3 flex items-center gap-2 text-sm hover:opacity-90 active:scale-95">
        <span className="material-symbols-outlined text-lg">add</span>CREATE INSTITUTION
      </button>
    </section>

    {showForm && (
      <section className="bg-surface-container-lowest p-8 space-y-6 animate-fade-in-up">
        <h3 className="text-lg font-bold tracking-tight">New Institution Setup</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div><label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">Institution Name</label>
            <input value={instName} onChange={e => setInstName(e.target.value)} className="w-full px-4 py-3 bg-surface-container-low border-b-2 border-transparent typewriter-input font-medium text-sm" placeholder="e.g. Oxford Academy" /></div>
          <div><label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">Subdomain</label>
            <input value={subdomain} onChange={e => setSubdomain(e.target.value)} className="w-full px-4 py-3 bg-surface-container-low border-b-2 border-transparent typewriter-input font-medium text-sm" placeholder="e.g. oxford" /></div>
          <div><label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">Template</label>
            <select value={template} onChange={e => setTemplate(e.target.value)} className="w-full px-4 py-3 bg-surface-container-low border-b-2 border-transparent font-medium text-sm focus:ring-0 focus:border-black">
              <option>Standard University</option><option>Medical Institution</option><option>Arts College</option><option>Training Center</option>
            </select></div>
        </div>
        <div className="flex gap-3">
          <button onClick={handleCreate} className="bg-primary text-on-primary font-bold px-6 py-3 text-xs uppercase tracking-widest">Create</button>
          <button onClick={() => setShowForm(false)} className="border border-stone-200 text-stone-600 font-bold px-6 py-3 text-xs uppercase tracking-widest hover:bg-stone-50">Cancel</button>
        </div>
      </section>
    )}

    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {institutions.map((inst) => (
        <div key={inst.name} className="bg-surface-container-lowest p-6 border border-stone-100 hover:border-stone-300 transition-all group">
          <div className="flex justify-between items-start mb-6">
            <div className="w-12 h-12 bg-stone-100 flex items-center justify-center"><span className="material-symbols-outlined text-stone-600">domain</span></div>
            <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-1 ${inst.status === "Active" ? "bg-stone-100 text-stone-700" : inst.status === "Maintenance" ? "bg-amber-50 text-amber-700" : "bg-red-50 text-red-700"}`}>{inst.status}</span>
          </div>
          <h4 className="font-bold text-base mb-1">{inst.name}</h4>
          <p className="text-[11px] text-stone-400 uppercase tracking-tight mb-4">{inst.location}</p>
          <div className="flex justify-between items-center pt-4 border-t border-stone-100">
            <div className="flex gap-6">
              <div><p className="text-[10px] text-stone-400 uppercase tracking-widest">Users</p><p className="text-sm font-bold">{inst.users}</p></div>
              <div><p className="text-[10px] text-stone-400 uppercase tracking-widest">Plan</p><p className="text-sm font-bold">{inst.plan}</p></div>
            </div>
            <button className="text-[10px] font-bold uppercase tracking-widest bg-stone-100 px-3 py-2 hover:bg-black hover:text-white transition-all">Manage</button>
          </div>
        </div>
      ))}
    </section>
  </>);
}
