import { useState, useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router";
import { useAuth } from "@/react-app/hooks/useAuth";
import {
  LayoutDashboard,
  BarChart3,
  FileText,
  Gamepad2,
  Users,
  Share2,
  Star,
  UserCircle,
  CreditCard,
  Calendar,
  FileBarChart,
  Settings,
  Menu,
  X,
  Bell,
  Search,
  ChevronDown,
  LogOut,
  ClipboardList,
  Shield,
  ArrowLeft,
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: BarChart3, label: "Analytics", path: "/dashboard/analytics" },
  { icon: FileText, label: "Landing Pages", path: "/dashboard/pages" },
  { icon: Gamepad2, label: "Games & Prizes", path: "/dashboard/games" },
  { icon: ClipboardList, label: "Form Builder", path: "/dashboard/form-builder" },
  { icon: Users, label: "Participants", path: "/dashboard/guestlist" },
  { icon: Share2, label: "Social Links", path: "/dashboard/social" },
  { icon: Star, label: "Reviews", path: "/dashboard/reviews" },
  { icon: UserCircle, label: "Promoters", path: "/dashboard/promoters" },
  { icon: CreditCard, label: "Cards", path: "/dashboard/cards" },
  { icon: Calendar, label: "Campaigns", path: "/dashboard/campaigns" },
  { icon: FileBarChart, label: "Reports", path: "/dashboard/reports" },
  { icon: Settings, label: "Settings", path: "/dashboard/settings" },
];

