"use client";

import { useState } from "react";

export default function StaffProfile() {
  const [toast, setToast] = useState("");
  const save = () => { setToast("Profile saved!"); setTimeout(() => setToast(""), 2000); };

  return (<>
    {toast && <div className="fixed top-6 right-6 z-50 px-6 py-3 bg-primary text-on-primary text-xs font-bold uppercase tracking-widest shadow-xl animate-fade-in-up">{toast}</div>}
    <section><span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 block mb-2">Institutional Identity</span>
      <h2 className="text-5xl font-bold tracking-tighter text-primary">Institution Profile</h2></section>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="bg-surface-container-lowest p-8 border border-stone-100 space-y-6">
        <h3 className="text-sm font-bold uppercase tracking-widest">Basic Information</h3>
        {[{l:"Name",v:"Evergreen Institute of Technology"},{l:"Accreditation",v:"NAAC A++ | ABET Accredited"},{l:"Established",v:"1994"},{l:"Type",v:"Private University"},{l:"Campus Area",v:"120 Acres"}].map(f=>(
          <div key={f.l}><label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-1">{f.l}</label>
            <input className="w-full px-4 py-3 bg-surface-container-low border-b-2 border-transparent typewriter-input font-medium text-sm" defaultValue={f.v}/></div>
        ))}
        <button onClick={save} className="bg-primary text-on-primary px-6 py-3 text-xs font-bold uppercase tracking-widest">Save Changes</button>
      </div>
      <div className="space-y-8">
        <div className="bg-surface-container-lowest p-8 border border-stone-100 space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-widest">Infrastructure</h3>
          <div className="grid grid-cols-2 gap-4">
            {[{l:"Libraries",v:"4"},{l:"Labs",v:"32"},{l:"Hostels",v:"8"},{l:"Auditoriums",v:"3"}].map(f=>(
              <div key={f.l} className="bg-surface-container-low p-4"><p className="text-[10px] text-stone-400 uppercase tracking-widest font-bold">{f.l}</p><p className="text-2xl font-black tracking-tighter">{f.v}</p></div>
            ))}
          </div>
        </div>
        <div className="bg-surface-container-lowest p-8 border border-stone-100 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-widest">Documents</h3>
          {["Accreditation Certificate.pdf","Compliance Report 2024.pdf","Infrastructure Audit.pdf"].map(d=>(
            <div key={d} className="flex items-center justify-between p-3 bg-surface-container-low hover:bg-stone-200 transition-all cursor-pointer">
              <div className="flex items-center gap-3"><span className="material-symbols-outlined text-stone-400">description</span><span className="text-xs font-medium">{d}</span></div>
              <span className="material-symbols-outlined text-stone-300 text-sm">download</span>
            </div>
          ))}
          <button className="text-[10px] font-bold uppercase tracking-widest text-stone-400 hover:text-black flex items-center gap-1 mt-2"><span className="material-symbols-outlined text-sm">upload</span>Upload Document</button>
        </div>
      </div>
    </div>
  </>);
}
