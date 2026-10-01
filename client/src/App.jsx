// // import { useEffect, useState, useCallback } from "react";
// // import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// // // Common
// // import Preloader from "./components/common/Preloader";
// // import OfflinePage from "./components/common/Offline";

// // // Pages
// // // import LandingPage from "./pages/Home/LandingPage";
// // import Home from "./pages/Home/Home"

// // // for authentication 
// // import Signup from "./pages/Auth/Signup";
// // import Login from "./pages/Auth/Login";
// // import EmailVerification from "./pages/Auth/EmailVerification";
// // import ResetPassword from "./pages/Auth/ResetPassword";
// // import ForgotPassword from "./pages/Auth/ForgotPassword";
// // import Enable2FA from "./pages/Auth/2fa/Enable2FA";

// // // important pages
// // import Profile from "./pages/Profile/Profile";
// // import EditProfile from "./pages/Profile/EditProfile";

// // //features related pages
// // import Dashboard from "./features/dashboard/pages/Dashboard";
// // import StudioManager from "./features/studio/pages/StudioManager";

// // import Upload from "./pages/Upload/Upload";
// // import Settings from "./pages/Settings/Settings";

// // // legal pages
// // import FAQs from "./pages/Legal/FAQs";
// // import Help from "./pages/Legal/Help";
// // import TermsAndConditions from "./pages/Legal/TermsAndConditions";
// // import CookiePolicy from "./pages/Legal/Cookies";
// // import SecurityPolicy from "./pages/Legal/ScurityPolicy";
// // import About from "./pages/Legal/About";

// // import ProtectedRoute from "./middleware/ProtectedRoute.middleware";

// // import SearchPage from "./pages/Search/Search";
// // import GalleryPage from "./pages/Gallery/Gallery";
// // import Saved from "./pages/Save/SavedFiles";
// // import { ImageOff } from "lucide-react";
// // import FeedbackPage from "./pages/Legal/Feedback";
// // import MiniChatBar from "./pages/Chat/MiniChatBar";
// // import ChatApp from "./pages/Chat/Chat";
// // import JournalPage from "./pages/Journal/Journal";
// // import CreateJournal from "./pages/Journal/CreateJournal";
// // import Artist from "./pages/Artist/Artist";
// // import CreateCommunityPage from "./pages/Community/CreateCommunity";
// // import Community from "./pages/Community/Community";
// // import CommunityDashboard from "./pages/Community/CommunityDashboard";
// // import StorePage from "./pages/Store/Store";
// // import OrderDashboard from "./pages/OrderDashboard/OrderDashboard";
// // import NotificationsPage from "./pages/Notification/Notification";
// // import CartDashboard from "./pages/CartDashboard/CartDashboard";
// // import CommunityHub from "./pages/Community/CommunityHub";
// // import InsightHub from "./pages/Insights/InsightHub"
// // import CreateInsight from "./pages/Insights/CreateInsight"
// // import MediaDetailsPage from "./pages/mediaDetails/MediaDetailPage";

// // // ─── Connection quality check ─────────────────────────────────────────────────
// // // Pings a tiny resource and measures round-trip time.
// // // Returns: "online" | "slow" | "offline"
// // async function measureConnection() {
// //   try {
// //     const start = Date.now();

// //     // Cache-busted tiny fetch — won't hit your own server at all
// //     await fetch(`https://www.gstatic.com/generate_204?_=${Date.now()}`, {
// //       method: "HEAD",
// //       mode: "no-cors",
// //       cache: "no-store",
// //       signal: AbortSignal.timeout(5000), // give up after 5 s
// //     });

// //     const ms = Date.now() - start;
// //     if (ms > 2000) return "slow";   // reachable but painfully slow
// //     return "online";
// //   } catch {
// //     return "offline";
// //   }
// // }

// // // ─── App ──────────────────────────────────────────────────────────────────────
// // export default function App() {
// //   const [isLoading, setIsLoading] = useState(true);

// //   // "online" | "slow" | "offline"
// //   const [connStatus, setConnStatus] = useState("online");

// //   // ── Initial preloader (2 s) ──────────────────────────────────────────────
// //   useEffect(() => {
// //     const timer = setTimeout(() => setIsLoading(false), 2000);
// //     return () => clearTimeout(timer);
// //   }, []);

