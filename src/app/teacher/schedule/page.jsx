export default function TeacherSchedule() {
  return (<><div className="mb-8"><h2 className="text-5xl font-bold tracking-tighter text-primary">Weekly Schedule</h2></div>
    <div className="bg-surface-container-lowest border border-stone-100 overflow-hidden">
      <div className="grid grid-cols-6 text-center">
        <div className="p-4 bg-surface-container-low text-[10px] font-bold uppercase tracking-widest text-stone-500">Time</div>
        {["Mon","Tue","Wed","Thu","Fri"].map(d=>(<div key={d} className="p-4 bg-surface-container-low text-[10px] font-bold uppercase tracking-widest text-stone-500">{d}</div>))}
      </div>
      {["09:00","10:00","11:00","12:00","13:00","14:00","15:00"].map(t=>(
        <div key={t} className="grid grid-cols-6 border-t border-stone-50">
          <div className="p-4 text-xs text-stone-400 font-medium">{t}</div>
          {[0,1,2,3,4].map(d=>{
            const hasClass=(t==="09:00"&&(d===0||d===2))||(t==="11:00"&&d===1)||(t==="13:00"&&(d===0||d===4))||(t==="14:00"&&d===3);
            return <div key={d} className={`p-3 border-l border-stone-50 ${hasClass?"bg-primary/5":""}`}>
              {hasClass&&<div className="bg-primary text-on-primary p-2 text-[9px]"><p className="font-bold">ENGL-101</p><p className="opacity-70">Room 4A</p></div>}
            </div>;
          })}
        </div>
      ))}
    </div>
  </>);
}
