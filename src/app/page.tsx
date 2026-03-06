"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth, UserRole } from "@/context/AuthContext";
import { Shield, Eye, EyeOff, ArrowRight, Users, FileText, BarChart3 } from "lucide-react";
import toast from "react-hot-toast";

const DEMO_ACCOUNTS = [
  { role: "superadmin" as UserRole, email: "superadmin@smartbarangay.gov.ph", password: "admin123", label: "Super Admin", color: "bg-purple-600" },
  { role: "admin" as UserRole, email: "admin@brgy-stonino.gov.ph", password: "admin123", label: "Barangay Admin", color: "bg-blue-600" },
  { role: "resident" as UserRole, email: "maria.santos@resident.gov.ph", password: "resident123", label: "Resident", color: "bg-green-600" },
];

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("admin");
  const [showPass, setShowPass] = useState(false);
  const { login, isLoading } = useAuth();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await login(email, password, role);
    if (ok) {
      toast.success("Welcome back!");
      if (role === "superadmin") router.push("/superadmin/dashboard");
      else if (role === "admin") router.push("/admin/dashboard");
      else router.push("/resident/home");
    } else {
      toast.error("Invalid credentials. Try a demo account.");
    }
  };

  const handleDemo = async (acc: typeof DEMO_ACCOUNTS[0]) => {
    setEmail(acc.email);
    setPassword(acc.password);
    setRole(acc.role);
    const ok = await login(acc.email, acc.password, acc.role);
    if (ok) {
      toast.success(`Logged in as ${acc.label}`);
      if (acc.role === "superadmin") router.push("/superadmin/dashboard");
      else if (acc.role === "admin") router.push("/admin/dashboard");
      else router.push("/resident/home");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f2044] via-[#1e3a8a] to-[#1e40af] flex">
      {/* Left Panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-12 text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold">SmartBarangay</span>
        </div>
        <div>
          <h1 className="text-5xl font-bold leading-tight mb-6">
            AI-Powered<br />
            <span className="text-blue-300">Community</span><br />
            Governance
          </h1>
          <p className="text-white/70 text-lg leading-relaxed mb-10">
            Modernize barangay operations with a unified platform for residents, officials, and community services.
          </p>
          <div className="grid grid-cols-1 gap-4">
            {[
              { icon: Users, label: "4,521 Registered Residents", desc: "Unified resident database" },
              { icon: FileText, label: "Instant Document Generation", desc: "Clearances, certificates, and more" },
              { icon: BarChart3, label: "Real-time Analytics", desc: "Financial transparency & insights" },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex items-center gap-4 bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-sm">{label}</div>
                  <div className="text-white/60 text-xs">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="text-white/40 text-sm">© 2026 SmartBarangay. All rights reserved.</p>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <div className="flex items-center gap-3 mb-8 lg:hidden">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-800">SmartBarangay</span>
            </div>

            <h2 className="text-2xl font-bold text-slate-800 mb-1">Welcome back</h2>
            <p className="text-slate-500 text-sm mb-8">Sign in to your account to continue</p>

            {/* Role selector */}
            <div className="flex gap-2 mb-6 bg-slate-100 p-1 rounded-xl">
              {(["superadmin", "admin", "resident"] as UserRole[]).map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${role === r ? "bg-white text-blue-700 shadow" : "text-slate-500 hover:text-slate-700"
                    }`}
                >
                  {r === "superadmin" ? "Super Admin" : r === "admin" ? "Admin" : "Resident"}
                </button>
              ))}
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1.5">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 outline-none transition-all"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type={showPass ? "text" : "password"}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-4 py-3 pr-11 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 outline-none transition-all"
                    required
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                {isLoading ? <span className="spinner" /> : <><span>Sign In</span><ArrowRight className="w-4 h-4" /></>}
              </button>
            </form>

            <div className="mt-6">
              <p className="text-xs font-semibold text-slate-500 text-center mb-3">— Quick Demo Access —</p>
              <div className="grid grid-cols-3 gap-2">
                {DEMO_ACCOUNTS.map(acc => (
                  <button
                    key={acc.role}
                    onClick={() => handleDemo(acc)}
                    disabled={isLoading}
                    className={`${acc.color} hover:opacity-90 text-white text-xs py-2 px-2 rounded-xl font-semibold transition-all disabled:opacity-50`}
                  >
                    {acc.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <p className="text-white/40 text-xs text-center mt-6">Barangay Sto. Niño, Quezon City, Metro Manila</p>
        </div>
      </div>
    </div>
  );
}