// //   // ── Connection detection ─────────────────────────────────────────────────
// //   const checkConnection = useCallback(async () => {
// //     // navigator.onLine is unreliable (stays true on captive portals / airplane
// //     // mode on some OSes), so we always follow up with a real ping.
// //     if (!navigator.onLine) {
// //       setConnStatus("offline");
// //       return;
// //     }
// //     const quality = await measureConnection();
// //     setConnStatus(quality);
// //   }, []);

// //   useEffect(() => {
// //     // Run once on mount
// //     // checkConnection();

// //     // Browser online/offline events
// //     const handleOnline  = () => checkConnection(); // re-ping, don't trust the event alone
// //     const handleOffline = () => setConnStatus("offline");

// //     window.addEventListener("online",  handleOnline);
// //     window.addEventListener("offline", handleOffline);

// //     // Poll every 30 s to catch slow / flaky connections between events
// //     const poll = setInterval(checkConnection, 30_000);

// //     return () => {
// //       window.removeEventListener("online",  handleOnline);
// //       window.removeEventListener("offline", handleOffline);
// //       clearInterval(poll);
// //     };
// //   }, [checkConnection]);

// //   // ── Render gates ─────────────────────────────────────────────────────────

// //   // 1. Always show preloader first (before any network check matters)
// //   if (isLoading) return <Preloader />;

// //   // 2. Offline or airplane mode → full offline page
// //   if (connStatus === "offline") return <OfflinePage status="offline" onRetry={checkConnection} />;

// //   // 3. Slow connection → same offline page but with "slow" variant
// //   //    (OfflinePage should handle the `status` prop to show the right message)
// //   if (connStatus === "slow") return <OfflinePage status="slow" onRetry={checkConnection} />;

// //   // 4. Normal — render the app
// //   return (
// //     <Router>
// //       <Routes>
// //         <Route path="/"                          element={<Home />} />
        
//         // {/* Auth */}

//         // <Route path="/auth/signup"               element={<Signup />} />
//         // <Route path="/auth/login"                element={<Login />} />
//         // <Route path="/auth/email-verification"   element={<EmailVerification />} />
//         // <Route path="/auth/reset-password"       element={<ResetPassword />} />
//         // <Route path="/auth/forgot-password"      element={<ForgotPassword />} />
//         // <Route path="/auth/2fa/enable2fa"        element={<Enable2FA />} />


//         // < Route element = {<ProtectedRoute/>}>
//         // {/* App */}
//         // <Route path="/profile"                   element={<Profile />} />
//         // <Route path="/profile/edit"              element={<EditProfile />} />
       
//         // <Route path="/feature/dashboard"         element={<Dashboard/>}/>
//         // <Route path="/feature/studio-manager"    element={<StudioManager/>}/>



//         // <Route path="/settings"                  element={<Settings />} />
//         // <Route path="/upload"                    element={<Upload />} />

//         // {/* Legal */}
//         // <Route path="/about"                     element={<About />} />
//         // <Route path="/legal/faqs"                element={<FAQs />} />
//         // <Route path="/legal/help"                element={<Help />} />
//         // <Route path="/legal/terms"               element={<TermsAndConditions />} />
//         // <Route path="/legal/privacy"             element={<SecurityPolicy />} />
//         // <Route path="/legal/cookies"             element={<CookiePolicy />} />
//         // <Route path="/legal/feedback"            element={<FeedbackPage/>}/>

//         // {/* Chat and chat bar routes */}
//         // <Route path="/chat"                      element={<ChatApp/>}/>

//         // {/* Search Pages  */}
//         // <Route path="/search"                    element={<SearchPage/>}/>

//         // {/* Gallery Page */}
//         // <Route path="/gallery"                   element={<GalleryPage/>}/>

//         // {/* Saved page */}
//         // <Route path="/saved"                     element={<Saved />} />

//         // {/* Finding user according to your interest */}
//         // <Route path="/discover-artist"           element={<Artist/>}/>

//         // {/* for the diaries or journals  */}
//         // <Route path="/journal"                   element={<JournalPage/>}/>
//         // <Route path="/journal/create"            element={<CreateJournal/>}/>



