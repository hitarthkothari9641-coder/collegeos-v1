export default function TeacherDashboard() {
  return (<>
    {/* Hero */}
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 space-y-2">
        <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-stone-400">Welcome back, Prof. Miller</span>
        <h3 className="text-4xl md:text-5xl font-bold tracking-tighter text-black leading-none">Monday, September 12</h3>
        <p className="text-stone-500 text-sm max-w-md mt-4 leading-relaxed">Your first class starts in 45 minutes. 3 student submissions are pending your review.</p>
      </div>
      <div className="bg-surface-container-low p-6 rounded-lg flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <span className="text-[10px] font-bold uppercase tracking-widest text-stone-500">Quick Attendance</span>
          <span className="material-symbols-outlined text-stone-400 text-sm">bolt</span>
        </div>
        <div className="mt-4">
          <p className="text-xs text-stone-600 mb-2">Next: <span className="text-black font-bold">HIST-202 Section B</span></p>
          <button className="w-full bg-primary text-on-primary py-3 font-bold uppercase text-[10px] tracking-widest hover:bg-primary-container transition-all">Open Session</button>
        </div>
      </div>
    </section>

    {/* Main Grid */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Schedule */}
      <section className="lg:col-span-4 space-y-6">
        <div className="flex items-center justify-between">
          <h4 className="text-lg font-bold tracking-tight">Daily Schedule</h4>
          <button className="text-xs font-bold text-stone-400 hover:text-black uppercase tracking-widest">View Week</button>
        </div>
        <div className="relative space-y-4 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[1px] before:bg-stone-200">
          {[
            {time:"09:00 — 10:30 AM",title:"Introduction to Literary Theory",loc:"Lecture Hall 4A • 28 Students",active:true},
            {time:"11:00 — 12:00 PM",title:"Office Hours: Seminar 102",loc:"4 Booked Sessions",active:false},
            {time:"01:30 — 03:00 PM",title:"Advanced Creative Writing",loc:"Workshop Studio 2 • 12 Students",active:false},
          ].map((t,i)=>(
            <div key={i} className="relative pl-10">
              <div className={`absolute left-1.5 top-2 h-3 w-3 rounded-full ${t.active?"bg-black":"bg-stone-300"} border-4 border-white shadow-sm`}/>
              <div className="bg-surface-container-lowest p-4 rounded-lg border border-transparent hover:border-stone-200 transition-all cursor-pointer">
                <span className="text-[10px] font-bold text-stone-400">{t.time}</span>
                <p className="text-sm font-bold text-black mt-1">{t.title}</p>
                <p className="text-xs text-stone-500">{t.loc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Right Column */}
      <section className="lg:col-span-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Materials */}
          <div className="bg-surface-container-lowest p-6 rounded-lg border border-stone-100 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-stone-400">folder_open</span>
                <h5 className="text-xs font-bold uppercase tracking-widest">Course Materials</h5>
              </div>
              <ul className="space-y-3">
                {[{n:"Syllabus_Fall_2024.pdf",s:"2.4MB",icon:"description"},{n:"Week_1_Overview.pptx",s:"12.1MB",icon:"drive_presentation"}].map(f=>(
                  <li key={f.n} className="flex items-center justify-between p-2 hover:bg-stone-50 rounded transition-all">
                    <div className="flex items-center gap-3"><span className="material-symbols-outlined text-stone-400 text-lg">{f.icon}</span><span className="text-xs font-medium">{f.n}</span></div>
                    <span className="text-[10px] text-stone-400">{f.s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button className="mt-6 text-[10px] font-bold uppercase tracking-widest text-stone-400 flex items-center gap-2 hover:text-black">
              <span className="material-symbols-outlined text-sm">add</span>Upload New
            </button>
          </div>

          {/* Pending Reviews */}
          <div className="bg-primary text-on-primary p-6 rounded-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-stone-300">pending_actions</span>
                <h5 className="text-xs font-bold uppercase tracking-widest text-stone-300">Pending Reviews</h5>
              </div>
              <div className="space-y-4">
                <div><p className="text-lg font-bold">14 Submissions</p><p className="text-[10px] uppercase tracking-widest text-stone-400">Essay #1: Critical Analysis</p></div>
                <div className="h-1 bg-stone-800 rounded-full overflow-hidden"><div className="h-full bg-stone-300 w-[65%]"/></div>
                <p className="text-[10px] text-stone-400">Deadline: 2 days left</p>
              </div>
            </div>
            <button className="mt-6 text-[10px] font-bold uppercase tracking-widest text-stone-100 flex items-center gap-2 hover:translate-x-1 transition-all">
              Go to Grading <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Engagement Chart */}
        <div className="bg-surface-container-low p-6 rounded-lg">
          <div className="flex items-center justify-between mb-8">
            <div><h5 className="text-xs font-bold uppercase tracking-widest">Student Engagement</h5>
              <p className="text-2xl font-bold tracking-tight">Average 92% Attendance</p></div>
            <div className="flex gap-2">
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-black"/><span className="text-[9px] uppercase tracking-tighter text-stone-500">Present</span></div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-stone-300"/><span className="text-[9px] uppercase tracking-tighter text-stone-500">Excused</span></div>
            </div>
          </div>
          <div className="h-40 flex items-end justify-between gap-1">
            {[{d:"MON",h:60,f:90},{d:"TUE",h:65,f:85},{d:"WED",h:70,f:95},{d:"THU",h:55,f:75},{d:"FRI",h:80,f:92}].map(b=>(
              <div key={b.d} className="flex-1 bg-black/10 rounded-t-sm relative group" style={{height:`${b.h}%`}}>
                <div className="absolute inset-x-0 bottom-0 bg-black rounded-t-sm transition-all group-hover:h-[95%]" style={{height:`${b.f}%`}}/>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] font-bold text-stone-400">{b.d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  </>);
}
