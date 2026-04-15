import { BrowserRouter as Router, Routes, Route } from "react-router";
import { AuthProvider } from "@/react-app/hooks/useAuth";
import HomePage from "@/react-app/pages/Home";
import OBeachIbiza from "@/react-app/pages/OBeachIbiza";
import BeatBoatBali from "@/react-app/pages/BeatBoatBali";
import PromoterLogin from "@/react-app/pages/PromoterLogin";
import PublishedPage from "@/react-app/pages/PublishedPage";
import AdminLogin from "@/react-app/pages/AdminLogin";
import AdminDashboard from "@/react-app/pages/AdminDashboard";
import DashboardLayout from "@/react-app/components/dashboard/DashboardLayout";
import DashboardOverview from "@/react-app/pages/dashboard/DashboardOverview";
import TapAnalytics from "@/react-app/pages/dashboard/TapAnalytics";
import PageEditor from "@/react-app/pages/dashboard/PageEditor";
import PromoterLeaderboard from "@/react-app/pages/dashboard/PromoterLeaderboard";
import GuestListPage from "@/react-app/pages/dashboard/GuestListPage";
import SocialLinksPage from "@/react-app/pages/dashboard/SocialLinksPage";
import ReviewsPage from "@/react-app/pages/dashboard/ReviewsPage";
import GamesPage from "@/react-app/pages/dashboard/GamesPage";
import FormBuilderPage from "@/react-app/pages/dashboard/FormBuilderPage";
import CardsPage from "@/react-app/pages/dashboard/CardsPage";
import CampaignsPage from "@/react-app/pages/dashboard/CampaignsPage";
import ReportsPage from "@/react-app/pages/dashboard/ReportsPage";
import PlaceholderPage from "@/react-app/pages/dashboard/PlaceholderPage";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public marketing site */}
          <Route path="/" element={<HomePage />} />
          <Route path="/obeachibiza" element={<OBeachIbiza />} />
          <Route path="/beatboatbali" element={<BeatBoatBali />} />

          {/* Venue auth */}
          <Route path="/promoterlogin" element={<PromoterLogin />} />

          {/* Admin */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />

          {/* Venue dashboard */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardOverview />} />
            <Route path="analytics" element={<TapAnalytics />} />
            <Route path="pages" element={<PageEditor />} />
            <Route path="games" element={<GamesPage />} />
            <Route path="form-builder" element={<FormBuilderPage />} />
            <Route path="guestlist" element={<GuestListPage />} />
            <Route path="social" element={<SocialLinksPage />} />
            <Route path="reviews" element={<ReviewsPage />} />
            <Route path="promoters" element={<PromoterLeaderboard />} />
            <Route path="cards" element={<CardsPage />} />
            <Route path="campaigns" element={<CampaignsPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="settings" element={<PlaceholderPage />} />
          </Route>

          {/* Public venue landing pages */}
          <Route path="/p/:slug" element={<PublishedPage />} />
          <Route path="/:slug" element={<PublishedPage />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
