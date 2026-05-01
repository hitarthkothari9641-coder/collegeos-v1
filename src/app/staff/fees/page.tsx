export default function StaffFees() {
  const students = [
    { name: "Elena Vasilyeva", id: "ST-002495", program: "B.Sc Computer Science", due: "Oct 12, 2024", status: "Paid", amount: "$12,450.00" },
    { name: "Marcus Thorne", id: "ST-002812", program: "Architecture", due: "Nov 01, 2024", status: "Pending", amount: "$15,800.00" },
    { name: "Amara Jenson", id: "ST-001944", program: "Visual Arts", due: "Sep 28, 2024", status: "Overdue", amount: "$8,200.00" },
    { name: "David Kim", id: "ST-003055", program: "Medicine", due: "Oct 15, 2024", status: "Paid", amount: "$24,000.00" },
    { name: "Sarah Loughty", id: "ST-002119", program: "Economics", due: "Oct 05, 2024", status: "Pending", amount: "$10,150.00" },
  ];

  return (
    <>
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-4">
        <div>
          <span className="text-[0.6875rem] font-bold tracking-[0.1em] text-outline uppercase mb-2 block">Administrative Portal</span>
          <h1 className="text-5xl font-extrabold tracking-tighter text-primary">Fees Management</h1>
        </div>
        <button className="bg-primary text-on-primary px-8 py-4 font-bold text-sm tracking-tight flex items-center gap-3 active:scale-95 transition-transform">
          <span className="material-symbols-outlined text-lg">receipt_long</span>
          Generate Invoices
        </button>
      </header>

      {/* Total Outstanding */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        <div className="lg:col-span-2 bg-surface-container-lowest p-12 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 p-8">
            <span className="material-symbols-outlined text-surface-container-highest scale-[4] opacity-20">payments</span>
          </div>
          <div>
            <span className="text-outline tracking-widest uppercase block mb-4 text-[11px] font-bold">Current Liability</span>
            <div className="flex items-baseline gap-2">
              <span className="text-[3.5rem] font-black tracking-tighter leading-none">$1,284,050</span>
              <span className="text-xl font-medium text-outline">.00</span>
            </div>
            <p className="text-on-surface-variant mt-6 max-w-md text-sm leading-relaxed">
              Total outstanding student fees for the Summer Semester 2024. Represents 14% of gross institutional revenue targets.
            </p>
          </div>
          <div className="mt-12 flex gap-12">
            <div>
              <span className="text-[0.6rem] font-bold uppercase tracking-widest text-outline block mb-1">Collection Rate</span>
              <span className="text-2xl font-bold">86.2%</span>
            </div>
            <div>
              <span className="text-[0.6rem] font-bold uppercase tracking-widest text-outline block mb-1">Past Due</span>
              <span className="text-2xl font-bold text-error">$342.1K</span>
            </div>
          </div>
        </div>

        <div className="bg-surface-container-low p-12 flex flex-col justify-between">
          <span className="text-outline tracking-widest uppercase block mb-8 text-[11px] font-bold">Semester Progress</span>
          <div className="space-y-8">
            {[
              { label: "Tuition Fees", pct: 92 },
              { label: "Housing", pct: 45 },
              { label: "Lab & Materials", pct: 78 },
            ].map(item => (
              <div key={item.label} className="flex flex-col gap-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-tighter">
                  <span>{item.label}</span><span>{item.pct}%</span>
                </div>
                <div className="h-1.5 w-full bg-surface-container-highest">
                  <div className="h-full bg-primary" style={{width: `${item.pct}%`}} />
                </div>
              </div>
            ))}
          </div>
          <button className="text-primary font-bold text-sm flex items-center gap-2 mt-8 group">
            Detailed Audit
            <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
        </div>
      </section>

      {/* Student Fees Table */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold tracking-tight">Recent Transactions</h3>
          <div className="flex gap-4">
            <div className="bg-surface-container-low px-3 py-1.5 flex items-center gap-2 cursor-pointer">
              <span className="material-symbols-outlined text-sm">filter_list</span>
              <span className="text-[0.75rem] font-bold uppercase tracking-widest">Filter</span>
            </div>
            <div className="bg-surface-container-low px-3 py-1.5 flex items-center gap-2 cursor-pointer">
              <span className="material-symbols-outlined text-sm">download</span>
              <span className="text-[0.75rem] font-bold uppercase tracking-widest">Export CSV</span>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low">
                <th className="px-6 py-5 text-[0.6875rem] font-black uppercase tracking-[0.1em] text-on-surface-variant">Student</th>
                <th className="px-6 py-5 text-[0.6875rem] font-black uppercase tracking-[0.1em] text-on-surface-variant">ID</th>
                <th className="px-6 py-5 text-[0.6875rem] font-black uppercase tracking-[0.1em] text-on-surface-variant">Program</th>
                <th className="px-6 py-5 text-[0.6875rem] font-black uppercase tracking-[0.1em] text-on-surface-variant">Due Date</th>
                <th className="px-6 py-5 text-[0.6875rem] font-black uppercase tracking-[0.1em] text-on-surface-variant">Status</th>
                <th className="px-6 py-5 text-[0.6875rem] font-black uppercase tracking-[0.1em] text-on-surface-variant text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-low">
              {students.map(s => (
                <tr key={s.id} className="hover:bg-white transition-colors">
                  <td className="px-6 py-5 flex items-center gap-3">
                    <div className="w-8 h-8 bg-surface-container-highest rounded-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-stone-500 text-sm">person</span>
                    </div>
                    <span className="text-sm font-bold">{s.name}</span>
                  </td>
                  <td className="px-6 py-5 text-sm font-medium text-outline">{s.id}</td>
                  <td className="px-6 py-5 text-sm font-medium">{s.program}</td>
                  <td className="px-6 py-5 text-sm font-medium">{s.due}</td>
                  <td className="px-6 py-5">
                    <span className={`text-[0.6rem] font-black uppercase tracking-[0.05em] px-2 py-0.5 ${
                      s.status === "Paid" ? "bg-primary text-on-primary" :
                      s.status === "Overdue" ? "bg-error-container text-error" :
                      "bg-surface-container-highest text-on-surface-variant"
                    }`}>{s.status}</span>
                  </td>
                  <td className="px-6 py-5 text-sm font-bold text-right">{s.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
