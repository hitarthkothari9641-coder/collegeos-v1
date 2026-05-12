"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const roles = [
  { id: "student", label: "Student", icon: "person", href: "/student/dashboard" },
  { id: "teacher", label: "Teacher", icon: "history_edu", href: "/teacher/dashboard" },
  { id: "staff", label: "Staff", icon: "badge", href: "/staff/dashboard" },
  { id: "admin", label: "Super Admin", icon: "admin_panel_settings", href: "/admin/dashboard" },
];

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState("student");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("demo@collegeos.edu");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    // Simulate auth delay
    setTimeout(() => {
      const role = roles.find((r) => r.id === selectedRole);
      if (role) router.push(role.href);
      setLoading(false);
    }, 800);
  };

  return (
    <main className="min-h-screen flex w-full">
      {/* Left side */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12 relative z-10">
        {/* Login Container */}
        <div className="w-full max-w-[440px] flex flex-col space-y-12 animate-fade-in-up">
          {/* Branding */}
          <header className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-black to-stone-800 shadow-lg border border-stone-700">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-white drop-shadow-md"
                >
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h1 className="text-2xl font-black tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-r from-stone-900 to-stone-500">
                College OS
              </h1>
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-primary leading-tight">
                Welcome to the Academy.
              </h2>
              <p className="text-on-surface-variant leading-relaxed max-w-[320px]">
                Enter your credentials to access your academic workspace.
              </p>
            </div>
          </header>

        {/* Role Selection */}
        <section className="space-y-4">
          <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
            Select Access Level
          </span>
          <div className="grid grid-cols-2 gap-3">
            {roles.map((role) => (
              <button
                key={role.id}
                onClick={() => setSelectedRole(role.id)}
                className={`flex items-center gap-3 p-4 rounded-sm transition-all ${
                  selectedRole === role.id
                    ? "bg-surface-container-lowest border-2 border-primary"
                    : "bg-surface-container-low hover:bg-surface-container-highest border-2 border-transparent"
                }`}
              >
                <span
                  className={`material-symbols-outlined ${
                    selectedRole === role.id
                      ? "text-primary"
                      : "text-on-surface-variant"
                  }`}
                >
                  {role.icon}
                </span>
                <span
                  className={`text-xs font-bold uppercase tracking-wider ${
                    selectedRole === role.id ? "" : "text-on-surface-variant"
                  }`}
                >
                  {role.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Error Message */}
        {error && (
          <div className="bg-error-container text-error px-4 py-3 text-xs font-bold animate-fade-in">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form className="space-y-8" onSubmit={handleSubmit}>
          <div className="space-y-6">
            <div>
              <label
                className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1 ml-1"
                htmlFor="email"
              >
                Institutional Email
              </label>
              <input
                className="w-full px-4 py-4 bg-surface-container-low border-b-2 border-transparent typewriter-input transition-all placeholder:text-stone-400 font-medium rounded-none"
                id="email"
                placeholder="name@university.edu"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1 ml-1">
                <label
                  className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant"
                  htmlFor="password"
                >
                  Password
                </label>
                <a
                  className="text-[10px] font-bold uppercase tracking-widest text-primary hover:underline transition-all"
                  href="#"
                >
                  Forgot?
                </a>
              </div>
              <div className="relative">
                <input
                  className="w-full px-4 py-4 bg-surface-container-low border-b-2 border-transparent typewriter-input transition-all placeholder:text-stone-400 font-medium rounded-none pr-12"
                  id="password"
                  placeholder="••••••••"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-black transition-colors"
                >
                  <span className="material-symbols-outlined text-lg">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2 px-1">
            <input
              className="w-4 h-4 rounded-sm border-stone-300 text-black focus:ring-black"
              id="remember"
              type="checkbox"
              defaultChecked
            />
            <label
              className="text-xs text-on-surface-variant font-medium"
              htmlFor="remember"
            >
              Keep me authenticated on this device
            </label>
          </div>
          <button
            className="w-full py-5 bg-primary text-on-primary font-bold text-sm uppercase tracking-[0.2em] rounded-sm hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-60"
            type="submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="material-symbols-outlined text-sm animate-spin">progress_activity</span>
                Signing In...
              </>
            ) : (
              <>
                Sign In to Portal
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <footer className="pt-8 border-t border-stone-200/50">
          <div className="flex justify-between items-center text-[10px] font-medium text-stone-400 uppercase tracking-widest">
            <span>v4.2.0-STABLE</span>
            <div className="flex gap-4">
              <Link className="hover:text-primary transition-colors" href="#">Privacy</Link>
              <Link className="hover:text-primary transition-colors" href="#">Terms</Link>
              <Link className="hover:text-primary transition-colors" href="#">Support</Link>
            </div>
          </div>
        </footer>
        </div>
      </div>

      {/* Right Side Decorative Panel */}
      <div className="hidden lg:flex w-[40%] bg-surface-container-low border-l border-stone-200/20 relative overflow-hidden flex-col justify-center p-20">
        <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-transparent pointer-events-none" />
        <div className="relative z-10 space-y-8 w-full max-w-lg mx-auto">
          <div className="w-24 h-1 bg-primary mb-4"></div>
          <h3 className="text-2xl md:text-3xl font-bold text-primary tracking-tighter leading-tight italic">
            &ldquo;Intelligence plus character—that is the goal of true
            education.&rdquo;
          </h3>
          <p className="text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">
            — Dr. Martin Luther King Jr.
          </p>
          <div className="relative mt-12 w-full aspect-square bg-surface-container-highest rounded-sm overflow-hidden grayscale contrast-125 opacity-40 mix-blend-multiply flex items-center justify-center">
            <span
              className="material-symbols-outlined text-[200px] text-stone-400"
              style={{ fontVariationSettings: "'wght' 200" }}
            >
              account_balance
            </span>
          </div>
        </div>

        {/* Glass Overlay Card */}
        <div className="absolute bottom-12 -left-12 glass-effect bg-white/40 p-8 rounded-sm shadow-2xl border border-white/50 w-80 z-20">
          <div className="space-y-4">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <span
                  key={i}
                  className="material-symbols-outlined text-[12px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
              ))}
            </div>
            <p className="text-xs font-medium italic text-primary leading-relaxed">
              &ldquo;The interface is transparent. It feels like the technology
              gets out of the way of the learning.&rdquo;
            </p>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
              — Dean of Faculty
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
