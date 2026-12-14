import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import {
  Search,
  Plus,
  LayoutGrid,
  Microscope,
  Layers,
  Sparkles,
  User,
  ArrowUpRight,
  X,
  Clock,
  RefreshCw,
  BookmarkX,
  Bookmark,
  PenLine,
  Compass,
  SlidersHorizontal,
  Check,
  ArrowDownAZ,
  History,
  StarCheck,
  ChevronsRight,
} from 'lucide-react';
import { toast, Toaster } from 'sonner';
import BrandLogo from '../../components/common/BrandLogo.jsx';
import PlaybookCard from '../../components/cards/insights/PlaybookCard.jsx';
import DeepDiveCard from '../../components/cards/insights/DeepDiveCard.jsx';
import { getDeepdives, getPlaybooks } from '../../service/insight.service.js';
import DeepDiveLightbox from '../../components/lightbox/insights/deepdive.lightbox.jsx';
import PlaybookLightbox from '../../components/lightbox/insights/playbook.lightbox.jsx';

/* ------------------------------------------------------------------ */
/* CONFIG & HELPERS                                                   */
/* ------------------------------------------------------------------ */

const TYPES = [
  { key: 'All', label: 'All', icon: LayoutGrid },
  { key: 'Deep Dive', label: 'Deep Dives', icon: Microscope },
  { key: 'Playbook', label: 'Playbooks', icon: Layers },
];


const VIEWS = [
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'mine', label: 'My Insights', icon: StarCheck },
  { id: 'saved', label: 'Saved', icon: Bookmark },
];

const SORT_OPTIONS = [
  { id: 'newest', label: 'Newest First', short: 'Newest', icon: Clock },
  { id: 'oldest', label: 'Oldest First', short: 'Oldest', icon: History },
  { id: 'title', label: 'Alphabetical', short: 'A–Z', icon: ArrowDownAZ },
];

// TODO: Replace with your actual logged-in user ID from context/redux
const CURRENT_USER_ID = null;

// Safe field accessors (handles string URLs, { url } objects, and Playbook mainTitle)
const getDate = (r) => new Date(r.createdAt || r.publishedAt || r.updatedAt || 0).getTime();
const getTitle = (r) => r.title || r.mainTitle || r.name || 'Untitled';
const getDesc = (r) => r.description || r.summary || r.excerpt || '';
const getCover = (r) => {
  const raw = r.coverImage || r.thumbnail || r.image || r.cover;
  return typeof raw === 'object' ? raw?.url || '' : raw || '';
};
const getTags = (r) =>
  Array.isArray(r.tags) ? r.tags.filter((t) => typeof t === 'string') : [];
const getAuthorName = (r) =>
  typeof r.author === 'string'
    ? r.author
    : r.author?.name || r.author?.username || r.creator?.name || 'Anonymous';
const getAuthorId = (r) => r.author?._id || r.author?.id || r.creator?._id || r.author;
const formatDate = (ms) =>
  ms
    ? new Date(ms).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : '';

/* ------------------------------------------------------------------ */
/* COMPONENTS                                                         */
/* ------------------------------------------------------------------ */