//         // {/* For community related routes  */}
//         // <Route path="/community"                element={<Community/>}/>
//         // <Route path="/community/create"         element={<CreateCommunityPage/>}/>
//         // <Route path="/community/dashboard"      element={<CommunityDashboard/>}/>
//         // <Route path="/community/hub"            element={<CommunityHub/>}/>


//         // <Route path="/insights/hub"             element={<InsightHub/>}/>
//         // <Route path="/insights/create"          element={<CreateInsight/>}/>
//         // {/* for store page */}
//         // <Route path="/artstore"                 element={<StorePage/>}/>
//         // <Route path="/order-dashboard"          element={<OrderDashboard/>}/>
//         // <Route path="/notification"             element={<NotificationsPage/>}/>
//         // <Route path="/cart-dashboard"           element={<CartDashboard/>}/>


//         // {/* for shared compoenets  */}
//         // <Route path="/share/media"             element={<MediaDetailsPage/>}/>
// //         </Route>

// //       </Routes>
// //     </Router>
// //   );
// // }





// import { useEffect, useState, useCallback } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// // Common
// import Preloader from "./components/common/Preloader";
// // import OfflinePage from "./components/common/Offline"; // No longer needed as a blocking page

// // Pages
// import Home from "./pages/Home/Home"

// // [ ... KEEP ALL YOUR OTHER IMPORTS EXACTLY AS THEY WERE ... ]\

// // for authentication 
// import Signup from "./pages/Auth/Signup";
// import Login from "./pages/Auth/Login";
// import EmailVerification from "./pages/Auth/EmailVerification";
// import ResetPassword from "./pages/Auth/ResetPassword";
// import ForgotPassword from "./pages/Auth/ForgotPassword";
// import Enable2FA from "./pages/Auth/2fa/Enable2FA";

// // important pages
// import Profile from "./pages/Profile/Profile";
// import EditProfile from "./pages/Profile/EditProfile";

// //features related pages
// import Dashboard from "./features/dashboard/pages/Dashboard";
// import StudioManager from "./features/studio/pages/StudioManager";

// import Upload from "./pages/Upload/Upload";
// import Settings from "./pages/Settings/Settings";

// // legal pages
// import FAQs from "./pages/Legal/FAQs";
// import Help from "./pages/Legal/Help";
// import TermsAndConditions from "./pages/Legal/TermsAndConditions";
// import CookiePolicy from "./pages/Legal/Cookies";
// import SecurityPolicy from "./pages/Legal/ScurityPolicy";
// import About from "./pages/Legal/About";

// import ProtectedRoute from "./middleware/ProtectedRoute.middleware";

// import SearchPage from "./pages/Search/Search";
// import GalleryPage from "./pages/Gallery/Gallery";
// import Saved from "./pages/Save/SavedFiles";
// import { ImageOff } from "lucide-react";
// import FeedbackPage from "./pages/Legal/Feedback";
// import MiniChatBar from "./pages/Chat/MiniChatBar";
// import ChatApp from "./pages/Chat/Chat";
// import JournalPage from "./pages/Journal/Journal";
// import CreateJournal from "./pages/Journal/CreateJournal";
// import Artist from "./pages/Artist/Artist";
// import CreateCommunityPage from "./pages/Community/CreateCommunity";
// import Community from "./pages/Community/Community";
// import CommunityDashboard from "./pages/Community/CommunityDashboard";
// import StorePage from "./pages/Store/Store";
// import OrderDashboard from "./pages/OrderDashboard/OrderDashboard";
// import NotificationsPage from "./pages/Notification/Notification";
// import CartDashboard from "./pages/CartDashboard/CartDashboard";
// import CommunityHub from "./pages/Community/CommunityHub";
// import InsightHub from "./pages/Insights/InsightHub"
// import CreateInsight from "./pages/Insights/CreateInsight"
// import MediaDetailsPage from "./pages/mediaDetails/MediaDetailPage";


// // ─── Connection quality check ─────────────────────────────────────────────────
// async function measureConnection() {
//   try {
//     const start = Date.now();
//     await fetch(`https://www.gstatic.com/generate_204?_=${Date.now()}`, {
//       method: "HEAD",
//       mode: "no-cors",
//       cache: "no-store",
//       signal: AbortSignal.timeout(5000), 
//     });

//     const ms = Date.now() - start;
//     if (ms > 2000) return "slow";   
//     return "online";
//   } catch {
//     return "offline";
//   }
// }

