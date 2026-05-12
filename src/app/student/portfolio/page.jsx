"use client";

import { useState } from "react";

export default function StudentPortfolio() {
  const [copied, setCopied] = useState(false);
  const [certs, setCerts] = useState(["AWS Cloud Practitioner","Google Data Analytics","Dean's List 2023","Hackathon Winner - TechFest"]);

  const copyLink = () => { navigator.clipboard.writeText("collegeos.com/portfolio/a-steele"); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const removeCert = (c) => setCerts(certs.filter(x => x !== c));

  return (<>
    <div className="mb-8"><span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 block mb-2">Career Readiness</span>
      <h2 className="text-5xl font-bold tracking-tighter text-primary">Portfolio</h2>
      <p className="text-on-surface-variant mt-2 max-w-md">Build your placement-ready profile. Upload certificates, showcase projects, and share your public link.</p></div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-surface-container-lowest p-8 border border-stone-100">
          <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Certificates & Achievements</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certs.map(c=>(
              <div key={c} className="flex items-center justify-between gap-3 p-4 bg-surface-container-low hover:bg-stone-200 transition-all group">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">verified</span>
                  <span className="text-sm font-medium">{c}</span>
                </div>
                <button onClick={() => removeCert(c)} className="opacity-0 group-hover:opacity-100 transition-opacity text-stone-400 hover:text-error">
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              </div>
            ))}
          </div>
          <button className="mt-4 text-[10px] font-bold uppercase tracking-widest text-stone-400 hover:text-black flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">upload</span>Upload Certificate
          </button>
        </div>
        <div className="bg-surface-container-lowest p-8 border border-stone-100">
          <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Projects</h3>
          {[{name:"AI-Powered Student Risk Predictor",tech:"Python, TensorFlow, React",status:"Completed"},
            {name:"Campus Navigation App",tech:"React Native, Firebase",status:"In Progress"}].map(p=>(
            <div key={p.name} className="p-4 bg-surface-container-low mb-3 hover:bg-stone-200 transition-all">
              <p className="text-sm font-bold">{p.name}</p>
              <p className="text-[11px] text-stone-400 mt-1">{p.tech}</p>
              <span className={`inline-block mt-2 text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 ${p.status==="Completed"?"bg-primary text-on-primary":"bg-stone-200"}`}>{p.status}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-6">
        <div className="bg-primary text-on-primary p-8">
          <h3 className="text-[11px] font-bold uppercase tracking-widest text-stone-400 mb-4">Public Profile</h3>
          <p className="text-xs text-on-primary/70 mb-4">Share your portfolio with recruiters</p>
          <div className="bg-white/10 p-3 text-xs font-mono text-white/80 mb-4">collegeos.com/portfolio/a-steele</div>
          <button onClick={copyLink} className={`w-full py-3 font-bold text-[10px] uppercase tracking-widest transition-all ${copied ? "bg-emerald-500 text-white" : "bg-white text-black"}`}>
            {copied ? "Copied ✓" : "Copy Link"}
          </button>
        </div>
        <div className="bg-surface-container-low p-8">
          <h3 className="text-[11px] font-bold uppercase tracking-widest text-primary mb-4">Profile Strength</h3>
          <div className="text-center mb-4"><span className="text-4xl font-black">{Math.round((certs.length / 6) * 100)}%</span></div>
          <div className="h-2 bg-surface-container-highest mb-4"><div className="h-full bg-primary transition-all" style={{width:`${(certs.length / 6) * 100}%`}}/></div>
          <div className="space-y-2 text-xs text-stone-500">
            <p>✓ Basic info complete</p><p>✓ {certs.length} certificates uploaded</p><p className="text-stone-300">○ Add 2 more projects</p><p className="text-stone-300">○ Add work experience</p>
          </div>
        </div>
      </div>
    </div>
  </>);
}
