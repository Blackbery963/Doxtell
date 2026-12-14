import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import {
  Search, Plus, Phone, Info, ArrowUp, Paperclip, Smile,
  ChevronLeft, Image as ImageIcon, BellOff, Palette,
  Check, CheckCheck, Clock3, Upload, RotateCcw,
  FileText, Camera, Video
} from 'lucide-react';
import BrandLogo from '../../components/common/BrandLogo';

/* ------------------------------------------------------------------ *
-  EMBER — the signature UI gradient
- ------------------------------------------------------------------ */
const EMBER = 'linear-gradient(135deg,#6B1B2A 0%,#B3354D 58%,#E59A5B 135%)';
const EMBER_TEXT = 'linear-gradient(90deg,#B3354D,#E59A5B)';
const SPARK_COLORS = ['#E59A5B', '#F6C177', '#B3354D', '#F2A65A'];

/* ------------------------------ hooks ------------------------------ */
function useMedia(query) {
  const [match, setMatch] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (e) => setMatch(e.matches);
    setMatch(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return match;
}

function useClickOutside(ref, handler) {
  useEffect(() => {
    const listener = (e) => {
      if (!ref.current || ref.current.contains(e.target)) return;
      handler(e);
    };
    document.addEventListener('mousedown', listener);
    return () => document.removeEventListener('mousedown', listener);
  }, [ref, handler]);
}

/* ------------------------------ data ------------------------------- */
const INITIAL_CONTACTS = [
  { id: 1, name: 'Sarah Wilson', initials: 'SW', status: 'online', role: 'Art Director', lastMsg: 'Sent the new assets.', date: 'Jul 1', unread: 2, g: ['#F2A65A', '#B3354D'] },
  { id: 2, name: 'Alex Chen', initials: 'AC', status: 'away', role: 'Lead Dev', lastMsg: 'No rush — end of week is fine.', date: 'Jun 28', unread: 0, g: ['#7C8CF8', '#3B2A6B'] },
  { id: 3, name: 'Emily Davis', initials: 'ED', status: 'online', role: 'Product', lastMsg: 'Are you going to the meeting?', date: 'Jun 25', unread: 0, g: ['#5EC4A8', '#1F5F6B'] },
  { id: 4, name: 'James Rod', initials: 'JR', status: 'offline', role: 'Manager', lastMsg: 'Can you please email me the…', date: 'Jun 20', unread: 0, g: ['#B8B2AC', '#57534E'] },
];

const INITIAL_THREADS = {
  1: [
    { id: 'a1', from: 'them', text: 'Sent the new assets.', time: '9:02 AM' },
    { id: 'a2', from: 'them', text: 'Let me know if the palette works for the gallery page.', time: '9:03 AM' },
  ],
  2: [
    { id: 'b1', from: 'them', text: 'Did you get a chance to look at the revised layouts?', time: '8:34 AM' },
    { id: 'b2', from: 'them', text: 'No rush — end of week is fine.', time: '8:35 AM' },
    { id: 'b3', from: 'me', text: 'Just went through them. The spacing feels a lot calmer now, nice work.', time: '9:15 AM', status: 'seen' },
    { id: 'b4', from: 'me', text: 'Sending detailed notes shortly.', time: '9:16 AM', status: 'delivered' },
  ],
  3: [{ id: 'c1', from: 'them', text: 'Are you going to the meeting?', time: 'Yesterday' }],
  4: [{ id: 'd1', from: 'them', text: 'Can you please email me the final brief?', time: 'Jun 20' }],
};

const REPLIES = ['Love that 🎨', 'Makes sense — give me a minute.', 'Perfect, thank you!', 'Let’s go with it ✨'];
const EMOJIS = ['🎨', '🖌️', '🔥', '✨', '👏', '🖤', '😮', '🙏'];

// const WALLPAPERS = [
//   { id: 'dusk', name: 'Dusk', bg: 'radial-gradient(60% 45% at 15% 5%,#E59A5B 0%,transparent 70%),radial-gradient(55% 50% at 95% 40%,#B3354D 0%,transparent 70%),linear-gradient(160deg,#3a1a3f,#6B1B2A)' },
//   { id: 'lagoon', name: 'Lagoon', bg: 'radial-gradient(60% 45% at 85% 5%,#5EC4A8 0%,transparent 70%),radial-gradient(55% 50% at 5% 85%,#7C8CF8 0%,transparent 70%),linear-gradient(160deg,#1F5F6B,#2a2a63)' },
//   { id: 'blush', name: 'Blush', bg: 'radial-gradient(60% 45% at 80% 0%,#F6C177 0%,transparent 70%),radial-gradient(55% 50% at 10% 70%,#F2A6B8 0%,transparent 70%),linear-gradient(160deg,#f4d9d0,#e8c3cf)' },
//   { id: 'ink', name: 'Ink', bg: 'radial-gradient(70% 50% at 50% 0%,#57534E 0%,transparent 75%),linear-gradient(180deg,#27272a,#0c0a09)' },
// ];

const WALLPAPERS = [
  { id: 'dusk', name: 'Dusk', bg: 'radial-gradient(60% 45% at 15% 5%,#E59A5B 0%,transparent 70%),radial-gradient(55% 50% at 95% 40%,#B3354D 0%,transparent 70%),linear-gradient(160deg,#3a1a3f,#6B1B2A)' },
  { id: 'lagoon', name: 'Lagoon', bg: 'radial-gradient(60% 45% at 85% 5%,#5EC4A8 0%,transparent 70%),radial-gradient(55% 50% at 5% 85%,#7C8CF8 0%,transparent 70%),linear-gradient(160deg,#1F5F6B,#2a2a63)' },
  { id: 'blush', name: 'Blush', bg: 'radial-gradient(60% 45% at 80% 0%,#F6C177 0%,transparent 70%),radial-gradient(55% 50% at 10% 70%,#F2A6B8 0%,transparent 70%),linear-gradient(160deg,#f4d9d0,#e8c3cf)' },
  { id: 'ink', name: 'Ink', bg: 'radial-gradient(70% 50% at 50% 0%,#57534E 0%,transparent 75%),linear-gradient(180deg,#27272a,#0c0a09)' },
  // New Additions:
  { id: 'nebula', name: 'Nebula', bg: 'radial-gradient(60% 45% at 15% 15%,#C084FC 0%,transparent 70%),radial-gradient(55% 50% at 90% 80%,#F472B6 0%,transparent 70%),linear-gradient(160deg,#312E81,#1E1B4B)' },
  { id: 'flora', name: 'Flora', bg: 'radial-gradient(60% 45% at 20% 10%,#A3E635 0%,transparent 70%),radial-gradient(55% 50% at 85% 85%,#10B981 0%,transparent 70%),linear-gradient(160deg,#064E3B,#022C22)' }
];


const WP_KEY = 'hearthen-chat-wallpaper';
const STATUS_LABEL = { sending: 'Sending', sent: 'Sent', delivered: 'Delivered', seen: 'Seen' };

const statusLabel = (s) => (s === 'online' ? 'Active now' : s === 'away' ? 'Away' : 'Offline');
const nowTime = () => new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

/* ---------------------------- small parts -------------------------- */
const Avatar = ({ c, size = 44 }) => (
  <div className="relative shrink-0" style={{ width: size, height: size }}>
    <div
      className="flex h-full w-full items-center justify-center rounded-full font-semibold text-white shadow-sm"
      style={{ background: `linear-gradient(145deg,${c.g[0]},${c.g[1]})`, fontSize: size * 0.3 }}
    >
      {c.initials}
    </div>
  </div>
);

const TypingEmbers = () => (
  <div className="flex items-center gap-1 px-1 py-2.5">
    {[0, 1, 2].map((i) => (
      <motion.span
        key={i}
        className="h-1.5 w-1.5 rounded-full"
        style={{ background: EMBER }}
        animate={{ y: [0, -4, 0], opacity: [0.45, 1, 0.45] }}
        transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}
      />
    ))}
  </div>
);

