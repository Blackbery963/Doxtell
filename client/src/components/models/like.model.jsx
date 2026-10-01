import { useEffect, useRef, useState, useMemo } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, Search, Check, Loader2 } from "lucide-react";

// tiny relative-time helper — avoids pulling in a date library for one line of text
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
  title,               // artwork title, echoes ShareModal
  likers = [],         // [{ id, name, handle, avatar, medium, likedAt, isFollowing }]
  isLoading = false,
  currentUserId = null,
  onToggleFollow,      // (userId) => void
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

  if (!isOpen) return null;

  const listVariants = {
    hidden: {},
    show: { transition: { staggerChildren: likers.length <= 15 ? 0.035 : 0, delayChildren: 0.08 } },
  };
  const rowVariants = { hidden: { opacity: 0, y: 4 }, show: { opacity: 1, y: 0 } };

  return createPortal(
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-sm"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, y: 10, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6, scale: 0.98 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex max-h-[80vh] w-full max-w-lg flex-col overflow-hidden rounded-[20px] border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        >
          <button
            ref={closeBtnRef}
            onClick={onClose}
            className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-zinc-500 backdrop-blur transition-colors hover:text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b06060] dark:bg-zinc-900/80 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>

          {/* ── seal / crest, echoes the send-button in ShareModal ── */}
          <div className="flex flex-col items-center pt-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#5C1A24] text-white shadow-[0_6px_16px_-4px_rgba(92,26,36,0.55)]">
              <Heart size={16} strokeWidth={1.8} style={{ fill: "white" }} />
            </div>

            <span
              className="mt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#b06060]"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Appreciated by
            </span>
            <h2
              className="mt-1 max-w-[85%] truncate text-center text-[16px] italic text-zinc-900 dark:text-zinc-100"
              style={{ fontFamily: "'Playfair Display', serif" }}
              title={title}
            >
              {title}
            </h2>
            <span
              className="mt-1 text-[11.5px] text-zinc-400 dark:text-zinc-600"
              style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 600 }}
            >
              {isLoading ? "—" : `${likers.length.toLocaleString()} ${likers.length === 1 ? "person" : "people"}`}
            </span>
          </div>

          {/* perforated divider, same device as ShareModal */}
          <div className="mx-6 mt-5 border-t border-dashed border-zinc-200 dark:border-zinc-800" />

          {/* search — only earns its place once the list is long enough to need it */}
          {!isLoading && likers.length > 6 && (
            <div className="mx-6 mb-1 mt-3 flex items-center gap-2 border-b border-zinc-200 pb-2 dark:border-zinc-800">
              <Search size={13} strokeWidth={1.6} className="text-zinc-400 dark:text-zinc-600" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Find someone…"
                className="flex-1 bg-transparent text-[13px] text-zinc-600 outline-none placeholder:text-zinc-300 dark:text-zinc-300 dark:placeholder:text-zinc-600"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              />
            </div>
          )}

          {/* ── guestbook entries ─────────────────────────────────── */}
          <div className="flex-1 overflow-y-auto px-3 py-2">
            {isLoading ? (
              Array(5)
                .fill(0)
                .map((_, i) => (
                  <div key={i} className="flex items-center gap-3 px-3 py-2.5">
                    <div className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-3 w-28 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
                      <div className="h-2.5 w-16 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
                    </div>
                  </div>
                ))
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center gap-2 px-6 py-10 text-center">
                <Heart size={20} strokeWidth={1.3} className="text-zinc-300 dark:text-zinc-700" />
                <p
                  className="text-[13px] italic text-zinc-500 dark:text-zinc-400"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {query ? "No one matches that search" : "No one has appreciated this piece yet"}
                </p>
                {!query && (
                  <p
                    className="text-[11.5px] text-zinc-400 dark:text-zinc-600"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    Be the first to like it
                  </p>
                )}
              </div>
            ) : (
              <motion.div variants={listVariants} initial="hidden" animate="show">
                {filtered.map((user) => {
                  const isSelf = user.id === currentUserId;
                  return (
                    <motion.div
                      key={user.id}
                      variants={rowVariants}
                      className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900/70"
                    >
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="h-9 w-9 shrink-0 rounded-full border border-zinc-200/80 object-cover dark:border-zinc-700/50"
                      />
                      <div className="flex-1 truncate leading-tight">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="truncate text-[13px] font-semibold text-zinc-900 dark:text-zinc-100"
                            style={{ fontFamily: "'Quicksand', sans-serif" }}
                          >
                            {user.name}
                          </span>
                          {isSelf && (
                            <span className="text-[10.5px] text-zinc-400 dark:text-zinc-600">(you)</span>
                          )}
                        </div>
                        {user.medium && (
                          <span
                            className="truncate text-[11px] italic text-zinc-400 dark:text-zinc-500"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                          >
                            {user.medium}
                          </span>
                        )}
                      </div>

                      <span
                        className="shrink-0 text-[11px] text-zinc-300 dark:text-zinc-600"
                        style={{ fontFamily: "'Quicksand', sans-serif" }}
                      >
                        {timeAgo(user.likedAt)}
                      </span>

                      {!isSelf && onToggleFollow && (
                        <button
                          onClick={() => onToggleFollow(user.id)}
                          className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                            user.isFollowing
                              ? "text-zinc-400 hover:text-zinc-600 dark:text-zinc-600 dark:hover:text-zinc-400"
                              : "text-[#5C1A24] hover:text-[#b06060] dark:text-[#b06060] dark:hover:text-[#c98080]"
                          }`}
                          style={{ fontFamily: "'Quicksand', sans-serif" }}
                        >
                          {user.isFollowing ? (
                            <span className="flex items-center gap-1">
                              <Check size={11} strokeWidth={2} /> Following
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
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}