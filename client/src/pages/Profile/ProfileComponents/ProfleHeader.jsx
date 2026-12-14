import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LogOut, 
  MoreVertical,
  Settings,
  ChartColumnIncreasing,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { toast, Toaster } from 'sonner';
import axios from 'axios';
import LogoutModel from '../../../components/models/model.logout';
import { getProfileInfo } from '../../../service/profile.service';
import BrandLogo from '../../../components/common/BrandLogo';

const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const ProfileHeader = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState(null);

  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const toggleDropdown = () => setIsDropdownOpen(prev => !prev);

  useEffect(() => {
    const getProfile = async () => {
      try {
        const profile = await getProfileInfo();
        setUser(profile.user);
      } catch (error) {
        console.error("Failed to load profile info.", error);
      }
    };
    getProfile();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogoutConfirm = async () => {
    setIsLoggingOut(true);
    try {
      await axios.post(
        `${API_URL}/api/auth/logout`,
        {},
        { withCredentials: true }
      );

      toast.success("Logged out successfully 👋. See you soon");

      setTimeout(() => {
        setIsLogoutModalOpen(false);
        navigate("/auth/login");
      }, 600);

    } catch (error) {
      toast.error("Failed to log out. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <>
      <Toaster richColors theme='system' position='top-center'/>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 h-16 
        bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl 
        transition-all duration-300 border-b
        ${isScrolled 
          ? "border-zinc-200/50 dark:border-zinc-800/50 shadow-sm" 
          : "border-transparent"}`}
      >
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          
          {/* LOGO */}
          <BrandLogo/>

          {/* PROFILE MENU */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={toggleDropdown}
              className={`p-2 rounded-full transition-all duration-300 ${
                isDropdownOpen
                  ? "bg-zinc-100 dark:bg-zinc-800"
                  : "bg-transparent hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50"
              }`}
            >
              {isDropdownOpen ? <ChevronUp/> : <ChevronDown/>}
            </button>

            {/* DROPDOWN */}
            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute right-0 mt-3 w-72 rounded-2xl overflow-hidden
                    bg-white dark:bg-zinc-900 
                    border border-zinc-200 dark:border-zinc-800 
                    shadow-xl dark:shadow-[0_8px_30px_rgb(0,0,0,0.5)]"
                >
                  {/* User Info Section */}
                  <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full overflow-hidden border border-zinc-200 dark:border-zinc-700 shadow-sm shrink-0 bg-white">
                      <img 
                        src={user?.avatar || "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&q=80"} 
                        alt="User" 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <div className="overflow-hidden">
                      <p className="font-semibold text-zinc-900 dark:text-zinc-100 truncate font-Quicksand">
                        {user?.username || "Loading..."}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                        {user?.email || "..."}
                      </p>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="p-2 space-y-1 bg-white dark:bg-zinc-900">
                    <DropdownItem 
                      to="/profile/dashboard" 
                      icon={ChartColumnIncreasing} 
                      label="Dashboard" 
                      close={() => setIsDropdownOpen(false)} 
                    />
                    <DropdownItem 
                      to="/settings" 
                      icon={Settings} 
                      label="Settings" 
                      close={() => setIsDropdownOpen(false)} 
                    />
                  </div>

                  {/* Logout Section */}
                  <div className="p-2 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50">
                    <button
                      onClick={() => {
                        setIsDropdownOpen(false);
                        setIsLogoutModalOpen(true);
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200 group"
                    >
                      <LogOut size={16} className="transition-transform group-hover:-translate-x-1" />
                      Log Out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      <LogoutModel
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleLogoutConfirm}
        isLoading={isLoggingOut}
      />
    </>
  );
};

// --- Refined Dropdown Item ---
const DropdownItem = ({ to, icon: Icon, label, close }) => (
  <Link to={to} onClick={close} className="block">
    <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-700 transition-all duration-200 group hover:translate-x-1">
      <Icon size={16} className="text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-800 dark:group-hover:text-zinc-200 transition-colors" />
      {label}
    </div>
  </Link>
);

export default ProfileHeader;