export default function DashboardLayout() {
  const navigate = useNavigate();
  const { isAuthenticated, isAdminMode, venue, logout, exitAdminMode } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/promoterlogin");
    }
  }, [isAuthenticated, navigate]);

  const handleLogout = () => {
    if (isAdminMode) {
      exitAdminMode();
      navigate("/admin/dashboard");
    } else {
      logout();
      navigate("/promoterlogin");
    }
  };

  const handleExitAdminMode = () => {
    exitAdminMode();
    navigate("/admin/dashboard");
  };

  if (!isAuthenticated || !venue) return null;

  const venueInitial = venue.name.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-cyan-50/50 flex flex-col">

      {/* ── Admin impersonation banner ── */}
      {isAdminMode && (
        <div className="bg-gradient-to-r from-violet-700 to-purple-700 text-white px-4 py-2.5 flex items-center justify-between gap-4 z-50 sticky top-0 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-white/15 rounded-lg px-3 py-1">
              <Shield className="w-4 h-4 text-violet-200" />
              <span className="text-sm font-semibold text-violet-100">Admin Mode</span>
            </div>
            <p className="text-sm text-violet-100">
              Managing venue: <span className="font-bold text-white">{venue.name}</span>
              <span className="ml-2 text-violet-300">(@{venue.username})</span>
            </p>
          </div>
          <button
            onClick={handleExitAdminMode}
            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-4 py-1.5 rounded-lg text-sm font-semibold transition-all border border-white/20"
          >
            <ArrowLeft className="w-4 h-4" />
            Exit to Admin Dashboard
          </button>
        </div>
      )}

      <div className="flex flex-1 min-h-0">
        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed lg:sticky lg:top-0 lg:h-screen inset-y-0 lg:inset-y-auto left-0 z-50 w-64 bg-white border-r shadow-xl lg:shadow-none transform transition-transform duration-300 lg:transform-none flex flex-col ${
            isAdminMode ? "border-violet-200" : "border-slate-200"
          } ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
        >
          <div className="flex flex-col h-full">
            {/* Logo */}
            <div className={`p-6 border-b ${isAdminMode ? "border-violet-100 bg-violet-50/50" : "border-slate-100"}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-lg ${
                    isAdminMode
                      ? "bg-gradient-to-br from-violet-600 to-purple-600 shadow-violet-500/25"
                      : "bg-gradient-to-br from-orange-500 to-amber-500 shadow-orange-500/25"
                  }`}>
                    {isAdminMode
                      ? <Shield className="w-5 h-5 text-white" />
                      : <CreditCard className="w-5 h-5 text-white" />}
                  </div>
                  <div>
                    <span className="font-display text-lg font-bold text-slate-800">PromoterCard</span>
                    {isAdminMode && (
                      <div className="text-xs text-violet-600 font-medium">Admin Mode</div>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="lg:hidden text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/dashboard"}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? isAdminMode
                          ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-md shadow-violet-500/25"
                          : "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/25"
                        : "text-slate-600 hover:text-slate-800 hover:bg-slate-100"
                    }`
                  }
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </NavLink>
              ))}

              {/* Exit admin mode link in sidebar */}
              {isAdminMode && (
                <button
                  onClick={handleExitAdminMode}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-violet-600 hover:bg-violet-50 transition-all mt-2 border border-violet-100"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back to Admin Panel
                </button>
              )}
            </nav>

            {/* User section */}
            <div className="p-4 border-t border-slate-100">
              <div className={`flex items-center gap-3 px-3 py-2 rounded-xl ${
                isAdminMode
                  ? "bg-gradient-to-r from-violet-50 to-purple-50"
                  : "bg-gradient-to-r from-teal-50 to-cyan-50"
              }`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold shadow-md ${
                  isAdminMode
                    ? "bg-gradient-to-br from-violet-500 to-purple-500"
                    : "bg-gradient-to-br from-teal-500 to-cyan-500"
                }`}>
                  {venueInitial}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{venue.name}</p>
                  <p className="text-xs text-slate-500 truncate">
                    {isAdminMode ? "Managed by admin" : venue.username}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top bar */}
          <header className={`h-16 backdrop-blur-xl border-b flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30 shadow-sm ${
            isAdminMode
              ? "bg-violet-50/90 border-violet-200"
              : "bg-white/80 border-slate-200"
          }`}>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden text-slate-500 hover:text-slate-700"
              >
                <Menu className="w-6 h-6" />
              </button>

              <div className="hidden sm:flex items-center gap-2 bg-slate-100 rounded-xl px-4 py-2.5 w-64 lg:w-80">
                <Search className="w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none w-full"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Admin mode exit button in topbar */}
              {isAdminMode && (
                <button
                  onClick={handleExitAdminMode}
                  className="hidden md:flex items-center gap-2 bg-violet-100 hover:bg-violet-200 text-violet-700 px-4 py-2 rounded-xl text-sm font-semibold transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Exit Admin Mode
                </button>
              )}

              {/* Venue name */}
              {!isAdminMode && (
                <button className="hidden md:flex items-center gap-2 bg-slate-100 rounded-xl px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-200 transition-colors">
                  <span className="font-medium">{venue.name}</span>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </button>
              )}

              {/* Notifications */}
              {!isAdminMode && (
                <button className="relative p-2.5 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-700 hover:bg-slate-200 transition-colors">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-orange-500 rounded-full" />
                </button>
              )}

              {/* Account dropdown */}
              <div className="relative">
                <button
                  onClick={() => setAccountOpen(!accountOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold shadow-md ${
                    isAdminMode
                      ? "bg-gradient-to-br from-violet-600 to-purple-600"
                      : "bg-gradient-to-br from-orange-500 to-amber-500"
                  }`}>
                    {venueInitial}
                  </div>
                </button>

                {accountOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setAccountOpen(false)} />
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl border border-slate-200 shadow-xl z-50 overflow-hidden">
                      <div className={`p-4 border-b border-slate-100 ${
                        isAdminMode
                          ? "bg-gradient-to-r from-violet-50 to-purple-50"
                          : "bg-gradient-to-r from-teal-50 to-cyan-50"
                      }`}>
                        <p className="font-medium text-slate-800">{venue.name}</p>
                        <p className="text-sm text-slate-500">
                          {isAdminMode ? "Admin managed" : venue.username}
                        </p>
                        {isAdminMode && (
                          <div className="mt-2 flex items-center gap-1.5 text-xs text-violet-600 font-medium">
                            <Shield className="w-3 h-3" />
                            Admin Mode Active
                          </div>
                        )}
                      </div>
                      <div className="p-2">
                        {isAdminMode ? (
                          <button
                            onClick={() => { setAccountOpen(false); handleExitAdminMode(); }}
                            className="w-full flex items-center gap-3 px-3 py-2 text-sm text-violet-600 hover:text-violet-700 hover:bg-violet-50 rounded-lg transition-colors font-medium"
                          >
                            <ArrowLeft className="w-4 h-4" />
                            Exit to Admin Dashboard
                          </button>
                        ) : (
                          <>
                            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors">
                              <Settings className="w-4 h-4" />
                              Settings
                            </button>
                            <button
                              onClick={() => { setAccountOpen(false); handleLogout(); }}
                              className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <LogOut className="w-4 h-4" />
                              Sign out
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </header>

          {/* Page content */}
          <main className="flex-1 overflow-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
