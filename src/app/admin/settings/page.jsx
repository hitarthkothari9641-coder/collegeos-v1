"use client";

import { useState } from "react";

export default function AdminSettings() {
  const [features, setFeatures] = useState({
    "Clubs Module": true, "Events System": true, "Fee Management": true,
    "Chat System": false, "Workflow Engine": true, "Portfolio Builder": false, "AI Recommendations": false,
  });
  const [toast, setToast] = useState("");
  const toggleFeature = (name) => setFeatures(prev => ({...prev, [name]: !prev[name]}));
  const save = () => { setToast("Settings saved successfully!"); setTimeout(() => setToast(""), 3000); };

  return (<>
    {toast && <div className="fixed top-6 right-6 z-50 px-6 py-3 bg-primary text-on-primary text-xs font-bold uppercase tracking-widest shadow-xl animate-fade-in-up">{toast}</div>}
    <section><span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 block mb-2">Configuration</span>
      <h2 className="text-[3.5rem] font-black tracking-tighter leading-none text-primary">System Settings</h2></section>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="bg-surface-container-lowest p-8 space-y-6 border border-stone-100">
        <div className="flex items-center gap-2 mb-2"><span className="material-symbols-outlined text-primary">palette</span><h3 className="text-sm font-bold uppercase tracking-widest">Branding</h3></div>
        <div><label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">Logo Upload</label>
          <div className="w-full h-32 bg-surface-container-low border-2 border-dashed border-stone-200 flex items-center justify-center cursor-pointer hover:border-black transition-colors">
            <div className="text-center"><span className="material-symbols-outlined text-stone-300 text-3xl">cloud_upload</span><p className="text-xs text-stone-400 mt-1">Drop logo here</p></div>
          </div></div>
        <div><label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">Theme Colors</label>
          <div className="flex gap-3">{["#000000","#1a1c1c","#3b3b3b","#5e5e5e","#777777"].map(c => (<div key={c} className="w-10 h-10 rounded-sm cursor-pointer border-2 border-transparent hover:border-black transition-all" style={{backgroundColor: c}} />))}</div></div>
        <div><label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">Font</label>
          <select className="w-full px-3 py-2 bg-surface-container-low border-none text-sm focus:ring-0"><option>Inter</option><option>Roboto</option><option>Outfit</option></select></div>
      </div>
      <div className="bg-surface-container-lowest p-8 space-y-6 border border-stone-100">
        <div className="flex items-center gap-2 mb-2"><span className="material-symbols-outlined text-primary">translate</span><h3 className="text-sm font-bold uppercase tracking-widest">Terminology</h3></div>
        {[{from:"Student",to:"Learner"},{from:"Teacher",to:"Instructor"},{from:"Classes",to:"Courses"},{from:"Clubs",to:"Societies"}].map(term => (
          <div key={term.from} className="flex items-center gap-3">
            <input className="flex-1 px-3 py-2 bg-surface-container-low text-sm font-medium focus:ring-0 border-none" defaultValue={term.from} />
            <span className="material-symbols-outlined text-stone-300 text-sm">arrow_forward</span>
            <input className="flex-1 px-3 py-2 bg-surface-container-low text-sm font-medium focus:ring-0 border-none" defaultValue={term.to} />
          </div>
        ))}
      </div>
      <div className="bg-surface-container-lowest p-8 space-y-6 border border-stone-100">
        <div className="flex items-center gap-2 mb-2"><span className="material-symbols-outlined text-primary">toggle_on</span><h3 className="text-sm font-bold uppercase tracking-widest">Feature Toggles</h3></div>
        {Object.entries(features).map(([name, enabled]) => (
          <div key={name} className="flex items-center justify-between py-2">
            <span className="text-sm font-medium">{name}</span>
            <div onClick={() => toggleFeature(name)} className={`w-10 h-5 rounded-full cursor-pointer transition-colors relative ${enabled ? 'bg-primary' : 'bg-stone-200'}`}>
              <div className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-all shadow-sm ${enabled ? 'right-0.5' : 'left-0.5'}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
    <div className="flex justify-end gap-3">
      <button className="border border-stone-200 text-stone-600 font-bold px-6 py-3 text-xs uppercase tracking-widest hover:bg-stone-50">Reset</button>
      <button onClick={save} className="bg-primary text-on-primary font-bold px-8 py-3 text-xs uppercase tracking-widest hover:opacity-90">Save Changes</button>
    </div>
  </>);
}
