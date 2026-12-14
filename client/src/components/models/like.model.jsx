import { useEffect, useRef, useState, useMemo } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, Search, Check } from "lucide-react";

// Tiny relative-time helper
function timeAgo(dateInput) {
  if (!dateInput) return "";
  const diff = Date.now() - new Date(dateInput).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d`;
  return new Date(dateInput).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export default function LikesModal({
  isOpen,
  onClose,
  title,
  likers = [],
  isLoading = false,
  currentUserId = null,
  onToggleFollow,
}) {
  const [query, setQuery] = useState("");
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const filtered = useMemo(() => {
    if (!query.trim()) return likers;
    const q = query.toLowerCase();
    return likers.filter(
      (u) => u.name?.toLowerCase().includes(q) || u.handle?.toLowerCase().includes(q)
    );
  }, [likers, query]);

  const modalVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring", bounce: 0.15, duration: 0.5 }
    },
    exit: { opacity: 0, y: 20, scale: 0.95, transition: { duration: 0.2 } }
  };

  const listVariants = {
    hidden: {},
    show: { transition: { staggerChildren: likers.length <= 15 ? 0.035 : 0, delayChildren: 0.05 } },
  };
  
  const rowVariants = { 
    hidden: { opacity: 0, y: 10, scale: 0.98 }, 
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", bounce: 0.3 } } 
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-0">
          
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-950/40 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[80vh] w-full max-w-[480px] flex-col overflow-hidden rounded-[24px] bg-white shadow-2xl dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-800/50"
          >
            {/* Close Button */}
            <button
              ref={closeBtnRef}
              onClick={onClose}
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 transition-colors hover:bg-zinc-200 hover:text-zinc-900 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700 dark:hover:text-zinc-100"
            >
              <X size={16} strokeWidth={2} />
            </button>

            {/* Header */}
            <div className="flex flex-col items-center pt-8 pb-5 px-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 dark:bg-red-500/10 text-[#b06060] mb-3 shadow-sm border border-red-100 dark:border-red-500/20">
                <Heart size={20} strokeWidth={1.8} style={{ fill: "currentColor" }} />
              </div>
              <h2 className="text-[18px] font-bold text-zinc-900 dark:text-zinc-100" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Likes
              </h2>
              <p className="mt-0.5 max-w-[85%] truncate text-center text-[13px] text-zinc-500 dark:text-zinc-400">
                {isLoading ? "Loading..." : `${likers.length.toLocaleString()} ${likers.length === 1 ? "person" : "people"} liked "${title}"`}
              </p>
            </div>

            {/* Gradient Divider */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-200 dark:via-zinc-800 to-transparent opacity-50" />

            {/* Search Bar */}
            {!isLoading && likers.length > 6 && (
              <div className="px-5 pt-4 pb-2">
                <div className="flex items-center gap-2.5 rounded-xl bg-zinc-100/80 dark:bg-zinc-900/80 px-3.5 py-2.5 border border-transparent focus-within:border-zinc-300 dark:focus-within:border-zinc-700 transition-colors">
                  <Search size={16} strokeWidth={2} className="text-zinc-400 dark:text-zinc-500" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search users..."
                    className="flex-1 bg-transparent text-[13.5px] text-zinc-900 dark:text-zinc-100 outline-none placeholder:text-zinc-400 dark:placeholder:text-zinc-500"
                    style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 500 }}
                  />
                </div>
              </div>
            )}

            {/* List Area */}
            <div className="flex-1 overflow-y-auto px-3 py-2 scrollbar-thin scrollbar-thumb-zinc-200 dark:scrollbar-thumb-zinc-800">
              {isLoading ? (
                Array(5).fill(0).map((_, i) => (
                  <div key={i} className="flex items-center gap-3 px-3 py-3">
                    <div className="h-10 w-10 shrink-0 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3.5 w-32 animate-pulse rounded-md bg-zinc-200 dark:bg-zinc-800" />
                      <div className="h-2.5 w-20 animate-pulse rounded-md bg-zinc-200 dark:bg-zinc-800" />
                    </div>
                    <div className="h-7 w-20 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800" />
                  </div>
                ))
              ) : filtered.length === 0 ? (
                <div className="flex flex-col items-center gap-3 px-6 py-12 text-center">
                  <Search size={24} strokeWidth={1.5} className="text-zinc-300 dark:text-zinc-700" />
                  <p className="text-[14px] text-zinc-500 dark:text-zinc-400" style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 500 }}>
                    {query ? "No users found" : "No likes yet"}
                  </p>
                </div>
              ) : (
                <motion.div variants={listVariants} initial="hidden" animate="show" className="pb-4">
                  {filtered.map((user) => {
                    const isSelf = user.id === currentUserId;
                    return (
                      <motion.div
                        key={user.id}
                        variants={rowVariants}
                        className="group flex items-center gap-3.5 rounded-2xl px-3 py-2.5 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900/60"
                      >
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="h-10 w-10 shrink-0 rounded-full border border-zinc-100 object-cover dark:border-zinc-800 shadow-sm"
                        />
                        
                        <div className="flex-1 flex flex-col justify-center overflow-hidden">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate text-[14px] font-bold text-zinc-900 dark:text-zinc-100 tracking-tight" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                              {user.name}
                            </span>
                            {isSelf && (
                              <span className="shrink-0 text-[11px] font-medium text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded-md">
                                You
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            {user.medium && (
                              <span className="truncate text-[12px] text-zinc-500 dark:text-zinc-400">
                                {user.medium}
                              </span>
                            )}
                            {user.medium && <span className="h-0.5 w-0.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />}
                            <span className="shrink-0 text-[11px] text-zinc-400 dark:text-zinc-500" style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 500 }}>
                              {timeAgo(user.likedAt)}
                            </span>
                          </div>
                        </div>

                        {!isSelf && onToggleFollow && (
                          <button
                            onClick={() => onToggleFollow(user.id)}
                            className={`shrink-0 rounded-full px-4 py-1.5 text-[12px] font-bold transition-all active:scale-95 ${
                              user.isFollowing
                                ? "bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                                : "bg-[#5C1A24] hover:bg-[#7a2330] text-white shadow-sm"
                            }`}
                            style={{ fontFamily: "'Quicksand', sans-serif" }}
                          >
                            {user.isFollowing ? (
                              <span className="flex items-center gap-1.5">
                                Following
                              </span>
                            ) : (
                              "Follow"
                            )}
                          </button>
                        )}
                      </motion.div>
                    );
                  })}
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}