function Spotlight({ resource }) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const isPlaybook = resource.type === 'Playbook';
  const Icon = isPlaybook ? Layers : Microscope;
  const coverUrl = getCover(resource);

  return (
    <>
      <div
        onClick={() => setIsLightboxOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsLightboxOpen(true);
          }
        }}
        className="group grid cursor-pointer overflow-hidden rounded-[26px] border border-zinc-200/85 bg-white transition-all duration-500 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_20px_45px_-18px_rgba(0,0,0,0.12)] dark:border-zinc-800/85 dark:bg-zinc-900/90 dark:hover:border-zinc-700 dark:hover:shadow-[0_20px_45px_-18px_rgba(0,0,0,0.6)] md:grid-cols-5"
      >
        {/* Left Editorial Content */}
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 md:col-span-3">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="rounded-full bg-[#6B1D2F] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white dark:bg-[#82243A]">
                Latest
              </span>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                <Icon size={12} /> {resource.type}
              </div>
            </div>

            <h2 className="text-2xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
              {getTitle(resource)}
            </h2>
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              {getDesc(resource)}
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-zinc-100 pt-4 text-xs text-zinc-500 dark:border-zinc-800/70">
            <div className="flex min-w-0 items-center gap-2 truncate">
              <span className="truncate font-semibold text-zinc-700 dark:text-zinc-300">
                {getAuthorName(resource)}
              </span>
              <span>·</span>
              <span className="shrink-0">{formatDate(getDate(resource))}</span>
              {resource.readTime && (
                <div className="hidden shrink-0 items-center gap-1 sm:inline-flex">
                  · <Clock size={12} /> {resource.readTime}
                </div>
              )}
            </div>

            <div className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-zinc-900 transition-transform duration-300 group-hover:translate-x-0.5 dark:text-zinc-100">
              Read <ChevronsRight size={15} />
            </div>
          </div>
        </div>

        {/* Right Full-Color Cover Image */}
        <div className="relative order-first min-h-[210px] overflow-hidden bg-zinc-100 dark:bg-zinc-800 md:order-last md:col-span-2 md:min-h-full">
          {coverUrl ? (
            <>
              <img
                src={coverUrl}
                alt={getTitle(resource)}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />
            </>
          ) : (
            <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle,rgba(0,0,0,0.12)_1px,transparent_1px)] [background-size:16px_16px] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.1)_1px,transparent_1px)]">
              <Icon size={44} strokeWidth={1.2} className="text-zinc-400 dark:text-zinc-500" />
            </div>
          )}
        </div>
      </div>

      {/* Render Lightbox outside clickable card */}
      {isPlaybook ? (
        <PlaybookLightbox
          isOpen={isLightboxOpen}
          onClose={() => setIsLightboxOpen(false)}
          resource={resource}
        />
      ) : (
        <DeepDiveLightbox
          isOpen={isLightboxOpen}
          onClose={() => setIsLightboxOpen(false)}
          resource={resource}
        />
      )}
    </>
  );
}