// // ─── App ──────────────────────────────────────────────────────────────────────
// export default function App() {
//   const [isLoading, setIsLoading] = useState(true);
//   const [connStatus, setConnStatus] = useState("online");

//   useEffect(() => {
//     const timer = setTimeout(() => setIsLoading(false), 2000);
//     return () => clearTimeout(timer);
//   }, []);

//   const checkConnection = useCallback(async () => {
//     if (!navigator.onLine) {
//       setConnStatus("offline");
//       return;
//     }
//     const quality = await measureConnection();
//     setConnStatus(quality);
//   }, []);

//   useEffect(() => {
//     // Run once on mount
//     checkConnection();

//     const handleOnline  = () => checkConnection(); 
//     const handleOffline = () => setConnStatus("offline");

//     window.addEventListener("online",  handleOnline);
//     window.addEventListener("offline", handleOffline);

//     const poll = setInterval(checkConnection, 30_000);

//     return () => {
//       window.removeEventListener("online",  handleOnline);
//       window.removeEventListener("offline", handleOffline);
//       clearInterval(poll);
//     };
//   }, [checkConnection]);

//   // 1. Always show preloader first
//   if (isLoading) return <Preloader />;

//   // 2. Render the app with a floating network status banner
//   return (
//     <>
//       {/* Non-intrusive Network Status Toast */}
//       {connStatus !== "online" && (
//         <div style={{
//           width: "92%",
//           position: "fixed",
//           top: "20px",
//           left: "50%",
//           transform: "translateX(-50%)",
//           zIndex: 9999,
//           backgroundColor: connStatus === "offline" ? "#ef4444" : "#f59e0b", // Red for offline, Amber for slow
//           color: "#fff",
//           padding: "12px 24px",
//           borderRadius: "8px",
//           boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
//           fontWeight: "500",
//           fontSize: "14px",
//           display: "flex",
//           alignItems: "center",
//           gap: "10px",
//           transition: "all 0.3s ease-in-out"
//         }}>
//           {connStatus === "offline" ? (
//             <span><strong>No internet!</strong> You've gone off the grid. We'll hold down the fort until you return.</span>
//           ) : (
//             <span><strong>Slow connection.</strong> Things might take a little longer to load. Hang tight!</span>
//           )}
//         </div>
//       )}

//       {/* Main Routing */}
//       <Router>
//         <Routes>
//           <Route path="/" element={<Home />} />
          
//           {/* Auth */}
//           {/* [ ... KEEP ALL YOUR OTHER ROUTES EXACTLY AS THEY WERE ... ] */}

//         {/* Auth */}

//         <Route path="/auth/signup"               element={<Signup />} />
//         <Route path="/auth/login"                element={<Login />} />
//         <Route path="/auth/email-verification"   element={<EmailVerification />} />
//         <Route path="/auth/reset-password"       element={<ResetPassword />} />
//         <Route path="/auth/forgot-password"      element={<ForgotPassword />} />
//         <Route path="/auth/2fa/enable2fa"        element={<Enable2FA />} />


//         < Route element = {<ProtectedRoute/>}>
//         {/* App */}
//         <Route path="/profile"                   element={<Profile />} />
//         <Route path="/profile/edit"              element={<EditProfile />} />
       
//         <Route path="/feature/dashboard"         element={<Dashboard/>}/>
//         <Route path="/feature/studio-manager"    element={<StudioManager/>}/>



//         <Route path="/settings"                  element={<Settings />} />
//         <Route path="/upload"                    element={<Upload />} />

//         {/* Legal */}
//         <Route path="/about"                     element={<About />} />
//         <Route path="/legal/faqs"                element={<FAQs />} />
//         <Route path="/legal/help"                element={<Help />} />
//         <Route path="/legal/terms"               element={<TermsAndConditions />} />
//         <Route path="/legal/privacy"             element={<SecurityPolicy />} />
//         <Route path="/legal/cookies"             element={<CookiePolicy />} />
//         <Route path="/legal/feedback"            element={<FeedbackPage/>}/>

//         {/* Chat and chat bar routes */}
//         <Route path="/chat"                      element={<ChatApp/>}/>

//         {/* Search Pages  */}
//         <Route path="/search"                    element={<SearchPage/>}/>

