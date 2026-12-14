// Sidebar.jsx
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Component,
  Shapes,
  Store,
  UserPlus,
  PlayingCardsFan,
  HeartHandshake,
  Radar,
  ChartColumnIncreasing,
  Bookmark,
  HelpCircle,
  Settings,
  
} from "lucide-react";
import axios from "axios";
import { toast, Toaster } from "sonner";

import DesktopSidebar from "./DesktopSidebar";
import MobileNav from "./MobileNav";
import LogoutModel from "../../../components/models/model.logout.jsx";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const BRAND = {
  maroon: "#65000B",
  maroonGlow: "rgba(101, 0, 11, 0.42)",
};

export const MAIN_NAV_ITEMS = [
  { id: "explore",  label: "For You",   icon: Component,       path: "/" },
  { id: "search",   label: "Gallery",   icon: Shapes,          path: "/gallery" },
  { id: "artstore", label: "Art Store", icon: Store,           path: "/artstore" },
  { id: "artist",   label: "Artist",    icon: UserPlus,        path: "/discover-artist" },
  { id: "diary",    label: "Moments",   icon: PlayingCardsFan, path: "/moments" },
];

export const FEATURE_ITEMS = [
  { id: "community", label: "Community", icon: HeartHandshake,        path: "/community" },
  { id: "insights",  label: "Insights",  icon: Radar,                 path: "/insights/hub" },
  { id: "dashboard", label: "Dashboard", icon: ChartColumnIncreasing, path: "/profile/dashboard" },
  { id: "save",      label: "Saved",     icon: Bookmark,              path: "/saved" },
];

export const BOTTOM_ITEMS = [
  { id: "help",     label: "Help",     icon: HelpCircle, path: "/legal/Help" },
  { id: "settings", label: "Settings", icon: Settings,   path: "/Settings" },
];

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [activeId, setActiveId] = useState("explore");
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [chatCount] = useState(0);

  // Sync active tab accurately across nested routes, /chat, and /upload
  useEffect(() => {
    const path = location.pathname.toLowerCase();

    if (path === "/chat" || path.startsWith("/chat/")) {
      setActiveId("chat");
      return;
    }
    if (path === "/upload" || path.startsWith("/upload/")) {
      setActiveId("create");
      return;
    }

    const allItems = [...MAIN_NAV_ITEMS, ...FEATURE_ITEMS, ...BOTTOM_ITEMS];
    const matched = allItems.find((item) => {
      if (item.path === "/") return path === "/";
      const target = item.path.toLowerCase();
      return path === target || path.startsWith(`${target}/`);
    });

    setActiveId(matched ? matched.id : "explore");
  }, [location.pathname]);

  const handleSignOut = async () => {
    setIsLoggingOut(true);
    try {
      await axios.post(`${BASE_URL}/api/auth/logout`, {}, { withCredentials: true });
      toast.success("Logged out successfully. See you soon.");
      setTimeout(() => {
        setIsLogoutModalOpen(false);
        navigate("/auth/login");
      }, 1000);
    } catch {
      toast.error("Failed to logout. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <>
      <Toaster richColors theme="system" position="top-center" />

      <DesktopSidebar
        activeId={activeId}
        onSelect={setActiveId}
        onOpenLogout={() => setIsLogoutModalOpen(true)}
        pathname={location.pathname}
      />

      <MobileNav
        activeId={activeId}
        onSelect={setActiveId}
        onOpenLogout={() => setIsLogoutModalOpen(true)}
        chatCount={chatCount}
      />

      <LogoutModel
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleSignOut}
        isLoading={isLoggingOut}
      />
    </>
  );
};

export default Sidebar;