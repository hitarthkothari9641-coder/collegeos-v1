"use client";

import { useState } from "react";

export default function StudentClubs() {
  const [joined, setJoined] = useState({});
  const toggle = (name) => setJoined(prev => ({...prev, [name]: !prev[name]}));

  return (<>
    <div className="mb-12"><span className="text-[11px] font-bold tracking-[0.05em] uppercase text-stone-500 mb-2 block">Cultural Pulse</span>
      <h1 className="text-[3.5rem] font-black tracking-[-0.02em] leading-none text-primary">Clubs & Communities</h1>
      <p className="mt-6 text-stone-500 max-w-xl leading-relaxed text-lg">Curated collectives for the modern student. Explore the neural network of campus life.</p></div>
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 mb-20">
      <div className="lg:col-span-8 bg-surface-container-lowest p-8 flex flex-col justify-between group relative overflow-hidden min-h-[280px]">
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-12">
            <span className="material-symbols-outlined text-4xl text-primary" style={{fontVariationSettings:"'FILL' 1"}}>neurology</span>
            <span className="text-[10px] px-3 py-1 bg-primary text-on-primary font-bold uppercase tracking-widest">Active</span>
          </div>
          <h3 className="text-3xl font-black tracking-tighter mb-4">The Neural Network</h3>
          <p className="text-stone-600 max-w-md leading-relaxed">Advanced cognitive science and AI research group. Exploring the boundaries of human-machine interaction.</p>
        </div>
        <div className="relative z-10 mt-12 flex items-center justify-between">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full bg-stone-200 border-2 border-white flex items-center justify-center text-[10px] font-bold">{joined["Neural"] ? "+43" : "+42"}</div>
          </div>
          <button onClick={() => toggle("Neural")} className={`px-8 py-3 font-bold text-sm tracking-tight active:scale-95 transition-all ${joined["Neural"] ? "bg-stone-200 text-stone-700" : "bg-primary text-on-primary"}`}>
            {joined["Neural"] ? "Joined ✓" : "Join Club"}
          </button>
        </div>
      </div>
      <div className="lg:col-span-4 bg-surface-container-low p-8 flex flex-col">
        <div className="mb-8 h-48 bg-stone-200 flex items-center justify-center"><span className="material-symbols-outlined text-4xl text-stone-400">precision_manufacturing</span></div>
        <h3 className="text-xl font-bold tracking-tight mb-2">Vanguard Robotics</h3>
        <p className="text-sm text-stone-500 mb-8 flex-1">Precision engineering and autonomous systems development.</p>
        <button onClick={() => toggle("Vanguard")} className="w-full border-b-2 border-primary py-4 text-left font-bold flex justify-between items-center group">
          <span>{joined["Vanguard"] ? "Joined ✓" : "Join Vanguard"}</span>
          <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </button>
      </div>
      <div className="lg:col-span-5 bg-surface-container-low p-8 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-6"><div className="w-2 h-2 bg-error rounded-full"></div><span className="text-[11px] text-error font-bold uppercase tracking-widest">Live Session</span></div>
          <h3 className="text-2xl font-bold tracking-tight mb-4">Signal Media</h3>
          <p className="text-stone-500 leading-relaxed">The pulse of campus journalism and digital broadcasting.</p>
        </div>
        <div className="mt-8">
          <div className="flex items-center gap-4 p-4 bg-white/50 shadow-sm mb-6">
            <span className="material-symbols-outlined">radio</span>
            <div className="text-xs"><p className="font-bold">Next Broadcast</p><p className="text-stone-500">Ethics in AI - 4:00 PM</p></div>
          </div>
          <button onClick={() => toggle("Signal")} className={`px-6 py-3 font-bold text-sm tracking-tight w-full transition-all ${joined["Signal"] ? "bg-stone-200 text-stone-700" : "bg-primary text-on-primary"}`}>
            {joined["Signal"] ? "Joined ✓" : "Join"}
          </button>
        </div>
      </div>
      <div className="lg:col-span-7 bg-white p-8 flex flex-col md:flex-row gap-8 items-center">
        <div className="w-full md:w-1/2 aspect-square bg-stone-100 relative flex items-center justify-center">
          <span className="material-symbols-outlined text-6xl text-stone-300">palette</span>
          <div className="absolute top-4 left-4 bg-white px-2 py-1 text-[10px] font-black uppercase tracking-widest">Curated</div>
        </div>
        <div className="w-full md:w-1/2">
          <h3 className="text-2xl font-bold tracking-tight mb-3">Aesthetic Collect</h3>
          <p className="text-sm text-stone-500 mb-6 leading-loose">Visual arts, fashion, and architectural discourse. A space for the visually obsessed.</p>
          <button onClick={() => toggle("Aesthetic")} className={`w-full py-3 font-bold text-xs uppercase tracking-widest transition-colors ${joined["Aesthetic"] ? "bg-stone-200 text-stone-700" : "bg-black text-white hover:bg-stone-800"}`}>
            {joined["Aesthetic"] ? "Joined ✓" : "Join Collective"}
          </button>
        </div>
      </div>
    </section>
  </>);
}