//         {/* Gallery Page */}
//         <Route path="/gallery"                   element={<GalleryPage/>}/>

//         {/* Saved page */}
//         <Route path="/saved"                     element={<Saved />} />

//         {/* Finding user according to your interest */}
//         <Route path="/discover-artist"           element={<Artist/>}/>

//         {/* for the diaries or journals  */}
//         <Route path="/journal"                   element={<JournalPage/>}/>
//         <Route path="/journal/create"            element={<CreateJournal/>}/>



//         {/* For community related routes  */}
//         <Route path="/community"                element={<Community/>}/>
//         <Route path="/community/create"         element={<CreateCommunityPage/>}/>
//         <Route path="/community/dashboard"      element={<CommunityDashboard/>}/>
//         <Route path="/community/hub"            element={<CommunityHub/>}/>


//         <Route path="/insights/hub"             element={<InsightHub/>}/>
//         <Route path="/insights/create"          element={<CreateInsight/>}/>
//         {/* for store page */}
//         <Route path="/artstore"                 element={<StorePage/>}/>
//         <Route path="/order-dashboard"          element={<OrderDashboard/>}/>
//         <Route path="/notification"             element={<NotificationsPage/>}/>
//         <Route path="/cart-dashboard"           element={<CartDashboard/>}/>


//         {/* for shared compoenets  */}
//         <Route path="/share/media"             element={<MediaDetailsPage/>}/>
//         </Route>
//         </Routes>
//       </Router>
//     </>
//   );
// }



import { useEffect, useState, useCallback } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Common
import Preloader from "./components/common/Preloader";
import ConnectionStatus from "./components/common/ConnectionStatus";

// Pages
import Home from "./pages/Home/Home"

// for authentication
import Signup from "./pages/Auth/Signup";
import Login from "./pages/Auth/Login";
import EmailVerification from "./pages/Auth/EmailVerification";
import ResetPassword from "./pages/Auth/ResetPassword";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import Enable2FA from "./pages/Auth/2fa/Enable2FA";

// important pages
import Profile from "./pages/Profile/Profile";
import EditProfile from "./pages/Profile/EditProfile";

//features related pages
import Dashboard from "./features/dashboard/pages/Dashboard";
import StudioManager from "./features/studio/pages/StudioManager";

import Upload from "./pages/Upload/Upload";
import Settings from "./pages/Settings/Settings";

// legal pages
import FAQs from "./pages/Legal/FAQs";
import Help from "./pages/Legal/Help";
import TermsAndConditions from "./pages/Legal/TermsAndConditions";
import CookiePolicy from "./pages/Legal/Cookies";
import SecurityPolicy from "./pages/Legal/ScurityPolicy";
import About from "./pages/Legal/About";

import ProtectedRoute from "./middleware/ProtectedRoute.middleware";

import SearchPage from "./pages/Search/Search";
import GalleryPage from "./pages/Gallery/Gallery";
import Saved from "./pages/Save/SavedFiles";
import FeedbackPage from "./pages/Legal/Feedback";
import ChatApp from "./pages/Chat/Chat";
import JournalPage from "./pages/Journal/Journal";
import CreateJournal from "./pages/Journal/CreateJournal";
import Artist from "./pages/Artist/Artist";
import CreateCommunityPage from "./pages/Community/CreateCommunity";
import Community from "./pages/Community/Community";
import CommunityDashboard from "./pages/Community/CommunityDashboard";
import StorePage from "./pages/Store/Store";
import OrderDashboard from "./pages/OrderDashboard/OrderDashboard";
import NotificationsPage from "./pages/Notification/Notification";
import CartDashboard from "./pages/CartDashboard/CartDashboard";
import CommunityHub from "./pages/Community/CommunityHub";
import InsightHub from "./pages/Insights/InsightHub"
import CreateInsight from "./pages/Insights/CreateInsight"
import MediaDetailsPage from "./pages/mediaDetails/MediaDetailPage";

// ─── Connection quality check ─────────────────────────────────────────────────
// async function measureConnection() {
//   try {
//     const start = Date.now();
//     await fetch(`https://www.gstatic.com/generate_204?_=${Date.now()}`, {
//       method: "HEAD",
//       mode: "no-cors",
//       cache: "no-store",
//       signal: AbortSignal.timeout(5000),
//     });
//     const ms = Date.now() - start;
//     if (ms > 2000) return "slow";
//     return "online";
//   } catch {
//     return "offline";
//   }
// }

