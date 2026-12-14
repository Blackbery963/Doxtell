import { useEffect, useState, useCallback, lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { useAuth } from "./context/Auth.context";


// Eagerly loaded (needed immediately on first paint)
import Preloader from "./components/common/Preloader";
import RouteErrorBoundary from "./components/common/RouteErrorBoundary";
import ConnectionStatus from "./components/common/ConnectionStatus";
import ProtectedRoute from "./middleware/ProtectedRoute.middleware";
import Home from "./pages/Home/Home";

// Lazy-loaded pages (split into separate chunks by Vite)
const Signup = lazy(() => import("./pages/Auth/Signup"));
const Login = lazy(() => import("./pages/Auth/Login"));
const EmailVerification = lazy(() => import("./pages/Auth/EmailVerification"));
const ResetPassword = lazy(() => import("./pages/Auth/ResetPassword"));
const ForgotPassword = lazy(() => import("./pages/Auth/ForgotPassword"));
const Enable2FA = lazy(() => import("./pages/Auth/2fa/Enable2FA"));

const Profile = lazy(() => import("./pages/Profile/Profile"));
const EditProfile = lazy(() => import("./pages/Profile/EditProfile"));
const Dashboard = lazy(() => import("./features/dashboard/Dashboard"));
const Upload = lazy(() => import("./pages/Upload/Upload"));
const Settings = lazy(() => import("./pages/Settings/Settings"));

const FAQs = lazy(() => import("./pages/Legal/FAQs"));
const Help = lazy(() => import("./pages/Legal/Help"));
const TermsAndConditions = lazy(() => import("./pages/Legal/TermsAndConditions"));
const CookiePolicy = lazy(() => import("./pages/Legal/Cookies"));
const SecurityPolicy = lazy(() => import("./pages/Legal/ScurityPolicy"));
const About = lazy(() => import("./pages/Legal/About"));
const FeedbackPage = lazy(() => import("./pages/Legal/Feedback"));

const SearchPage = lazy(() => import("./pages/Gallery/Gallery"));
const Saved = lazy(() => import("./pages/Save/SavedFiles"));
const ChatApp = lazy(() => import("./pages/Chat/Chat"));
const JournalPage = lazy(() => import("./pages/Moments/Moments"));
const CreateJournal = lazy(() => import("./pages/Moments/CreateJournal"));
const Artist = lazy(() => import("./pages/Artist/Artist"));
const Community = lazy(() => import("./pages/Community/Community"));
const CreateCommunityPage = lazy(() => import("./pages/Community/CreateCommunity"));
const CommunityDashboard = lazy(() => import("./pages/Community/CommunityDashboard"));
const InsightHub = lazy(() => import("./pages/Insights/InsightHub"));
const CreateInsight = lazy(() => import("./pages/Insights/CreateInsight"));

const StorePage = lazy(() => import("./pages/Store/Store"));
const OrderDashboard = lazy(() => import("./pages/OrderDashboard/OrderDashboard"));
const NotificationsPage = lazy(() => import("./pages/Notification/Notification"));
const CartDashboard = lazy(() => import("./pages/CartDashboard/CartDashboard"));

const MediaDetailsPage = lazy(() => import("./pages/SharedDetails/Media.detail"));
const SharedProfilePage = lazy(() => import("./pages/SharedDetails/Profile.detail"));
const InstallApp = lazy(() => import("./pages/AppExperience/InstallApp"))
const WhatsNew = lazy(() => import("./pages/AppExperience/What'snew"))

// ─── Minimal fallback while a lazy chunk downloads ───────────────────────────
function RouteFallback() {
  return (
    <div className="fixed inset-x-0 top-0 z-40 h-[2px] overflow-hidden bg-zinc-200 dark:bg-zinc-800">
      <div className="h-full w-1/3 animate-pulse bg-zinc-900 dark:bg-zinc-100" />
    </div>
  );
}

// ─── Connection quality check ─────────────────────────────────────────────────
async function measureConnection() {
  if (!navigator.onLine) return "offline";

  try {
    const start = Date.now();
    await fetch(`https://www.gstatic.com/generate_204?_=${Date.now()}`, {
      method: "HEAD",
      mode: "no-cors",
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    const ms = Date.now() - start;
    if (ms > 2000) return "slow";
    return "online";
  } catch (error) {
    if (error.name === "AbortError" || error.name === "TimeoutError") {
      return "slow";
    }
    return navigator.onLine ? "slow" : "offline";
  }
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const { loading: authLoading } = useAuth();
  const [minTimeElapsed, setMinTimeElapsed] = useState(false);
  const [connStatus, setConnStatus] = useState("online");

  useEffect(() => {
    const timer = setTimeout(() => setMinTimeElapsed(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const showPreloader = authLoading || !minTimeElapsed;

  // Lock scroll only while the curtain is up
  useEffect(() => {
    document.body.style.overflow = showPreloader ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showPreloader]);

  const checkConnection = useCallback(async () => {
    if (!navigator.onLine) {
      setConnStatus("offline");
      return;
    }
    const quality = await measureConnection();
    setConnStatus(quality);
  }, []);

  useEffect(() => {
    checkConnection();

    const handleOnline = () => checkConnection();
    const handleOffline = () => setConnStatus("offline");

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    const poll = setInterval(checkConnection, 30_000);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      clearInterval(poll);
    };
  }, [checkConnection]);

  return (
    <>
      <AnimatePresence mode="wait">
        {showPreloader && <Preloader key="preloader" />}
      </AnimatePresence>

      <Router>
        <ConnectionStatus status={connStatus} onRetry={checkConnection} />
        <RouteErrorBoundary>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            {/* Public */}

            {/* Auth */}
            <Route path="/auth/signup" element={<Signup />} />
            <Route path="/auth/login" element={<Login />} />
            <Route path="/auth/email-verification" element={<EmailVerification />} />
            <Route path="/auth/forgot-password" element={<ForgotPassword />} />
            <Route path="/auth/reset-password" element={<ResetPassword />} />
            <Route path="/auth/2fa/enable2fa" element={<Enable2FA />} />

            <Route element={<ProtectedRoute />}>

            <Route path="/" element={<Home />} />

            {/* Legal & Info (public) */}
            <Route path="/about" element={<About />} />
            <Route path="/legal/faqs" element={<FAQs />} />
            <Route path="/legal/help" element={<Help />} />
            <Route path="/legal/terms" element={<TermsAndConditions />} />
            <Route path="/legal/privacy" element={<SecurityPolicy />} />
            <Route path="/legal/cookies" element={<CookiePolicy />} />
            <Route path="/legal/feedback" element={<FeedbackPage />} />

            {/* Shared links (public) */}
            <Route path="/share/media" element={<MediaDetailsPage />} />
            <Route path="/share/profile" element={<SharedProfilePage />} />

            {/* Protected */}
              <Route path="/profile" element={<Profile />} />
              <Route path="/profile/edit" element={<EditProfile />} />
              <Route path="/profile/dashboard" element={<Dashboard />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/upload" element={<Upload />} />

              <Route path="/chat" element={<ChatApp />} />
              <Route path="/gallery" element={<SearchPage />} />
              <Route path="/saved" element={<Saved />} />
              <Route path="/discover-artist" element={<Artist />} />

              <Route path="/moments" element={<JournalPage />} />
              <Route path="/moments/create" element={<CreateJournal />} />

              <Route path="/community" element={<Community />} />
              <Route path="/community/:id" element={<CommunityDashboard/>}/>
              <Route path="/community/create" element={<CreateCommunityPage />} />
              {/* <Route path="/community/dashboard" element={<CommunityDashboard />} /> */}

              <Route path="/insights/hub" element={<InsightHub />} />
              <Route path="/insights/create" element={<CreateInsight />} />

              <Route path="/artstore" element={<StorePage />} />
              <Route path="/order-dashboard" element={<OrderDashboard />} />
              <Route path="/notification" element={<NotificationsPage />} />
              <Route path="/cart" element={<CartDashboard />} />

              <Route path="/install" element={<InstallApp/>}/>
              <Route path="/whats-new" element={<WhatsNew/>}/>
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
        </RouteErrorBoundary>
      </Router>
    </>
  );
}