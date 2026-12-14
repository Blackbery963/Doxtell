// MobileNav.jsx
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Plus,
  UsersCollaboration,
  ListFilter,
  Flame,
  Moon,
  Sun,
  ChevronRight,
  LogOut,
} from "lucide-react";

import { spring, glassShell, glassSurface, activeItem, hoverItem, divider } from "./Glass";
import { BRAND, MAIN_NAV_ITEMS, FEATURE_ITEMS, BOTTOM_ITEMS } from "./Sidebar";

const MobileNav = ({ activeId, onSelect, onOpenLogout, chatCount = 0 }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== "undefined"
      ? document.documentElement.classList.contains("dark")
      : false
  );

  // Close drawer on Escape & lock background scroll when open
  useEffect(() => {
    if (!drawerOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const toggleDarkMode = () => {
    const next = !isDark;

    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };
  const drawerGridItems = [...MAIN_NAV_ITEMS.slice(2), ...FEATURE_ITEMS];

  return (
    <>
      {/* ── FLOATING BOTTOM DOCK ───────────────────────────────────────────── */}
      <nav
        aria-label="Mobile navigation"
        className="
          lg:hidden fixed bottom-3 inset-x-0 mx-auto z-40
          w-[92%] max-w-[410px] h-[60px]
          flex items-center justify-between px-2 rounded-full
        "
      >
        <div className={`absolute inset-0 rounded-full ${glassShell}`} />

        {/* First two primary tabs */}
        {MAIN_NAV_ITEMS.slice(0, 2).map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;
          return (
            <Link
              key={item.id}
              to={item.path}
              onClick={() => onSelect(item.id)}
              className="relative z-10 flex-1 flex flex-col items-center justify-center h-full gap-0.5 select-none"
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-tab-dot"
                  transition={{ type: "spring", stiffness: 450, damping: 30 }}
                  className="absolute top-1.5 w-4 h-0.5 rounded-full bg-zinc-900 dark:bg-white"
                />
              )}
              <Icon
                size={19}
                strokeWidth={isActive ? 2.4 : 1.8}
                className={`transition-colors duration-200 ${
                  isActive ? "text-zinc-900 dark:text-white" : "text-zinc-500 dark:text-zinc-400"
                }`}
              />
              <span
                className={`text-[10.5px] font-bold tracking-tight transition-colors duration-200 ${
                  isActive ? "text-zinc-900 dark:text-white" : "text-zinc-500 dark:text-zinc-400"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}

        {/* Center Create Orb */}
        <Link
          to="/upload"
          onClick={() => onSelect("create")}
          aria-label="Create post"
          className="relative z-10 flex-1 flex items-center justify-center h-full"
        >
          <motion.div
            animate={{
              boxShadow: [
                "0 2px 8px rgba(101, 0, 11, 0.25)",
                `0 2px 14px ${BRAND.maroonGlow}`,
                "0 2px 8px rgba(101, 0, 11, 0.25)",
              ],
            }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            whileTap={{ scale: 0.9 }}
            style={{ backgroundColor: BRAND.maroon }}
            className="w-10 h-10 rounded-full flex items-center justify-center text-white"
          >
            <Plus size={20} strokeWidth={2.5} />
          </motion.div>
        </Link>

        {/* Chat Tab */}
        <Link
          to="/chat"
          onClick={() => onSelect("chat")}
          className="relative z-10 flex-1 flex flex-col items-center justify-center h-full gap-0.5 select-none"
        >
          {activeId === "chat" && (
            <motion.span
              layoutId="mobile-tab-dot"
              transition={{ type: "spring", stiffness: 450, damping: 30 }}
              className="absolute top-1.5 w-4 h-0.5 rounded-full bg-zinc-900 dark:bg-white"
            />
          )}
          <div className="relative flex items-center justify-center">
            <UsersCollaboration
              size={19}
              strokeWidth={activeId === "chat" ? 2.4 : 1.8}
              className={`transition-colors duration-200 ${
                activeId === "chat"
                  ? "text-zinc-900 dark:text-white"
                  : "text-zinc-500 dark:text-zinc-400"
              }`}
            />
            {chatCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-[16px] px-1 bg-red-900 text-white text-[9.5px] font-bold rounded-full flex items-center justify-center leading-none border border-white dark:border-zinc-950">
                {chatCount > 99 ? "99+" : chatCount}
              </span>
            )}
          </div>
          <span
            className={`text-[10.5px] font-bold tracking-wide transition-colors duration-200 ${
              activeId === "chat"
                ? "text-zinc-900 dark:text-white"
                : "text-zinc-500 dark:text-zinc-400"
            }`}
          >
            Chat
          </span>
        </Link>

        {/* More Drawer Trigger */}
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="relative z-10 flex-1 flex flex-col items-center justify-center h-full gap-0.5 select-none cursor-pointer"
        >
          <ListFilter
            size={19}
            strokeWidth={1.8}
            className={`transition-colors rotate-180 duration-200 ${
              drawerOpen ? "text-zinc-900 dark:text-white" : "text-zinc-500 dark:text-zinc-400"
            }`}
          />
          <span
            className={`text-[10.5px] font-bold tracking-wide ${
              drawerOpen ? "text-zinc-900 dark:text-white" : "text-zinc-500 dark:text-zinc-400"
            }`}
          >
            More
          </span>
        </button>
      </nav>

      {/* ── SWIPEABLE DRAWER SHEET ─────────────────────────────────────────── */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-black/25 backdrop-blur-sm z-50 lg:hidden"
            />

            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={spring.entry}
              drag="y"
              dragConstraints={{ top: 0 }}
              dragElastic={0.18}
              onDragEnd={(_, info) => {
                if (info.offset.y > 85 || info.velocity.y > 500) {
                  setDrawerOpen(false);
                }
              }}
              className={`fixed bottom-0 inset-x-0 z-50 lg:hidden max-h-[82vh] flex flex-col rounded-t-[28px] ${glassShell}`}
            >
              {/* Drag Handle */}
              <div
                onClick={() => setDrawerOpen(false)}
                className="flex justify-center pt-3 pb-2 shrink-0 cursor-grab active:cursor-grabbing"
              >
                <div className="w-10 h-1 rounded-full bg-zinc-400/50 dark:bg-white/15" />
              </div>

              <div className="overflow-y-auto px-4 pt-1 pb-9 space-y-4">
                <div className="text-[12px] font-black uppercase font-Quicksand tracking-[0.18em] text-zinc-400 dark:text-zinc-500 px-1 flex items-center gap-2">
                  <Flame size={15} />
                  <span>All Features</span>
                </div>

                {/* 4-column grid prevents label squishing on narrower screens */}
                <div className="grid grid-cols-4 gap-3">
                  {drawerGridItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeId === item.id;
                    return (
                      <Link
                        key={item.id}
                        to={item.path}
                        onClick={() => {
                          onSelect(item.id);
                          setDrawerOpen(false);
                        }}
                        className="flex flex-col items-center gap-1.5 group"
                      >
                        <motion.div
                          whileTap={{ scale: 0.9 }}
                          className={`
                            w-12 h-12 rounded-[16px] flex items-center justify-center
                            transition-all duration-200
                            ${isActive ? activeItem : glassSurface}
                            group-hover:scale-105
                          `}
                        >
                          <Icon
                            size={20}
                            strokeWidth={isActive ? 2.4 : 1.8}
                            className={
                              isActive
                                ? "text-zinc-900 dark:text-white"
                                : "text-zinc-500 dark:text-zinc-400"
                            }
                          />
                        </motion.div>
                        <span
                          className={`text-[11px] font-bold text-center leading-tight ${
                            isActive
                              ? "text-zinc-900 dark:text-white"
                              : "text-zinc-500 dark:text-zinc-400"
                          }`}
                        >
                          {item.label}
                        </span>
                      </Link>
                    );
                  })}
                </div>

                <div className={divider} />

                {/* Utility Rows */}
                <div
                  className={`rounded-[18px] overflow-hidden divide-y divide-zinc-200/40 dark:divide-white/[0.05] ${glassSurface}`}
                >
                  {BOTTOM_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.id}
                        to={item.path}
                        onClick={() => setDrawerOpen(false)}
                        className={`flex items-center justify-between px-4 py-3.5 ${hoverItem} transition-colors duration-150 group`}
                      >
                        <div className="flex items-center gap-3.5 text-[13.5px] font-semibold text-zinc-700 dark:text-zinc-300">
                          <Icon
                            size={16}
                            strokeWidth={2}
                            className="text-zinc-500 dark:text-zinc-400"
                          />
                          {item.label}
                        </div>
                        <ChevronRight
                          size={14}
                          className="text-zinc-300 dark:text-zinc-600 group-hover:text-zinc-500 transition-colors"
                        />
                      </Link>
                    );
                  })}

                  {/* Working Dark Mode Switch */}
                  <button
                    type="button"
                    onClick={toggleDarkMode}
                    className="w-full flex items-center justify-between px-4 py-3.5 cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 text-[13.5px] font-semibold text-zinc-700 dark:text-zinc-300">
                      {isDark ? (
                        <Sun size={16} strokeWidth={2} className="text-zinc-400" />
                      ) : (
                        <Moon size={16} strokeWidth={2} className="text-zinc-500" />
                      )}
                      {isDark ? "Light Mode" : "Dark Mode"}
                    </div>

                    <div
                      className={`w-10 h-[22px] rounded-full p-0.5 transition-colors duration-300 flex items-center ${
                        isDark ? "bg-emerald-600/70 justify-end" : "bg-zinc-300/70 justify-start"
                      }`}
                    >
                      <motion.div
                        layout
                        transition={{ type: "spring", stiffness: 500, damping: 32 }}
                        className="w-[18px] h-[18px] bg-white rounded-full shadow-sm"
                      />
                    </div>
                  </button>

                  {/* Sign Out */}
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      onOpenLogout();
                    }}
                    className="w-full flex items-center gap-3.5 px-4 py-3.5 text-[13.5px] font-bold text-red-500 hover:bg-red-500/10 transition-colors duration-150 cursor-pointer"
                  >
                    <LogOut size={16} strokeWidth={2} />
                    Sign Out
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default MobileNav;

