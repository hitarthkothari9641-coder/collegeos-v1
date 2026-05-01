export default function AdminUsers() {
  const users = [
    { name: "Dr. Eleanor Vance", email: "e.vance@collegeos.edu", role: "Institution Admin", institution: "Evergreen IT", lastLogin: "2 hours ago", engagement: 94 },
    { name: "Prof. James Hartley", email: "j.hartley@summit.edu", role: "Teacher", institution: "Summit Medical", lastLogin: "5 mins ago", engagement: 88 },
    { name: "Sarah Chen", email: "s.chen@novus.edu", role: "Student", institution: "Novus Design", lastLogin: "1 day ago", engagement: 72 },
    { name: "Marcus Webb", email: "m.webb@evergreen.edu", role: "Staff", institution: "Evergreen IT", lastLogin: "3 hours ago", engagement: 91 },
    { name: "Dr. Amara Osei", email: "a.osei@meridian.edu", role: "Teacher", institution: "Meridian Law", lastLogin: "12 mins ago", engagement: 96 },
    { name: "Leo Petrov", email: "l.petrov@summit.edu", role: "Student", institution: "Summit Medical", lastLogin: "4 hours ago", engagement: 65 },
  ];

  return (
    <>
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400 block mb-2">Identity Management</span>
          <h2 className="text-[3.5rem] font-black tracking-tighter leading-none text-primary">Users</h2>
          <p className="text-on-surface-variant font-medium mt-2 max-w-md">Manage all platform users, assign roles, and track engagement across institutions.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-surface-container-lowest border border-outline-variant/30 text-stone-600 px-5 py-3 text-xs font-bold uppercase tracking-widest hover:bg-stone-50 flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">upload</span>
            BULK IMPORT CSV
          </button>
          <button className="bg-primary text-on-primary font-bold px-6 py-3 flex items-center gap-2 text-sm hover:opacity-90 active:scale-95">
            <span className="material-symbols-outlined text-lg">person_add</span>
            ADD USER
          </button>
        </div>
      </section>

      {/* Filters */}
      <section className="flex gap-3 flex-wrap">
        {["All Roles", "Super Admin", "Institution Admin", "Staff", "Teacher", "Student"].map((filter, i) => (
          <button key={filter} className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all ${
            i === 0 ? "bg-primary text-on-primary" : "bg-surface-container-low text-stone-500 hover:text-black hover:bg-stone-200"
          }`}>{filter}</button>
        ))}
      </section>

      {/* Users Table */}
      <section className="overflow-x-auto">
        <table className="w-full text-left border-separate border-spacing-y-2">
          <thead>
            <tr className="text-[10px] font-bold uppercase tracking-widest text-stone-500">
              <th className="px-6 py-3">User</th>
              <th className="px-6 py-3">Role</th>
              <th className="px-6 py-3">Institution</th>
              <th className="px-6 py-3">Last Login</th>
              <th className="px-6 py-3">Engagement</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.email} className="bg-surface-container-lowest hover:bg-stone-50 transition-colors">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-stone-200 flex items-center justify-center">
                      <span className="material-symbols-outlined text-stone-500 text-lg">person</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-black">{user.name}</p>
                      <p className="text-[11px] text-stone-400">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-1 ${
                    user.role === "Institution Admin" ? "bg-primary text-on-primary" :
                    user.role === "Teacher" ? "bg-stone-800 text-white" :
                    user.role === "Staff" ? "bg-stone-200 text-stone-700" :
                    "bg-stone-100 text-stone-500"
                  }`}>{user.role}</span>
                </td>
                <td className="px-6 py-5 text-sm font-medium">{user.institution}</td>
                <td className="px-6 py-5 text-sm text-stone-500">{user.lastLogin}</td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1 bg-surface-container-highest">
                      <div className="h-full bg-primary" style={{ width: `${user.engagement}%` }} />
                    </div>
                    <span className="text-xs font-bold">{user.engagement}%</span>
                  </div>
                </td>
                <td className="px-6 py-5 text-right">
                  <button className="material-symbols-outlined text-stone-400 hover:text-black text-lg">more_vert</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
