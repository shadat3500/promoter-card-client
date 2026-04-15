import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Eye, EyeOff, Shield, Lock } from "lucide-react";
import { adminLogin, isAdminLoggedIn } from "@/react-app/lib/promoterCardLocal";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAdminLoggedIn()) navigate("/admin/dashboard");
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 400)); // brief pause for UX
    const ok = adminLogin(username.trim(), password);
    if (ok) {
      navigate("/admin/dashboard");
    } else {
      setError("Invalid admin credentials");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-950">
      {/* Left panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center shadow-lg">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-display text-xl font-bold text-white">PromoterCard</span>
              <span className="ml-2 text-xs bg-violet-800 text-violet-200 px-2 py-0.5 rounded-full">Admin</span>
            </div>
          </div>

          <h1 className="font-display text-3xl font-bold text-white mb-2">Platform Admin</h1>
          <p className="text-slate-400 mb-8">Highest permission level — manage all venues and data</p>

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Admin Username</label>
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                className="w-full px-4 py-3.5 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                placeholder="admin"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full px-4 py-3.5 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent pr-12"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold rounded-xl hover:opacity-90 disabled:opacity-70 transition-all shadow-lg shadow-violet-500/25"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Signing in…
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Lock className="w-4 h-4" />
                  Sign in as Admin
                </span>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-slate-600 text-sm">
            Venue login? <a href="/promoterlogin" className="text-violet-400 hover:text-violet-300">Go to venue dashboard →</a>
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-violet-900 via-purple-900 to-slate-900 items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-[80px]" />
        </div>
        <div className="relative z-10 text-center max-w-sm">
          <div className="w-20 h-20 bg-violet-500/20 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-violet-500/30">
            <Shield className="w-10 h-10 text-violet-300" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Platform Control</h2>
          <p className="text-violet-300/80 text-lg">
            Manage all venues, view every lead, edit any landing page, and support customers across the platform.
          </p>
          <div className="mt-8 space-y-3 text-left">
            {['View all venues', 'Edit customer accounts', 'Update landing pages', 'Access all leads', 'Support overrides'].map(item => (
              <div key={item} className="flex items-center gap-3 text-sm text-violet-200">
                <div className="w-1.5 h-1.5 bg-violet-400 rounded-full" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
