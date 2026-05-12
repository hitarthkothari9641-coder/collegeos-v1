export default function TeacherPerformance() {
  return (<>
    <div className="mb-8"><span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 block mb-2">Student Intelligence</span>
      <h2 className="text-5xl font-bold tracking-tighter text-primary">Performance</h2></div>
    <div className="grid grid-cols-1 md:grid-cols-4 gap-1 mb-8">
      {[{l:"Class Average",v:"78.4%"},{l:"Highest Score",v:"98%"},{l:"At Risk",v:"3"},{l:"Participation",v:"91%"}].map(s=>(
        <div key={s.l} className="bg-surface-container-low p-8 flex flex-col justify-between h-40">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-500">{s.l}</p>
          <span className="text-4xl font-black tracking-tighter">{s.v}</span>
        </div>
      ))}
    </div>
    <section className="bg-surface-container-lowest p-8 border border-stone-100">
      <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Student Analytics — ENGL-101</h3>
      <table className="w-full text-left">
        <thead><tr className="text-[10px] font-bold uppercase tracking-widest text-stone-500 border-b border-stone-100">
          <th className="pb-3">Student</th><th className="pb-3">Attendance</th><th className="pb-3">Assignments</th><th className="pb-3">Mid-Term</th><th className="pb-3">Participation</th><th className="pb-3 text-right">Risk</th>
        </tr></thead>
        <tbody className="divide-y divide-stone-50">
          {[{n:"Alice Monroe",a:"96%",as:"5/5",m:"92",p:"High",r:"None"},
            {n:"Ben Cooper",a:"88%",as:"4/5",m:"78",p:"Medium",r:"Low"},
            {n:"Clara Diaz",a:"94%",as:"5/5",m:"88",p:"High",r:"None"},
            {n:"Daniel Frost",a:"68%",as:"2/5",m:"52",p:"Low",r:"High"},
            {n:"Emily Gao",a:"92%",as:"5/5",m:"95",p:"High",r:"None"},
          ].map(s=>(
            <tr key={s.n} className="hover:bg-stone-50">
              <td className="py-4 text-sm font-bold">{s.n}</td>
              <td className="py-4 text-sm">{s.a}</td>
              <td className="py-4 text-sm">{s.as}</td>
              <td className="py-4 text-sm">{s.m}</td>
              <td className="py-4"><span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 ${s.p==="High"?"bg-stone-100":"bg-amber-50 text-amber-700"}`}>{s.p}</span></td>
              <td className="py-4 text-right"><span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 ${s.r==="High"?"bg-error text-white":s.r==="Low"?"bg-amber-100 text-amber-700":"bg-stone-100"}`}>{s.r}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  </>);
}
