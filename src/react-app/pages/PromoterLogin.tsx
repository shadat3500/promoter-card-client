import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Eye, EyeOff, CreditCard, Smartphone, Sparkles, User, Building2 } from "lucide-react";
import { useAuth } from "@/react-app/hooks/useAuth";

export default function PromoterLogin() {
  const navigate = useNavigate();
  const { isAuthenticated, login, register } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [venueName, setVenueName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    let result;
    if (mode === 'register') {
      if (!venueName.trim()) {
        setError("Venue name is required");
        setIsLoading(false);
        return;
      }
      result = await register(venueName, username, password);
    } else {
      result = await login(username, password);
    }

    if (result.success) {
      navigate("/dashboard");
    } else {
      setError(result.error || "Authentication failed");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - Login form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-slate-900">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-2xl font-bold text-white">PromoterCard</span>
            </div>
          </div>

          {/* Welcome text */}
          <div className="mb-8">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
              {mode === 'login' ? 'Venue Dashboard' : 'Create Account'}
            </h1>
            <p className="text-slate-400 text-lg">
              {mode === 'login' 
                ? 'Manage your promoters, landing pages, and analytics' 
                : 'Set up your venue to start tracking promoter performance'}
            </p>
          </div>

          {/* Mode toggle */}
          <div className="flex bg-slate-800/50 rounded-xl p-1 mb-6">
            <button
              type="button"
              onClick={() => { setMode('login'); setError(''); }}
              className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${
                mode === 'login' 
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setMode('register'); setError(''); }}
              className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${
                mode === 'register' 
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Register
            </button>
          </div>

          {/* Error message */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === 'register' && (
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Venue Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={venueName}
                    onChange={(e) => setVenueName(e.target.value)}
                    className="w-full px-4 py-3.5 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all pl-12"
                    placeholder="e.g. Azure Beach Club"
                    required={mode === 'register'}
                  />
                  <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Username
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3.5 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all pl-12"
                  placeholder="Enter your username"
                  required
                />
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3.5 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all pr-12"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-xl transition-all duration-300 hover:from-orange-400 hover:to-amber-400 hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100 shadow-lg shadow-orange-500/25"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  {mode === 'login' ? 'Signing in...' : 'Creating account...'}
                </span>
              ) : (
                mode === 'login' ? 'Sign in' : 'Create Account'
              )}
            </button>
          </form>

          {/* Help text */}
          <p className="mt-8 text-center text-slate-500 text-sm">
            Need help? Contact support@promotercard.com
          </p>
        </div>
      </div>

      {/* Right side - Illustration */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-orange-500 via-amber-500 to-orange-600 relative overflow-hidden items-center justify-center p-12">
        {/* Decorative elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-300/20 rounded-full blur-[80px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/10 rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-white/10 rounded-full" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center">
          {/* Card + Phone illustration */}
          <div className="relative mb-8">
            {/* Phone mockup */}
            <div className="w-64 h-[500px] bg-slate-900 rounded-[40px] p-2 shadow-2xl mx-auto relative z-10">
              <div className="w-full h-full bg-slate-800 rounded-[32px] overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-900 p-4">
                  <div className="w-20 h-1 bg-slate-700 rounded-full mx-auto mb-4" />
                  <div className="space-y-3">
                    <div className="h-24 bg-gradient-to-r from-orange-500/30 to-amber-500/30 rounded-xl flex items-center justify-center">
                      <Sparkles className="w-8 h-8 text-orange-400" />
                    </div>
                    <div className="h-4 bg-slate-700 rounded-full w-3/4" />
                    <div className="h-4 bg-slate-700 rounded-full w-1/2" />
                    <div className="h-16 bg-slate-700/50 rounded-xl mt-4" />
                    <div className="h-16 bg-slate-700/50 rounded-xl" />
                    <div className="h-12 bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl mt-4" />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating NFC card */}
            <div className="absolute -left-8 top-1/3 transform -rotate-12 animate-pulse">
              <div className="w-48 h-28 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl border border-white/10 p-4 flex flex-col justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-gradient-to-br from-orange-500 to-amber-500" />
                  <span className="text-white text-xs font-semibold">PromoterCard</span>
                </div>
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-orange-400" />
                  <span className="text-slate-400 text-xs">Tap to connect</span>
                </div>
              </div>
            </div>

            {/* Tap indicator */}
            <div className="absolute -right-4 top-1/2 transform translate-x-0">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center animate-ping" />
              <div className="absolute inset-0 w-16 h-16 rounded-full bg-white/30 flex items-center justify-center">
                <span className="text-white text-2xl">👆</span>
              </div>
            </div>
          </div>

          {/* Text */}
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Venue Dashboard
          </h2>
          <p className="text-white/80 text-lg max-w-sm mx-auto">
            Track promoter performance, manage landing pages, and see real-time analytics
          </p>
        </div>
      </div>
    </div>
  );
}