const Ticks = ({ status }) => (
  <span
    className={`inline-flex items-center ${
      status === "seen"
        ? "text-[#D6566D]"
        : "text-zinc-400 dark:text-zinc-500"
    }`}
  >
    {status === "sending" ? (
      <Clock3 size={11} strokeWidth={1.8} />
    ) : (
      <CheckCheck
        size={13}
        strokeWidth={1.8}
      />
    )}
  </span>
);

/* ------------------------------ page ------------------------------- */
const ChatApp = () => {
  const isDesktop = useMedia('(min-width: 768px)');

  const [contacts, setContacts] = useState(INITIAL_CONTACTS);
  const [threads, setThreads] = useState(INITIAL_THREADS);
  const [activeId, setActiveId] = useState(null);
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const [showAttach, setShowAttach] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [typingId, setTypingId] = useState(null);
  const [sparks, setSparks] = useState([]);
  const [wp, setWp] = useState(() => {
    try {
      const v = JSON.parse(localStorage.getItem(WP_KEY));
      if (v && 'bg' in v) return { bg: v.bg, dim: v.dim ?? 45 };
    } catch {}
    return { bg: WALLPAPERS[0].bg, dim: 45 };
  });
  const fileRef = useRef(null);

  const emojiRef = useRef(null);
  const attachRef = useRef(null);
  const scrollRef = useRef(null);
  const taRef = useRef(null);
  const timers = useRef([]);
  
  useClickOutside(emojiRef, () => setShowEmoji(false));
  useClickOutside(attachRef, () => setShowAttach(false));
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const contact = contacts.find((c) => c.id === activeId) || null;
  const thread = threads[activeId] || [];
  const hasText = draft.trim().length > 0;

  useEffect(() => {
    if (isDesktop && activeId == null) setActiveId(INITIAL_CONTACTS[0].id);
  }, [isDesktop, activeId]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [thread.length, typingId, activeId]);

  const filtered = useMemo(
    () => contacts.filter((c) => c.name.toLowerCase().includes(query.toLowerCase())),
    [contacts, query]
  );

  const onlineContacts = useMemo(
    () => contacts.filter((c) => c.status === 'online'),
    [contacts]
  );

  const grouped = useMemo(
    () =>
      thread.map((m, i) => ({
        ...m,
        start: !thread[i - 1] || thread[i - 1].from !== m.from,
        end: !thread[i + 1] || thread[i + 1].from !== m.from,
      })),
    [thread]
  );

  const push = (id, msg) =>
    setThreads((t) => ({ ...t, [id]: [...(t[id] || []), { id: `${Date.now()}-${Math.random()}`, time: nowTime(), ...msg }] }));

  const setStatus = (id, mid, status) =>
    setThreads((t) => ({ ...t, [id]: (t[id] || []).map((m) => (m.id === mid ? { ...m, status } : m)) }));

  const markSeen = (id) =>
    setThreads((t) => ({ ...t, [id]: (t[id] || []).map((m) => (m.from === 'me' ? { ...m, status: 'seen' } : m)) }));

  const saveWp = (patch) =>
    setWp((prev) => {
      const next = { ...prev, ...patch };
      try { localStorage.setItem(WP_KEY, JSON.stringify(next)); } catch {}
      return next;
    });

  const onPickFile = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const s = Math.min(1, 1400 / Math.max(img.width, img.height));
      const cv = document.createElement('canvas');
      cv.width = Math.round(img.width * s);
      cv.height = Math.round(img.height * s);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(url);
      saveWp({ bg: `url("${cv.toDataURL('image/jpeg', 0.82)}") center / cover no-repeat` });
    };
    img.src = url;
  };

  const openContact = (c) => {
    setActiveId(c.id);
    setShowInfo(false);
    setContacts((cs) => cs.map((x) => (x.id === c.id ? { ...x, unread: 0 } : x)));
  };

  const burst = () => {
    const batch = Array.from({ length: 8 }, (_, i) => {
      const a = (-Math.PI * (0.1 + 0.8 * (i / 7))) + (Math.random() - 0.5) * 0.3;
      const r = 28 + Math.random() * 20;
      return { id: `${Date.now()}-${i}`, x: Math.cos(a) * r, y: Math.sin(a) * r, c: SPARK_COLORS[i % SPARK_COLORS.length] };
    });
    setSparks(batch);
    timers.current.push(setTimeout(() => setSparks([]), 700));
  };

  const send = (e) => {
    if (e) e.preventDefault();
    const text = draft.trim();
    if (!text || !activeId) return;
    const id = activeId;
    const mid = `${Date.now()}-${Math.random()}`;
    push(id, { id: mid, from: 'me', text, status: 'sending' });
    setContacts((cs) => cs.map((c) => (c.id === id ? { ...c, lastMsg: text, date: 'Now' } : c)));
    setDraft('');
    setShowEmoji(false);
    setShowAttach(false);
    if (taRef.current) taRef.current.style.height = 'auto';
    burst();

    const later = (ms, fn) => timers.current.push(setTimeout(fn, ms));
    later(450, () => setStatus(id, mid, 'sent'));
    later(1100, () => setStatus(id, mid, 'delivered'));
    if (contact.status !== 'offline') {
      later(1900, () => { markSeen(id); setTypingId(id); });
      later(3600, () => {
        setTypingId(null);
        push(id, { from: 'them', text: REPLIES[Math.floor(Math.random() * REPLIES.length)] });
      });
    }
  };

  const onInput = (e) => {
    setDraft(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 112) + 'px';
  };

  const onKeyDown = (e) => {
    // Prevent default newline behavior and send message
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const radius = (mine, m) => {
    const sharp = '6px';
    const tl = !mine && !m.start ? sharp : '20px';
    const tr = mine && !m.start ? sharp : '20px';
    const bl = !mine && m.end ? sharp : !mine && !m.end ? sharp : '20px';
    const br = mine && m.end ? sharp : mine && !m.end ? sharp : '20px';
    return `${tl} ${tr} ${br} ${bl}`;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex h-[100dvh] w-full overflow-hidden bg-[#FAF7F5] font-Quicksand text-zinc-900 dark:bg-[#0D0A0B] dark:text-zinc-100">

        {/* ===================== CONVERSATION LIST ===================== */}
        <aside className={`relative z-0 h-full w-full shrink-0 flex-col md:w-[300px] md:min-w-[300px] ${activeId ? 'hidden md:flex' : 'flex'}`}>
          <div className="flex items-center justify-between px-5 pb-3 pt-5">
            <BrandLogo />
            <motion.button
              whileTap={{ scale: 0.88, rotate: 90 }}
              aria-label="New conversation"
              className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-black/5 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <Plus size={18} />
            </motion.button>
          </div>

          <div className="px-4 pb-3">
            <label className="flex items-center gap-2 rounded-full bg-black/[0.04] px-3.5 py-2.5 transition-colors focus-within:bg-black/[0.07] dark:bg-white/[0.05] dark:focus-within:bg-white/[0.09]">
              <Search size={14} className="shrink-0 text-zinc-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search people"
                className="w-full bg-transparent text-[13px] outline-none placeholder:text-zinc-400"
              />
            </label>
          </div>

          {/* ONLINE NOW HORIZONTAL SCROLL LIST */}
          {query === '' && onlineContacts.length > 0 && (
            <div className="px-4 pb-3 shrink-0">
              <p className="mb-2 text-[12px] font-semibold text-zinc-500">Online now</p>
              <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
                {onlineContacts.map((c) => (
                  <button
                    key={`online-${c.id}`}
                    onClick={() => openContact(c)}
                    className="flex min-w-[56px] flex-col items-center gap-1.5 outline-none transition-transform active:scale-95"
                  >
                    <Avatar c={c} size={56} />
                    <span className="w-full truncate text-center text-[11.5px] font-medium text-zinc-700 dark:text-zinc-300">
                      {c.name.split(' ')[0]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="no-scrollbar flex-1 space-y-0.5 overflow-y-auto px-2 pb-4">
            {filtered.length === 0 && (
              <p className="px-4 py-10 text-center text-[12.5px] text-zinc-400">No one matches “{query}”.</p>
            )}
            {filtered.map((c) => {
              const active = activeId === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => openContact(c)}
                  className="relative flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#B3354D]/50"
                >
                  {active && (
                    <motion.span
                      layoutId="row-active"
                      className="absolute inset-0 rounded-2xl bg-black/[0.05] dark:bg-white/[0.07]"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    >
                      <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full" style={{ background: EMBER }} />
                    </motion.span>
                  )}
                  <span className="relative"><Avatar c={c} size={44} /></span>
                  <div className="relative min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className={`truncate text-[14px] ${c.unread ? 'font-semibold' : 'font-medium'}`}>{c.name}</span>
                      <span className="shrink-0 text-[10.5px] text-zinc-400">{c.date}</span>
                    </div>
                    <div className="mt-0.5 flex items-center justify-between gap-2">
                      <span className={`truncate text-[12.5px] ${c.unread ? 'text-zinc-700 dark:text-zinc-300' : 'text-zinc-500'}`}>{c.lastMsg}</span>
                      {c.unread > 0 && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="flex h-[18px] min-w-[18px] shrink-0 items-center justify-center rounded-full px-1.5 pt-0.5 text-[10px] font-bold text-white"
                          style={{ background: EMBER }}
                        >
                          {c.unread}
                        </motion.span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* ========================== CHAT ========================== */}
        <AnimatePresence>
          {contact && (
            <motion.section
              key="chat"
              initial={isDesktop ? false : { x: '100%' }}
              animate={{ x: 0 }}
              exit={isDesktop ? undefined : { x: '100%' }}
              transition={{ type: 'spring', damping: 34, stiffness: 330, mass: 0.9 }}
              className="absolute inset-0 z-20 flex min-w-0 flex-col overflow-hidden bg-[#FDFCFB] dark:bg-[#130F11] md:relative md:inset-auto md:z-0 md:m-3 md:ml-0 md:flex-1 md:rounded-3xl md:shadow-[0_20px_60px_-30px_rgba(107,27,42,0.35)] md:ring-1 md:ring-black/5 md:dark:ring-white/[0.06]"            >
              {/* wallpaper + softening veil */}
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onPickFile} />
              <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
                <AnimatePresence initial={false}>
                  {wp.bg && (
                    <motion.div
                      key={wp.bg.slice(0, 40) + wp.bg.length}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className="absolute inset-0"
                      style={{ background: wp.bg }}
                    />
                  )}
                </AnimatePresence>
                {wp.bg && <div className="absolute inset-0 bg-[#FDFCFB] dark:bg-[#130F11]" style={{ opacity: wp.dim / 100 }} />}
              </div>

              {/* header */}
              <header className="z-20 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-white/40 bg-white/55 px-2 backdrop-blur-xl backdrop-saturate-150 dark:border-white/[0.06] dark:bg-[#130F11]/45 md:px-4">
                <div className="flex min-w-0 items-center gap-2">
                  <button
                    onClick={() => setActiveId(null)}
                    aria-label="Back"
                    className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 active:bg-black/5 dark:active:bg-white/10 md:hidden"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <Avatar c={contact} size={36} />
                  <div className="min-w-0 leading-tight">
                    <h2 className="truncate text-[14px] font-semibold">{contact.name}</h2>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.p
                        key={typingId === contact.id ? 't' : 's'}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.15 }}
                        className="text-[11.5px] text-zinc-500"
                      >
                        {typingId === contact.id ? (
                          <span className="font-medium" style={{ background: EMBER_TEXT, WebkitBackgroundClip: 'text', color: 'transparent' }}>typing…</span>
                        ) : (
                          statusLabel(contact.status)
                        )}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>
                <div className="flex shrink-0 items-center">
                  <button aria-label="Call" className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-black/5 dark:hover:bg-white/10">
                    <Phone size={17} />
                  </button>
                  <button
                    onClick={() => setShowInfo((v) => !v)}
                    aria-label="Details"
                    aria-pressed={showInfo}
                    className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${showInfo ? 'text-white' : 'text-zinc-500 hover:bg-black/5 dark:hover:bg-white/10'}`}
                    style={showInfo ? { background: EMBER } : undefined}
                  >
                    <Info size={17} />
                  </button>
                </div>
              </header>

              {/* messages */}
              <div ref={scrollRef} className="no-scrollbar relative z-10 flex-1 overflow-y-auto px-3 pb-2 pt-4 md:px-6">
                <div className="mb-3 flex justify-center">
                  <span className="rounded-full bg-white/50 px-3 py-1 text-[10.5px] font-medium text-zinc-600 ring-1 ring-white/50 backdrop-blur-md dark:bg-white/[0.07] dark:text-zinc-300 dark:ring-white/10">Today</span>
                </div>

                <AnimatePresence initial={false}>
                  {grouped.map((m) => {
                    const mine = m.from === "me";

                    return (
                      <motion.div
                        key={m.id}
                        layout="position"
                        initial={{ opacity: 0, y: 7 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          opacity: { duration: 0.18, ease: "easeOut" },
                          y: { duration: 0.22, ease: "easeOut" },
                          layout: { type: "spring", stiffness: 420, damping: 36 },
                        }}
                        style={{
                          transformOrigin: mine ? "bottom right" : "bottom left",
                        }}
                        className={`flex flex-col ${
                          mine ? "items-end" : "items-start"
                        } ${m.start ? "mt-3" : "mt-1"}`}
                      >
                        <div
                          className={`max-w-[85%] px-3.5 py-2 text-[14px] leading-[1.5] md:max-w-[62%] ${
                            mine
                              ? "text-white ring-1 ring-white/20 shadow-[0_3px_12px_-5px_rgba(179,53,77,0.35)]"
                              : "bg-white/65 text-zinc-900 ring-1 ring-white/60 shadow-sm backdrop-blur-md backdrop-saturate-150 dark:bg-white/[0.09] dark:text-zinc-100 dark:ring-white/10"
                          }`}
                          style={{
                            borderRadius: radius(mine, m),
                            ...(mine ? { background: EMBER } : {}),
                          }}
                        >
                          {m.text}
                        </div>

                        {m.end && (
                          <div className="mt-1 flex items-center gap-1.5 px-1">
                            <span className="text-[10px] font-medium tabular-nums text-zinc-400 dark:text-zinc-500">
                              {m.time}
                            </span>

                            {mine && (
                              <Ticks status={m.status || "sent"} />
                            )}
                          </div>
                        )}
                      </motion.div>
                    );
                  })}

                  {typingId === contact.id && (
                    <motion.div
                      key="typing"
                      initial={{ opacity: 0, y: 8, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      style={{ transformOrigin: 'bottom left' }}
                      className="mt-3 inline-flex rounded-[20px] rounded-bl-[6px] bg-white/65 px-3 ring-1 ring-white/60 backdrop-blur-md dark:bg-white/[0.09] dark:ring-white/10"
                    >
                      <TypingEmbers />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* composer */}
              <form onSubmit={send} className="relative z-10 shrink-0 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-1 md:px-6 md:pb-4">
                <div className="relative flex items-end gap-0.5 rounded-[26px] bg-white/60 p-1.5 shadow-[0_10px_30px_-14px_rgba(107,27,42,0.4)] ring-1 ring-white/60 backdrop-blur-xl backdrop-saturate-150 transition-shadow focus-within:ring-[#B3354D]/40 dark:bg-white/[0.07] dark:ring-white/10">
                  <AnimatePresence>
                    {showEmoji && (
                      <motion.div
                        ref={emojiRef}
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.16 }}
                        style={{ transformOrigin: 'bottom left' }}
                        className="absolute bottom-full left-0 mb-2 grid grid-cols-4 gap-0.5 rounded-2xl bg-white p-1.5 shadow-xl ring-1 ring-black/5 dark:bg-[#1c1618] dark:ring-white/10"
                      >
                        {EMOJIS.map((em) => (
                          <button
                            key={em}
                            type="button"
                            onClick={() => setDraft((p) => p + em)}
                            className="flex h-9 w-9 items-center justify-center rounded-xl text-[18px] transition-transform hover:bg-black/5 active:scale-90 dark:hover:bg-white/10"
                          >
                            {em}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Attachment Dropdown logic */}
                  <div className="relative" ref={attachRef}>
                    <button 
                      type="button" 
                      aria-label="Attach" 
                      onClick={() => setShowAttach(!showAttach)} 
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${showAttach ? 'text-[#B3354D]' : 'text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200'}`}
                    >
                      <Paperclip size={18} />
                    </button>
                    <AnimatePresence>
                      {showAttach && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.95 }}
                          transition={{ duration: 0.16 }}
                          style={{ transformOrigin: 'bottom left' }}
                          className="absolute bottom-full left-0 mb-2 flex w-48 flex-col gap-1 rounded-2xl bg-white p-1.5 shadow-xl ring-1 ring-black/5 dark:bg-[#1c1618] dark:ring-white/10"
                        >
                          {[
                            { icon: ImageIcon, label: 'Photos & Videos' },
                            { icon: FileText, label: 'Document' },
                            { icon: Camera, label: 'Camera' }
                          ].map(({ icon: Icon, label }) => (
                            <button
                              key={label}
                              type="button"
                              onClick={() => setShowAttach(false)}
                              className="flex items-center gap-3 rounded-xl px-3 py-2 text-[13px] font-medium text-zinc-700 transition-colors hover:bg-black/5 dark:text-zinc-300 dark:hover:bg-white/10"
                            >
                              <Icon size={16} className="text-[#B3354D]" />
                              {label}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <textarea
                    ref={taRef}
                    rows={1}
                    value={draft}
                    onChange={onInput}
                    onKeyDown={onKeyDown}
                    placeholder="Write a message"
                    className="max-h-28 min-w-0 flex-1 resize-none bg-transparent py-[11px] text-[14px] leading-5 outline-none placeholder:text-zinc-400"
                  />

                  <button
                    type="button"
                    aria-label="Emoji"
                    onClick={() => setShowEmoji((v) => !v)}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-zinc-400 transition-colors hover:text-zinc-700 dark:hover:text-zinc-200"
                  >
                    <Smile size={18} />
                  </button>

                  <div className="relative">
                    {sparks.map((s) => (
                      <motion.span
                        key={s.id}
                        className="pointer-events-none absolute left-1/2 top-1/2 -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full"
                        style={{ background: s.c }}
                        initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                        animate={{ x: s.x, y: s.y, opacity: 0, scale: 0 }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                      />
                    ))}
                    <motion.button
                      type="submit"
                      aria-label="Send"
                      disabled={!hasText}
                      whileTap={{ scale: 0.86 }}
                      animate={{ scale: hasText ? 1 : 0.92 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 24 }}
                      className={`flex h-10 w-10 items-center justify-center rounded-full transition-[box-shadow,color,background-color] duration-300 ${
                        hasText
                          ? 'text-white shadow-[0_8px_20px_-6px_rgba(179,53,77,0.8)]'
                          : 'bg-black/[0.05] text-zinc-400 dark:bg-white/10'
                      }`}
                      style={hasText ? { background: EMBER } : undefined}
                    >
                      <ArrowUp size={18} strokeWidth={2.6} />
                    </motion.button>
                  </div>
                </div>
              </form>

              {/* details: bottom sheet on mobile, side panel on desktop */}
              <AnimatePresence>
                {showInfo && (
                  <>
                    <motion.div
                      key="scrim"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setShowInfo(false)}
                      className="absolute inset-0 z-30 bg-black/40 backdrop-blur-[2px]"
                    />
                    <motion.aside
                      key="sheet"
                      drag={isDesktop ? false : 'y'}
                      dragConstraints={{ top: 0, bottom: 0 }}
                      dragElastic={{ top: 0, bottom: 0.6 }}
                      onDragEnd={(_, i) => i.offset.y > 80 && setShowInfo(false)}
                      initial={isDesktop ? { x: '100%' } : { y: '100%' }}
                      animate={{ x: 0, y: 0 }}
                      exit={isDesktop ? { x: '100%' } : { y: '100%' }}
                      transition={{ type: 'spring', damping: 34, stiffness: 340 }}
                      className="absolute inset-x-0 bottom-0 z-40 rounded-t-[28px] bg-white/75 px-5 backdrop-blur-2xl backdrop-saturate-150 ring-1 ring-white/50 dark:ring-white/10 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3 shadow-2xl dark:bg-[#1a1416]/80 md:inset-x-auto md:inset-y-0 md:right-0 md:w-96 md:rounded-none md:pt-8 overflow-x-auto"
                    >
                      <div className="mx-auto mb-4 h-1 w-9 rounded-full bg-zinc-300 dark:bg-white/20 md:hidden" />
                      <div className="flex flex-col items-center text-center">
                        <Avatar c={contact} size={68} />
                        <h3 className="mt-3 text-[16px] font-semibold">{contact.name}</h3>
                        <p className="text-[12.5px] text-zinc-500">{contact.role}</p>
                      </div>

                      <div className="mt-5 grid grid-cols-3 gap-2">
                        {[
                          { icon: Phone, label: 'Call' },
                          { icon: BellOff, label: 'Mute' },
                          { icon: Palette, label: 'Gallery' },
                        ].map(({ icon: Icon, label }) => (
                          <button key={label} className="flex flex-col items-center gap-1.5 rounded-2xl bg-black/[0.04] py-3 text-[11.5px] font-medium text-zinc-600 transition-transform active:scale-95 dark:bg-white/[0.06] dark:text-zinc-300">
                            <Icon size={17} />
                            {label}
                          </button>
                        ))}
                      </div>

                      <div className="mt-6" onPointerDown={(e) => e.stopPropagation()}>
                        <div className="mb-2 flex items-center justify-between">
                          <p className="text-[12px] font-semibold text-zinc-500">Chat background</p>
                          {wp.bg && (
                            <button type="button" onClick={() => saveWp({ bg: null })} className="flex items-center gap-1 text-[11px] font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-white">
                              <RotateCcw size={11} /> Reset
                            </button>
                          )}
                        </div>
                        <div className="flex items-center gap-4 flex-col">
                          <div className=' flex items-center gap-2'>
                          {WALLPAPERS.map((w) => (
                            <button
                              key={w.id}
                              type="button"
                              aria-label={w.name}
                              onClick={() => saveWp({ bg: w.bg })}
                              className={`h-11 w-11 shrink-0 rounded-xl transition-transform active:scale-90 ${wp.bg === w.bg ? 'ring-2 ring-[#B3354D] ring-offset-2 ring-offset-white dark:ring-offset-[#1a1416]' : 'ring-1 ring-black/10 dark:ring-white/15'}`}
                              style={{ background: w.bg }}
                            />
                          ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => fileRef.current?.click()}
                            className="flex w-[95%] py-2 flex-1 items-center justify-center gap-1.5 rounded-xl bg-black/[0.05] text-[12px] font-medium text-zinc-600 transition-transform active:scale-95 dark:bg-white/[0.08] dark:text-zinc-300"
                          >
                            <Upload size={14} /> Upload
                          </button>
                        </div>
                        {wp.bg && (
                          <label className="mt-3 flex items-center gap-3 text-[11.5px] text-zinc-500">
                            Softness
                            <input type="range" min={0} max={85} value={wp.dim} onChange={(e) => saveWp({ dim: +e.target.value })} className="h-1 flex-1 accent-[#B3354D]" />
                          </label>
                        )}
                      </div>

                      <p className="mb-2 mt-6 text-[12px] font-semibold text-zinc-500 md:block">Shared media</p>
                      <div className=" grid grid-cols-3 gap-2 ">
                        {contact.g.concat(['#8a8a8a']).map((col, i) => (
                          <div
                            key={i}
                            className="flex aspect-square items-center justify-center rounded-2xl opacity-80"
                            style={{ background: `linear-gradient(145deg,${col}55,${col}15)` }}
                          >
                            <ImageIcon size={16} className="text-zinc-400" />
                          </div>
                        ))}
                      </div>
                    </motion.aside>
                  </>
                )}
              </AnimatePresence>
            </motion.section>
          )}
        </AnimatePresence>

        <style>{`
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}</style>
      </div>
    </MotionConfig>
  );
};

export default ChatApp;