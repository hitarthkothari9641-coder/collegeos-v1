export default function AdminWorkflows() {
  return (
    <>
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 block mb-2">Automation Engine</span>
          <h2 className="text-[3.5rem] font-black tracking-tighter leading-none text-primary">Workflows</h2>
          <p className="text-on-surface-variant font-medium mt-2 max-w-md">Visual drag-and-drop workflow engine for approval chains and automated institutional processes.</p>
        </div>
        <button className="bg-primary text-on-primary font-bold px-6 py-3 flex items-center gap-2 text-sm hover:opacity-90 transition-opacity active:scale-95">
          <span className="material-symbols-outlined text-lg">add</span>
          NEW WORKFLOW
        </button>
      </section>

      {/* Workflow Templates */}
      <section className="space-y-6">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400">Saved Templates</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: "Academic Leave Policy", steps: 4, status: "Published", icon: "event_busy" },
            { name: "Fee Waiver Approval", steps: 3, status: "Published", icon: "payments" },
            { name: "Event Registration", steps: 5, status: "Draft", icon: "celebration" },
            { name: "Course Addition Request", steps: 3, status: "Published", icon: "library_add" },
            { name: "Faculty Onboarding", steps: 6, status: "Draft", icon: "person_add" },
            { name: "Document Verification", steps: 2, status: "Published", icon: "verified" },
          ].map((wf) => (
            <div key={wf.name} className="bg-surface-container-lowest p-6 border border-stone-100 hover:border-black transition-all group cursor-pointer">
              <div className="flex justify-between items-start mb-6">
                <div className="w-10 h-10 border border-black flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary">{wf.icon}</span>
                </div>
                <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-1 ${
                  wf.status === "Published" ? "bg-primary text-on-primary" : "bg-stone-100 text-stone-500"
                }`}>{wf.status}</span>
              </div>
              <h4 className="font-bold text-sm mb-1 group-hover:underline">{wf.name}</h4>
              <p className="text-[11px] text-stone-400 uppercase tracking-tight">{wf.steps} Steps</p>
              <div className="mt-6 flex gap-1">
                {Array.from({length: wf.steps}, (_, i) => (
                  <div key={i} className={`h-1 flex-1 ${i === 0 ? 'bg-primary' : 'bg-stone-200'}`} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Workflow Builder Preview */}
      <section className="space-y-6">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400">Builder Preview</h3>
        <div className="bg-surface-container-low p-8 relative overflow-hidden min-h-[400px]">
          <div className="absolute inset-0 canvas-grid opacity-30 pointer-events-none" />
          <div className="relative z-10 flex flex-col items-center gap-8 py-8">
            {/* Workflow Nodes */}
            <div className="node-connector">
              <div className="bg-surface-container-lowest border-2 border-black p-6 w-64 shadow-xl flex flex-col items-center text-center">
                <div className="w-10 h-10 bg-primary flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined text-on-primary">play_circle</span>
                </div>
                <span className="text-[10px] text-stone-400 mb-1 uppercase tracking-widest font-bold">Trigger</span>
                <p className="font-bold">Leave Form Submitted</p>
              </div>
            </div>
            <div className="h-8" />
            <div className="node-connector">
              <div className="bg-surface-container-lowest border border-outline-variant/20 p-6 w-64 shadow-lg flex flex-col items-center text-center">
                <div className="w-10 h-10 border border-black flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined text-primary">school</span>
                </div>
                <span className="text-[10px] text-stone-400 mb-1 uppercase tracking-widest font-bold">Level 1</span>
                <p className="font-bold">Head of Department</p>
              </div>
            </div>
            <div className="h-8" />
            <div>
              <div className="bg-primary text-on-primary p-6 w-64 shadow-xl flex flex-col items-center text-center">
                <div className="w-10 h-10 bg-on-primary flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined text-primary">done_all</span>
                </div>
                <span className="text-[10px] text-on-primary/60 mb-1 uppercase tracking-widest font-bold">System Action</span>
                <p className="font-bold text-white">Record Final Decision</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
