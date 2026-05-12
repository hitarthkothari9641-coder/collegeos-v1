"use client";

import { useState } from "react";

const allDocs = [
  {name:"Student Transcripts",count:1248,tag:"Academic"},{name:"Faculty Contracts",count:642,tag:"HR"},{name:"Lab Safety Reports",count:89,tag:"Compliance"},{name:"Financial Audits",count:24,tag:"Finance"},
  {name:"Accreditation Docs",count:18,tag:"Governance"},{name:"Research Papers",count:3420,tag:"Academic"},{name:"Event Permits",count:156,tag:"Operations"},{name:"IT Policies",count:12,tag:"IT"},
];

export default function StaffDocuments() {
  const [tagFilter, setTagFilter] = useState("All");
  const tags = ["All", ...new Set(allDocs.map(d => d.tag))];
  const filtered = tagFilter === "All" ? allDocs : allDocs.filter(d => d.tag === tagFilter);

  return (<>
    <section><span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 block mb-2">Document Vault</span>
      <h2 className="text-5xl font-bold tracking-tighter text-primary">Documents</h2></section>
    <div className="flex gap-3 flex-wrap">
      <button className="bg-primary text-on-primary px-5 py-2.5 text-xs font-bold uppercase tracking-widest flex items-center gap-2"><span className="material-symbols-outlined text-sm">upload</span>Upload</button>
      {tags.map(t => (
        <button key={t} onClick={() => setTagFilter(t)} className={`px-4 py-2.5 text-xs font-bold uppercase tracking-widest ${tagFilter === t ? "bg-stone-800 text-white" : "bg-surface-container-low text-stone-500 hover:text-black"}`}>{t}</button>
      ))}
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {filtered.map(d=>(
        <div key={d.name} className="bg-surface-container-lowest p-6 border border-stone-100 hover:border-black transition-all cursor-pointer group">
          <span className="material-symbols-outlined text-3xl text-stone-300 group-hover:text-primary transition-colors mb-4 block">folder</span>
          <h4 className="font-bold text-sm mb-1">{d.name}</h4>
          <p className="text-[11px] text-stone-400">{d.count} files</p>
          <span className="inline-block mt-3 text-[9px] font-bold uppercase tracking-widest bg-stone-100 px-2 py-1 text-stone-500">{d.tag}</span>
        </div>
      ))}
    </div>
  </>);
}