// ─── Connection quality check ─────────────────────────────────────────────────
async function measureConnection() {
  // If the browser OS specifically knows there is no network, trust it immediately.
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
    // If the 5-second timeout was triggered, it throws a TimeoutError/AbortError.
    // This means the internet exists, but it's just too slow to finish in 5 seconds.
    if (error.name === 'AbortError' || error.name === 'TimeoutError') {
      return "slow";
    }

    // For any other network failure (e.g., DNS error, firewall blocking the ping),
    // fallback to your requested rule: if navigator.onLine is true, assume it's just "slow".
    return navigator.onLine ? "slow" : "offline";
  }
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [connStatus, setConnStatus] = useState("online");

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const checkConnection = useCallback(async () => {
    if (!navigator.onLine) {
      setConnStatus("offline");
      return;
    }
    const quality = await measureConnection();
    setConnStatus(quality);
  }, []);

  useEffect(() => {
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

  // Only the preloader still blocks the whole page — connection issues no
  // longer do. They surface as a banner/toast that sits on top of whatever
  // the user is already looking at.
  if (isLoading) return <Preloader />;

  return (
    <Router>
      <ConnectionStatus status={connStatus} onRetry={checkConnection} />

      <Routes>
        <Route path="/"                          element={<Home />} />

        {/* Auth */}
        <Route path="/auth/signup"               element={<Signup />} />
        <Route path="/auth/login"                element={<Login />} />
        <Route path="/auth/email-verification"   element={<EmailVerification />} />
        <Route path="/auth/reset-password"       element={<ResetPassword />} />
        <Route path="/auth/forgot-password"      element={<ForgotPassword />} />
        <Route path="/auth/2fa/enable2fa"        element={<Enable2FA />} />

        <Route element={<ProtectedRoute />}>
          {/* App */}
          <Route path="/profile"                   element={<Profile />} />
          <Route path="/profile/edit"              element={<EditProfile />} />

          <Route path="/feature/dashboard"         element={<Dashboard />} />
          <Route path="/feature/studio-manager"    element={<StudioManager />} />

          <Route path="/settings"                  element={<Settings />} />
          <Route path="/upload"                    element={<Upload />} />

          {/* Legal */}
          <Route path="/about"                     element={<About />} />
          <Route path="/legal/faqs"                element={<FAQs />} />
          <Route path="/legal/help"                element={<Help />} />
          <Route path="/legal/terms"               element={<TermsAndConditions />} />
          <Route path="/legal/privacy"             element={<SecurityPolicy />} />
          <Route path="/legal/cookies"             element={<CookiePolicy />} />
          <Route path="/legal/feedback"            element={<FeedbackPage />} />

          {/* Chat */}
          <Route path="/chat"                      element={<ChatApp />} />

          {/* Search */}
          <Route path="/search"                    element={<SearchPage />} />

          {/* Gallery */}
          <Route path="/gallery"                   element={<GalleryPage />} />

          {/* Saved */}
          <Route path="/saved"                     element={<Saved />} />

          {/* Discover */}
          <Route path="/discover-artist"           element={<Artist />} />

          {/* Journals */}
          <Route path="/journal"                   element={<JournalPage />} />
          <Route path="/journal/create"            element={<CreateJournal />} />

          {/* Community */}
          <Route path="/community"                 element={<Community />} />
          <Route path="/community/create"          element={<CreateCommunityPage />} />
          <Route path="/community/dashboard"       element={<CommunityDashboard />} />
          <Route path="/community/hub"             element={<CommunityHub />} />

          <Route path="/insights/hub"              element={<InsightHub />} />
          <Route path="/insights/create"           element={<CreateInsight />} />

          {/* Store */}
          <Route path="/artstore"                  element={<StorePage />} />
          <Route path="/order-dashboard"           element={<OrderDashboard />} />
          <Route path="/notification"              element={<NotificationsPage />} />
          <Route path="/cart-dashboard"            element={<CartDashboard />} />

          {/* Shared components */}
          <Route path="/share/media"               element={<MediaDetailsPage />} />
        </Route>
      </Routes>
    </Router>
  );
}