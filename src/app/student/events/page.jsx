"use client";

import { useState } from "react";

const allEvents = [
  {title:"Annual Tech Fest 2024",date:"Oct 15-17",location:"Main Campus",type:"Technology",registered:342,capacity:500,featured:true},
  {title:"Classical Music Evening",date:"Oct 20",location:"Grand Auditorium",type:"Cultural",registered:180,capacity:300,featured:false},
  {title:"Startup Pitch Competition",date:"Oct 25",location:"Innovation Hub",type:"Entrepreneurship",registered:89,capacity:100,featured:false},
  {title:"International Food Festival",date:"Nov 02",location:"Student Center",type:"Social",registered:520,capacity:800,featured:false},
  {title:"Research Symposium",date:"Nov 10-11",location:"Science Block",type:"Academic",registered:156,capacity:200,featured:false},
  {title:"Alumni Networking Night",date:"Nov 18",location:"Faculty Lounge",type:"Career",registered:78,capacity:150,featured:false},
];

export default function StudentEvents() {
  const [filter, setFilter] = useState("All");
  const [registeredEvents, setRegisteredEvents] = useState({});
  const types = ["All", ...new Set(allEvents.map(e => e.type))];

  const filtered = filter === "All" ? allEvents : allEvents.filter(e => e.type === filter);

  const toggleRegister = (title) => {
    setRegisteredEvents(prev => ({...prev, [title]: !prev[title]}));
  };

  return (<>
    <div className="mb-8"><span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 block mb-2">Campus Life</span>
      <h2 className="text-5xl font-bold tracking-tighter text-primary">Events</h2></div>

    <div className="flex gap-2 mb-6 flex-wrap">
      {types.map(t => (
        <button key={t} onClick={() => setFilter(t)} className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all ${filter === t ? "bg-primary text-on-primary" : "bg-surface-container-low text-stone-500 hover:text-black"}`}>{t}</button>
      ))}
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filtered.map(e => {
        const isRegistered = registeredEvents[e.title];
        const currentCount = isRegistered ? e.registered + 1 : e.registered;
        const isFull = currentCount >= e.capacity;
        return (
          <div key={e.title} className={`${e.featured ? "md:col-span-2 lg:col-span-2" : ""} bg-surface-container-lowest border border-stone-100 overflow-hidden hover:border-black transition-all group`}>
            <div className={`${e.featured ? "h-48" : "h-32"} bg-stone-900 relative flex items-center justify-center`}>
              <span className="material-symbols-outlined text-6xl text-stone-700">celebration</span>
              <div className="absolute top-4 left-4 bg-white px-2 py-1 text-[9px] font-black uppercase tracking-widest">{e.type}</div>
              <div className="absolute bottom-4 right-4 bg-black/80 text-white px-3 py-1 text-[10px] font-bold">{e.date}</div>
            </div>
            <div className="p-6">
              <h3 className={`${e.featured ? "text-2xl" : "text-lg"} font-bold tracking-tight mb-2 group-hover:underline`}>{e.title}</h3>
              <p className="text-xs text-stone-500 mb-4 flex items-center gap-1"><span className="material-symbols-outlined text-sm">location_on</span>{e.location}</p>
              <div className="flex justify-between items-center pt-4 border-t border-stone-100">
                <div>
                  <div className="w-24 h-1 bg-surface-container-highest mb-1"><div className="h-full bg-primary transition-all" style={{width:`${(currentCount/e.capacity)*100}%`}}/></div>
                  <p className="text-[10px] text-stone-400">{currentCount}/{e.capacity} registered</p>
                </div>
                <button onClick={() => !isFull && toggleRegister(e.title)} className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all ${isRegistered ? "bg-stone-200 text-stone-700" : isFull ? "bg-stone-100 text-stone-400 cursor-not-allowed" : "bg-primary text-on-primary"}`}>
                  {isRegistered ? "Registered ✓" : isFull ? "Full" : "Register"}
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </>);
}