function SkeletonCard() {
  return (
    <div className="space-y-3 rounded-[24px] border border-zinc-200/80 bg-white p-4 dark:border-zinc-800/80 dark:bg-zinc-900">
      <div className="h-40 animate-pulse rounded-2xl bg-zinc-100 dark:bg-zinc-800" />
      <div className="h-3 w-1/3 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />
      <div className="h-4 w-4/5 animate-pulse rounded bg-zinc-200/80 dark:bg-zinc-800" />
      <div className="h-3 w-full animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* MAIN PAGE                                                          */
/* ------------------------------------------------------------------ */

export default function InsightHub() {
  const [data, setData] = useState({ items: [], loading: true, error: false });
  const [filters, setFilters] = useState({
    view: 'explore',
    category: 'All',
    tag: null,
    sort: 'newest',
  });
  const [query, setQuery] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);

  const deferredQuery = useDeferredValue(query);
  const searchRef = useRef(null);
  const filterRef = useRef(null);

  const fetchResources = async () => {
    setData((p) => ({ ...p, loading: true, error: false }));
    const [ddRes, pbRes] = await Promise.allSettled([getDeepdives(), getPlaybooks()]);

    if (ddRes.status === 'rejected') toast.error('Couldn’t load deep dives.');
    if (pbRes.status === 'rejected') toast.error('Couldn’t load playbooks.');

    const rawDds = ddRes.status === 'fulfilled' ? ddRes.value?.deepdive || ddRes.value : [];
    const rawPbs = pbRes.status === 'fulfilled' ? pbRes.value?.playbook || pbRes.value : [];
    const dds = Array.isArray(rawDds) ? rawDds : [];
    const pbs = Array.isArray(rawPbs) ? rawPbs : [];

    setData({
      items: [
        ...dds.map((i) => ({ ...i, type: 'Deep Dive', id: i._id || i.id })),
        ...pbs.map((i) => ({ ...i, type: 'Playbook', id: i._id || i.id })),
      ],
      loading: false,
      error: ddRes.status === 'rejected' && pbRes.status === 'rejected',
    });
  };

  useEffect(() => {
    fetchResources();
  }, []);

  // "/" Hotkey to focus search, "Escape" to blur or close sort popover
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === 'Escape') {
        setFilterOpen(false);
        if (document.activeElement === searchRef.current) {
          searchRef.current?.blur();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Close sort popover on outside click
  useEffect(() => {
    const onClickOutside = (e) => {
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setFilterOpen(false);
      }
    };
    if (filterOpen) document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, [filterOpen]);

  /* ---------- Data Derivations ---------- */

  const tabCounts = useMemo(() => {
    const mine = data.items.filter((r) =>
      CURRENT_USER_ID ? getAuthorId(r) === CURRENT_USER_ID : true
    ).length;
    const saved = data.items.filter((r) => Boolean(r.isSaved)).length;
    return { explore: data.items.length, mine, saved };
  }, [data.items]);

  const totalDeepDives = useMemo(
    () => data.items.filter((r) => r.type === 'Deep Dive').length,
    [data.items]
  );
  const totalPlaybooks = useMemo(
    () => data.items.filter((r) => r.type === 'Playbook').length,
    [data.items]
  );

  // 1. Filter by View
  const viewList = useMemo(() => {
    return data.items.filter((r) => {
      if (filters.view === 'mine') {
        return CURRENT_USER_ID ? getAuthorId(r) === CURRENT_USER_ID : true;
      }
      if (filters.view === 'saved') return Boolean(r.isSaved);
      return true;
    });
  }, [data.items, filters.view]);

  // View-specific counts & top tags
  const counts = useMemo(
    () => ({
      All: viewList.length,
      'Deep Dive': viewList.filter((r) => r.type === 'Deep Dive').length,
      Playbook: viewList.filter((r) => r.type === 'Playbook').length,
    }),
    [viewList]
  );

  const topTags = useMemo(() => {
    const freq = {};
    viewList.forEach((r) =>
      getTags(r).forEach((t) => {
        const clean = t.trim();
        if (clean) freq[clean] = (freq[clean] || 0) + 1;
      })
    );
    return Object.keys(freq)
      .sort((a, b) => freq[b] - freq[a])
      .slice(0, 8);
  }, [viewList]);

  // 2. Filter by Category, Tag, Search, and Sort
  const results = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();

    return viewList
      .filter((r) => filters.category === 'All' || r.type === filters.category)
      .filter((r) => !filters.tag || getTags(r).includes(filters.tag))
      .filter(
        (r) =>
          !q ||
          [getTitle(r), getDesc(r), getAuthorName(r), ...getTags(r)].some((t) =>
            t.toLowerCase().includes(q)
          )
      )
      .sort((a, b) => {
        if (filters.sort === 'title') return getTitle(a).localeCompare(getTitle(b));
        return filters.sort === 'oldest' ? getDate(a) - getDate(b) : getDate(b) - getDate(a);
      });
  }, [viewList, filters.category, filters.tag, deferredQuery, filters.sort]);

  const isFiltering =
    Boolean(deferredQuery.trim()) || filters.category !== 'All' || Boolean(filters.tag);
  const showSpotlight =
    filters.view === 'explore' &&
    !isFiltering &&
    filters.sort === 'newest' &&
    results.length > 2;
  const activeSortOption =
    SORT_OPTIONS.find((opt) => opt.id === filters.sort) || SORT_OPTIONS[0];

  const resetFilters = () => {
    setQuery('');
    setFilters((p) => ({ ...p, category: 'All', tag: null, sort: 'newest' }));
  };

  const heroCopy = {
    explore: {
      index: '01 / EXPLORE',
      title: 'Deep dives & playbooks.',
      subtitle:
        'Long-form essays to understand a craft deeply, paired with actionable playbooks to put it into practice.',
    },
    mine: {
      index: '02 / MY PUBLICATIONS',
      title: 'Your published insights.',
      subtitle:
        'Manage the guides, notes, and field manuals you have shared with the creative community.',
    },
    saved: {
      index: '03 / SAVED LIBRARY',
      title: 'Your reading shelf.',
      subtitle:
        'Bookmarked deep dives and step-by-step playbooks kept close for your next project.',
    },
  }[filters.view];

  const EmptyStateConf =
    filters.view === 'mine' && !isFiltering
      ? {
          icon: PenLine,
          title: 'Nothing published yet',
          hint: 'Share a deep dive or playbook and it will appear right here.',
        }
      : filters.view === 'saved' && !isFiltering
      ? {
          icon: BookmarkX,
          title: 'No saved insights',
          hint: 'Bookmark anything you want to revisit and build your personal shelf.',
        }
      : {
          icon: Sparkles,
          title: 'No matching insights',
          hint: 'Try a different keyword or clear your active filters.',
        };

  /* ---------- Render ---------- */

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#f8f8f7] font-Quicksand text-zinc-900 selection:bg-[#6B1D2F] selection:text-white dark:bg-[#09090b] dark:text-zinc-100 dark:selection:bg-[#82243A] dark:selection:text-white">
        <Toaster position="top-center" richColors theme="system" />

        {/* Sticky Minimal Navbar */}
        <nav className="sticky top-0 z-50 border-b border-zinc-200/75 bg-white/80 backdrop-blur-xl dark:border-zinc-800/80 dark:bg-zinc-950/80">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
            <BrandLogo />

            <div className="flex items-center gap-3">
              <Link
                to="/insights/create"
                className="hidden items-center gap-1.5 rounded-full bg-[#6B1D2F] px-5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#571625] active:scale-95 dark:bg-[#82243A] dark:hover:bg-[#962A43] sm:inline-flex"
              >
                <Plus size={14} /> Create Insight
              </Link>
              <Link
                to="/profile"
                aria-label="Profile"
                className="grid h-9 w-9 place-items-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700"
              >
                <User size={17} />
              </Link>
            </div>
          </div>
        </nav>

        {/* FLAT ARCHITECTURAL HERO (All Search, Sort, Categories & Tags Unified Inside) */}
        <header className="relative z-30 isolate border-b border-zinc-200/80 bg-white dark:border-zinc-800/80 dark:bg-zinc-950">
          {/* Subtle Editorial Dot Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.45] dark:opacity-[0.18] [background-image:radial-gradient(#a1a1aa_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_60%_90%_at_85%_20%,#000_20%,transparent_100%)]"
          />

          <div className="mx-auto max-w-7xl px-4 pb-6 pt-8 sm:px-6 sm:pb-8 sm:pt-12">
            {/* Row 1: Editorial Index & Live Content Stats */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-[#6B1D2F] dark:bg-[#B83B56]" />
                {heroCopy.index}
              </div>
            </div>

            {/* Row 2: Sculptural Left-Aligned Headline & Subtitle */}
            <div className="mt-6 max-w-2xl">
              <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-[46px] lg:leading-[1.08] dark:text-white">
                {heroCopy.title}
              </h1>
              <p className="mt-3 max-w-lg text-xs leading-relaxed text-zinc-500 sm:text-sm dark:text-zinc-400">
                {heroCopy.subtitle}
              </p>
            </div>

            {/* Row 3: Left-Aligned Search & Sort Popover */}
            <div className="mt-6 flex w-full max-w-xl items-center gap-2">
              <div className="relative flex-1">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
                />
                <input
                  ref={searchRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by title, topic, or author..."
                  className="h-11 w-full rounded-xl border border-zinc-200/90 bg-zinc-50 pl-10 pr-10 text-[13px] font-medium text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 hover:border-zinc-300 focus:border-zinc-900 focus:bg-white dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-white dark:placeholder:text-zinc-500 dark:hover:border-zinc-700 dark:focus:border-zinc-400 dark:focus:bg-zinc-900"
                />

                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-md text-zinc-400 transition-colors hover:bg-zinc-200/70 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
                  >
                    <X size={14} />
                  </button>
                ) : (
                  <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-zinc-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-zinc-400 sm:block dark:border-zinc-800 dark:bg-zinc-950">
                    /
                  </kbd>
                )}
              </div>

              {/* Sort / Filter Popover */}
              <div ref={filterRef} className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => setFilterOpen((prev) => !prev)}
                  aria-expanded={filterOpen}
                  aria-label="Sort insights"
                  className={`inline-flex h-11 items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition-colors ${
                    filterOpen || filters.sort !== 'newest'
                      ? 'border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-950'
                      : 'border-zinc-200/90 bg-zinc-50 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-200 dark:hover:border-zinc-700'
                  }`}
                >
                  <SlidersHorizontal size={14} />
                  <span className="hidden sm:inline">{activeSortOption.short}</span>
                </button>

                <AnimatePresence>
                  {filterOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full z-40 mt-2 w-52 overflow-hidden rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
                    >
                      <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                        Sort By
                      </div>
                      {SORT_OPTIONS.map((opt) => {
                        const active = filters.sort === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              setFilters((p) => ({ ...p, sort: opt.id }));
                              setFilterOpen(false);
                            }}
                            className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium transition-colors ${
                              active
                                ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white'
                                : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800/60 dark:hover:text-white'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <opt.icon size={13} className="text-zinc-400" />
                              {opt.label}
                            </div>
                            {active && <Check size={13} />}
                          </button>
                        );
                      })}

                      {(isFiltering || filters.sort !== 'newest') && (
                        <>
                          <div className="my-1.5 border-t border-zinc-100 dark:border-zinc-800" />
                          <button
                            type="button"
                            onClick={() => {
                              resetFilters();
                              setFilterOpen(false);
                            }}
                            className="flex w-full items-center justify-center rounded-xl px-2.5 py-1.5 text-[11px] font-semibold text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                          >
                            Reset all filters
                          </button>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Row 4: Integrated Categories & Dynamic Tags Strip Inside Hero */}
            <div className="mt-7 flex flex-col gap-3 border-t border-zinc-100 pt-4 dark:border-zinc-900">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {/* Format Type Pills */}
                  {TYPES.map(({ key, label, icon: Icon }) => {
                    const active = filters.category === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setFilters((p) => ({ ...p, category: key }))}
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                            : 'border border-zinc-200/80 bg-zinc-50 text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white'
                        }`}
                      >
                        <Icon size={12} />
                        <span>{label}</span>
                        {!data.loading && (
                          <span
                            className={`text-[10px] ${
                              active
                                ? 'text-white/70 dark:text-zinc-950/60'
                                : 'text-zinc-400 dark:text-zinc-500'
                            }`}
                          >
                            {counts[key]}
                          </span>
                        )}
                      </button>
                    );
                  })}

                  {/* Divider + Dynamic Topic Tags */}
                  {!data.loading && topTags.length > 0 && (
                    <>
                      <span className="mx-1.5 h-4 w-px shrink-0 bg-zinc-200 dark:bg-zinc-800" />
                      {topTags.map((tag) => {
                        const active = filters.tag === tag;
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() =>
                              setFilters((p) => ({ ...p, tag: p.tag === tag ? null : tag }))
                            }
                            className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                              active
                                ? 'bg-[#6B1D2F] text-white dark:bg-[#82243A]'
                                : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white'
                            }`}
                          >
                            #{tag}
                          </button>
                        );
                      })}
                    </>
                  )}
                </div>

                {!data.loading && isFiltering && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="shrink-0 text-xs font-semibold text-zinc-500 underline underline-offset-4 hover:text-zinc-900 dark:hover:text-white"
                  >
                    Clear ({results.length})
                  </button>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* CONTENT GALLERY */}
        <main className="mx-auto max-w-7xl px-2 pb-32 pt-7 sm:px-6 sm:pt-8">
          <section className="min-h-[400px]">
            {data.loading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : data.error ? (
              <div className="flex flex-col items-center justify-center gap-3 rounded-[26px] border border-dashed border-zinc-300/80 bg-white/60 py-24 text-center dark:border-zinc-800 dark:bg-zinc-900/30">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-zinc-100 text-zinc-400 dark:bg-zinc-800">
                  <RefreshCw size={20} />
                </div>
                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
                  We couldn’t load insights right now.
                </p>
                <button
                  type="button"
                  onClick={fetchResources}
                  className="mt-1 rounded-full bg-zinc-900 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  Try again
                </button>
              </div>
            ) : results.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 rounded-[26px] border border-dashed border-zinc-300/80 bg-white/60 py-24 text-center dark:border-zinc-800 dark:bg-zinc-900/30">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-zinc-100 text-zinc-400 dark:bg-zinc-800">
                  <EmptyStateConf.icon size={22} strokeWidth={1.6} />
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                  {EmptyStateConf.title}
                </h3>
                <p className="max-w-xs text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {EmptyStateConf.hint}
                </p>
                <div className="mt-2">
                  {filters.view === 'mine' && !isFiltering ? (
                    <Link
                      to="/insights/create"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#6B1D2F] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#571625] dark:bg-[#82243A] dark:hover:bg-[#962A43]"
                    >
                      <Plus size={14} /> Create Insight
                    </Link>
                  ) : isFiltering ? (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950"
                    >
                      Clear filters
                    </button>
                  ) : null}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {showSpotlight && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Spotlight resource={results[0]} />
                  </motion.div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                  <AnimatePresence mode="popLayout">
                    {(showSpotlight ? results.slice(1) : results).map((resource, i) => (
                      <motion.div
                        key={resource.id}
                        layout
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.24, delay: Math.min(i, 8) * 0.03 }}
                      >
                        {resource.type === 'Playbook' ? (
                          <PlaybookCard resource={resource} />
                        ) : (
                          <DeepDiveCard resource={resource} />
                        )}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            )}
          </section>
        </main>

        {/* FLOATING BOTTOM BAR (Explore · My publications · Saved + Mobile Create Pill) */}
{/* FLOATING BOTTOM BAR (Explore · My publications · Saved + Mobile Create Pill) */}
<div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-2 sm:bottom-6 sm:px-4">
  <div className="pointer-events-auto flex max-w-full items-center gap-1.5 sm:gap-2.5">
    {/* Liquid-Glass Navigation Pill */}
    <nav
      aria-label="Insight views"
      className="flex min-w-0 items-center gap-0.5 overflow-x-auto rounded-full border border-zinc-200/80 bg-white/85 p-1 shadow-[0_14px_38px_-10px_rgba(0,0,0,0.2)] backdrop-blur-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-1 sm:p-1.5 dark:border-white/15 dark:bg-zinc-900/85 dark:shadow-[0_18px_44px_-10px_rgba(0,0,0,0.8)]"
    >
      {VIEWS.map((v) => {
        const active = filters.view === v.id;
        return (
          <button
            key={v.id}
            type="button"
            onClick={() => setFilters((p) => ({ ...p, view: v.id }))}
            className={`relative flex shrink-0 items-center gap-1 rounded-full px-2.5 py-2 text-[11px] font-semibold transition-colors sm:gap-1.5 sm:px-4 sm:py-2 sm:text-xs ${
              active
                ? 'text-white'
                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
            }`}
          >
            {active && (
              <motion.span
                layoutId="insights-floating-tab"
                transition={{ type: 'spring', bounce: 0.18, duration: 0.4 }}
                className="absolute inset-0 rounded-full bg-[#6B1D2F] shadow-sm dark:bg-[#82243A]"
              />
            )}
            <v.icon size={13} className="relative z-10 shrink-0 sm:h-3.5 sm:w-3.5" />
            <span className="relative z-10 whitespace-nowrap">{v.label}</span>
            {!data.loading && (
              <span
                className={`relative z-10 hidden rounded-full px-1.5 py-0.5 text-[10px] sm:inline-block ${
                  active
                    ? 'bg-white/20 text-white'
                    : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
                }`}
              >
                {tabCounts[v.id]}
              </span>
            )}
          </button>
        );
      })}
    </nav>

    {/* Mobile Companion Create Button */}
    <Link
      to="/insights/create"
      aria-label="Create insight"
      className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#6B1D2F] text-white shadow-[0_12px_28px_-6px_rgba(107,29,47,0.55)] ring-1 ring-white/15 transition-all hover:bg-[#571625] active:scale-95 dark:bg-[#82243A] dark:hover:bg-[#962A43] sm:hidden"
    >
      <Plus size={18} />
    </Link>
  </div>
</div>
      </div>
    </MotionConfig>
  );
}