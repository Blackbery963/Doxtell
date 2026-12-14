/**
 * FILE: Saved.jsx  (rename from Saved.redesign.jsx)
 * PURPOSE: Everything the user has kept, sorted by what it is.
 * Tabs: All / Posts / Moments / Communities / Insights.
 * Each type has its own card: posts are matted prints, moments are tall
 * clips that play on hover, communities are banner cards, insights are
 * dossier entries (Playbooks use the amber accent).
 * Unsaving is undoable. Saved images in localStorage ("favoriteImages")
 * still load as Posts and still sync on removal.
 */

import React, { useState, useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Bookmark, Play, Search, X, Users, Clock, ListChecks } from "lucide-react";
import { toast, Toaster } from "sonner";
import Header from "../../components/common/Header";
import { glassShell, glassSurface } from "../../components/common/glass.js";

const ui = { fontFamily: "'Quicksand', sans-serif" };
const serif = { fontFamily: "'Playfair Display', serif" };

// Sticky offset for the tab bar: set this to your Header's height.
const TAB_TOP = "top-[68px]";

const TABS = [
  { key: "all", label: "All" },
  { key: "post", label: "Posts" },
  { key: "moment", label: "Moments" },
  { key: "community", label: "Communities" },
  { key: "insight", label: "Insights" },
];

const EMPTY_COPY = {
  all: ["Nothing kept yet", "Tap the bookmark on anything you want to come back to."],
  post: ["No posts saved", "Artwork you bookmark from the feed will hang here."],
  moment: ["No moments saved", "Short clips you bookmark will wait here."],
  community: ["No communities saved", "Save communities to find them again quickly."],
  insight: ["No insights saved", "Deep Dives and Playbooks you save will collect here."],
};

// ─── Mock data (replace with API data) ─────────────────────────────────────────
const U = (id) => `https://images.unsplash.com/${id}?q=80&w=1000&auto=format&fit=crop`;
const MOCK = [
  { id: "p1", kind: "post", src: U("photo-1493246507139-91e8fad9978e"), title: "Salt Flat, 5am", artist: "Mira Anand" },
  { id: "m1", kind: "moment", src: "https://assets.mixkit.co/videos/preview/mixkit-white-paint-on-black-surface-331-large.mp4", title: "White on black", artist: "Jonas Reiter", duration: "0:15" },
  { id: "i1", kind: "insight", variant: "deepdive", src: U("photo-1507838153414-b4b713384ebd"), title: "Why Turner painted storms from the inside", excerpt: "A close reading of the late seascapes and the weather he never saw.", artist: "Elena Vasquez", readTime: "12 min read" },
  { id: "p2", kind: "post", src: U("photo-1519681393784-d120267933ba"), title: "Night Study", artist: "Kabir Sethi" },
  { id: "c1", kind: "community", src: U("photo-1515462277126-2dd0c162007a"), title: "Watercolour Wednesdays", members: "12.4k", excerpt: "A weekly prompt, loose washes, no pressure to finish." },
  { id: "i2", kind: "insight", variant: "playbook", src: U("photo-1447752875215-b2761acb3c5d"), title: "Mixing greys that breathe", excerpt: "Build chromatic greys from two complements instead of black.", artist: "Tomas Berg", steps: 6 },
  { id: "m2", kind: "moment", src: "https://assets.mixkit.co/videos/preview/mixkit-ink-swirling-in-water-326-large.mp4", title: "Ink in water", artist: "Lian Zhou", duration: "0:12" },
  { id: "p3", kind: "post", src: U("photo-1447752875215-b2761acb3c5d"), title: "Mossbank", artist: "Ira Dsouza" },
  { id: "c2", kind: "community", src: U("photo-1519681393784-d120267933ba"), title: "Night Painters", members: "3.1k", excerpt: "Low-light studies, nocturnes and lamp-lit still lifes." },
];

// ─── Shared bits ───────────────────────────────────────────────────────────────
const UnsaveButton = ({ onClick, className = "" }) => (
  <motion.button
    whileTap={{ scale: 0.85 }}
    onClick={(e) => { e.preventDefault(); e.stopPropagation(); onClick(); }}
    aria-label="Remove from saved"
    className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-xl bg-white/80 dark:bg-zinc-900/80 border border-black/5 dark:border-white/10 text-zinc-900 dark:text-zinc-100 hover:text-red-500 transition-colors ${className}`}
  >
    <Bookmark size={14} fill="currentColor" />
  </motion.button>
);

const cardMotion = {
  layout: true,
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.92, transition: { duration: 0.18 } },
  transition: { duration: 0.28 },
};

// ─── Cards ─────────────────────────────────────────────────────────────────────
const PostCard = ({ item, onRemove }) => (
  <motion.article {...cardMotion} className="group relative break-inside-avoid mb-4">
    <div className="rounded-[5px] bg-white dark:bg-zinc-900 p-1.5 shadow-[0_0_0_1px_rgba(0,0,0,0.07),0_24px_40px_-30px_rgba(0,0,0,0.5)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.08)]">
      <div className="relative overflow-hidden rounded-[2px] bg-zinc-100 dark:bg-zinc-800">
        <img src={item.src} alt={item.title} loading="lazy" className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.03]" />
        <UnsaveButton onClick={() => onRemove(item)} className="absolute top-2 right-2" />
      </div>
    </div>
    <div className="px-1.5 pt-2.5">
      <p className="text-[14px] italic leading-snug text-zinc-800 dark:text-zinc-200" style={serif}>{item.title}</p>
      <p className="text-[12px] text-zinc-400 dark:text-zinc-500" style={ui}>{item.artist}</p>
    </div>
  </motion.article>
);

const MomentCard = ({ item, onRemove }) => {
  const ref = useRef(null);
  const play = () => ref.current?.play().catch(() => {});
  const stop = () => { if (ref.current) { ref.current.pause(); ref.current.currentTime = 0; } };
  return (
    <motion.article
      {...cardMotion}
      onMouseEnter={play} onMouseLeave={stop}
      className="group relative break-inside-avoid mb-4 aspect-[9/16] rounded-2xl overflow-hidden bg-zinc-200 dark:bg-zinc-900"
    >
      <video ref={ref} src={item.src} muted loop playsInline preload="metadata" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
      <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur text-white text-[11px] font-semibold" style={ui}>
        <Play size={10} fill="currentColor" /> {item.duration}
      </div>
      <UnsaveButton onClick={() => onRemove(item)} className="absolute top-2.5 right-2.5" />
      <div className="absolute bottom-0 inset-x-0 p-4">
        <p className="text-white text-[15px] italic leading-snug" style={serif}>{item.title}</p>
        <p className="text-white/70 text-[12px]" style={ui}>{item.artist}</p>
      </div>
    </motion.article>
  );
};

const CommunityCard = ({ item, onRemove }) => (
  <motion.article {...cardMotion} className={`${glassSurface} group relative break-inside-avoid mb-4 rounded-2xl overflow-hidden border border-zinc-200/70 dark:border-zinc-800`}>
    <div className="relative aspect-[16/7] overflow-hidden bg-zinc-200 dark:bg-zinc-800">
      <img src={item.src} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      <UnsaveButton onClick={() => onRemove(item)} className="absolute top-2.5 right-2.5" />
    </div>
    <div className="p-4">
      <p className="text-[17px] font-semibold leading-tight text-zinc-900 dark:text-zinc-100" style={serif}>{item.title}</p>
      <p className="text-[13px] text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2" style={serif}>{item.excerpt}</p>
      <p className="mt-3 flex items-center gap-1.5 text-[12px] font-semibold text-zinc-400" style={ui}>
        <Users size={13} /> {item.members} members
      </p>
    </div>
  </motion.article>
);

const InsightCard = ({ item, onRemove }) => {
  const playbook = item.variant === "playbook";
  return (
    <motion.article {...cardMotion} className={`${glassSurface} group relative break-inside-avoid mb-4 rounded-2xl overflow-hidden border border-zinc-200/70 dark:border-zinc-800 flex`}>
      {/* rail: amber is reserved for Playbooks */}
      <div className={`w-1 flex-shrink-0 ${playbook ? "bg-amber-500" : "bg-zinc-300 dark:bg-zinc-700"}`} />
      <div className="flex-1 min-w-0 p-4 pr-3">
        <p className={`text-[12px] font-bold ${playbook ? "text-amber-600 dark:text-amber-500" : "text-zinc-400"}`} style={ui}>
          {playbook ? "Playbook" : "Deep Dive"}
        </p>
        <p className="text-[17px] font-semibold leading-snug text-zinc-900 dark:text-zinc-100 mt-1" style={serif}>{item.title}</p>
        <p className="text-[13px] text-zinc-500 dark:text-zinc-400 mt-1.5 line-clamp-2" style={serif}>{item.excerpt}</p>
        <p className="mt-3 flex items-center gap-3 text-[12px] text-zinc-400" style={ui}>
          <span>{item.artist}</span>
          <span className="flex items-center gap-1">
            {playbook ? <><ListChecks size={12} /> {item.steps} steps</> : <><Clock size={12} /> {item.readTime}</>}
          </span>
        </p>
      </div>
      <div className="relative w-24 sm:w-28 flex-shrink-0 m-3 ml-0 rounded-xl overflow-hidden bg-zinc-200 dark:bg-zinc-800">
        <img src={item.src} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <UnsaveButton onClick={() => onRemove(item)} className="absolute top-1.5 right-1.5 !w-7 !h-7" />
      </div>
    </motion.article>
  );
};

const CARD = { post: PostCard, moment: MomentCard, community: CommunityCard, insight: InsightCard };

// ─── Page ──────────────────────────────────────────────────────────────────────
const Saved = () => {
  const [items, setItems] = useState([]);
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    let stored = [];
    try { stored = JSON.parse(localStorage.getItem("favoriteImages")) || []; } catch { /* ignore */ }
    const local = stored.map((src) => ({ id: `local-${src}`, kind: "post", src, title: "Saved piece", artist: "", local: true }));
    setItems([...local, ...MOCK]);
  }, []);

  const syncLocal = (mutate) => {
    try {
      const stored = JSON.parse(localStorage.getItem("favoriteImages")) || [];
      localStorage.setItem("favoriteImages", JSON.stringify(mutate(stored)));
    } catch { /* ignore */ }
  };

  const removeItem = (item) => {
    const index = items.findIndex((i) => i.id === item.id);
    setItems((prev) => prev.filter((i) => i.id !== item.id));
    if (item.local) syncLocal((s) => s.filter((src) => src !== item.src));

    toast("Removed from saved", {
      action: {
        label: "Undo",
        onClick: () => {
          setItems((prev) => { const next = [...prev]; next.splice(Math.min(index, next.length), 0, item); return next; });
          if (item.local) syncLocal((s) => (s.includes(item.src) ? s : [item.src, ...s]));
        },
      },
    });
  };

  const counts = useMemo(() => {
    const c = { all: items.length };
    items.forEach((i) => { c[i.kind] = (c[i.kind] || 0) + 1; });
    return c;
  }, [items]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((i) =>
      (tab === "all" || i.kind === tab) &&
      (!q || [i.title, i.artist, i.excerpt].some((t) => t && t.toLowerCase().includes(q)))
    );
  }, [items, tab, query]);

  // each type gets the layout that suits it
  const layout = {
    all: "columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4",
    post: "columns-2 md:columns-3 xl:columns-4 gap-4",
    moment: "columns-2 md:columns-3 xl:columns-5 gap-3",
    community: "columns-1 lg:columns-2 gap-4",
    insight: "columns-1 lg:columns-2 gap-4",
  }[tab];

  return (
    <div className="min-h-screen w-full bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(0,0,0,0.05),transparent)] dark:bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(255,255,255,0.07),transparent)]" />
      <Toaster position="bottom-center" richColors theme="system" />
      <Header />

      <main className="relative pt-24 px-2 md:px-6 pb-20 max-w-7xl mx-auto">
        {/* Title */}
        <div className="mb-8 px-1">
          <h1 className="text-[36px] sm:text-[44px] leading-none tracking-tight font-medium" style={serif}>Saved</h1>
          <p className="text-[14px] italic text-zinc-500 dark:text-zinc-400 mt-2" style={serif}>
            {items.length === 0 ? "Your shelf is empty." : `${items.length} things you wanted to come back to.`}
          </p>
        </div>

        {/* Tabs + search */}
        <div className={` ${TAB_TOP} z-30 -mx-1 px-1 py-2 mb-6`}>
          <div className="flex items-center gap-3">
            <div className={`${glassShell} rounded-full p-1 flex items-center gap-0.5 overflow-x-auto hide-scrollbar min-w-0`}>
              {TABS.map((t) => {
                const on = tab === t.key;
                return (
                  <button
                    key={t.key}
                    onClick={() => setTab(t.key)}
                    className="relative flex-shrink-0 px-3.5 py-2 text-[13px] font-semibold rounded-full whitespace-nowrap"
                    style={ui}
                  >
                    {on && (
                      <motion.span
                        layoutId="saved-tab"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-zinc-900 dark:bg-zinc-100"
                      />
                    )}
                    <span className={`relative flex items-center gap-1.5 ${on ? "text-white dark:text-zinc-900" : "text-zinc-500 dark:text-zinc-400"}`}>
                      {t.label}
                      <span className=" h-1 w-1 bg-amber-900 rounded-full mx-1"></span>
                      {counts[t.key] > 0 && <span className={`text-[11px] ${on ? "opacity-60" : "opacity-50"}`}>{counts[t.key]}</span>}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className={`${glassSurface} ml-auto hidden sm:flex items-center gap-2 rounded-full pl-3.5 pr-2 py-2 w-56 focus-within:w-72 transition-[width] duration-300`}>
              <Search size={15} className="text-zinc-400 flex-shrink-0" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search saved"
                className="flex-1 min-w-0 bg-transparent outline-none border-none focus:ring-0 p-0 text-[13px] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
                style={ui}
              />
              {query && (
                <button onClick={() => setQuery("")} aria-label="Clear search" className="text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100">
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* mobile search */}
          <div className={`${glassSurface} sm:hidden mt-2 flex items-center gap-2 rounded-full pl-3.5 pr-3 py-2`}>
            <Search size={15} className="text-zinc-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search saved"
              className="flex-1 bg-transparent outline-none border-none focus:ring-0 p-0 text-[13px] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
              style={ui}
            />
          </div>
        </div>

        {/* Content */}
        {visible.length === 0 ? (
          <motion.div
            key={`${tab}-${query}`}
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            className="h-[50vh] flex flex-col items-center justify-center text-center px-6"
          >
            <div className="w-12 h-12 rounded-full border border-dashed border-zinc-300 dark:border-zinc-700 flex items-center justify-center mb-5">
              <Bookmark size={18} className="text-zinc-400" />
            </div>
            <p className="text-[22px] italic text-zinc-800 dark:text-zinc-100" style={serif}>
              {query ? "No matches" : EMPTY_COPY[tab][0]}
            </p>
            <p className="text-[13px] text-zinc-400 dark:text-zinc-500 mt-2 max-w-xs" style={ui}>
              {query ? `Nothing saved matches "${query}".` : EMPTY_COPY[tab][1]}
            </p>
            {!query && (
              <Link to="/" className="mt-6 px-5 py-2.5 rounded-full text-[13px] font-semibold bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 active:scale-95 transition-transform" style={ui}>
                Browse the feed
              </Link>
            )}
          </motion.div>
        ) : (
          <div className={layout}>
            <AnimatePresence mode="popLayout">
              {visible.map((item) => {
                const Card = CARD[item.kind];
                return <Card key={item.id} item={item} onRemove={removeItem} />;
              })}
            </AnimatePresence>
          </div>
        )}
      </main>
    </div>
  );
};

export default Saved;