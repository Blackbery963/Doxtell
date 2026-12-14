import React, { useState, useEffect, useMemo } from 'react';

import {
  Loader2, Search, Plus, X, Compass, LibraryBig, Bookmark,
  LayoutGrid, MapPinned, Image as ImageIcon, Pencil, Trash2, Feather,
  Lightbulb
} from 'lucide-react';

import { Link } from 'react-router-dom';
import { Toaster, toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '../../components/common/Logo';
import { getUserDiaries } from '../../service/diary.service';


import FeedCard from './MomentsComponents/FeedCard';
import Lightbox from './MomentsComponents/Lightbox';
import { EditBottomSheet, DeleteModal } from './MomentsComponents/Modals';



const tabs = [
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'my-entries', label: 'My entries', icon: LibraryBig },
  { id: 'saved', label: 'Saved', icon: Bookmark },
];

const categories = [
  { id: 'all', label: 'All', icon: LayoutGrid },
  { id: 'travel', label: 'Travel', icon: MapPinned },
  { id: 'creative', label: 'Creative', icon: Lightbulb },
];

const emptyCopy = {
  explore: 'Nothing here yet. Be the first to share a moment.',
  myentries: "You haven't written anything yet.",
  saved: 'Nothing saved yet. Bookmark an entry to find it here.',
};

const JournalPage = () => {
  const [diaries, setDiaries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [category, setCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('explore');
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  // Overlays
  const [selectedEntry, setSelectedEntry] = useState(null); // Lightbox
  const [entryToEdit, setEntryToEdit] = useState(null); // Bottom sheet
  const [entryToDelete, setEntryToDelete] = useState(null); // Delete dialog

  useEffect(() => {
    const fetchDiaries = async () => {
      try {
        setIsLoading(true);
        const res = await getUserDiaries();
        setDiaries(res.diaries || res || []);
      } catch (error) {
        toast.error('Failed to load diaries.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchDiaries();
  }, []);

  const currentCards = useMemo(() => {
    let list = diaries;
    if (activeTab === 'my-entries') list = diaries.slice(0, 10); // same source the old sidebar used
    if (activeTab === 'saved') list = diaries.filter((d) => d.isSaved || d.saved); // adjust to your saved flag

    if (category === 'travel') list = list.filter((d) => d.diaryType === 'Travel_Log');
    if (category === 'creative') list = list.filter((d) => d.diaryType === 'Creative_Blog');

    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (d) =>
          d.title?.toLowerCase().includes(q) ||
          d.location?.toLowerCase().includes(q) ||
          (Array.isArray(d.tags) ? d.tags.join(' ') : d.tags || '').toLowerCase().includes(q)
      );
    }
    return list;
  }, [diaries, activeTab, category, query]);

  const handleConfirmDelete = async () => {
    toast.success(`Deleted "${entryToDelete.title}" successfully.`);
    // Implement API call here: await deleteDiary(entryToDelete._id);
    setDiaries((prev) => prev.filter((d) => d._id !== entryToDelete._id));
    setEntryToDelete(null);
  };

  if (isLoading) {
    return (
      <div className="flex h-dvh items-center justify-center bg-zinc-100 dark:bg-zinc-950">
        <Loader2 className="animate-spin text-zinc-400" size={32} />
      </div>
    );
  }

  const isOwn = activeTab === 'my-entries';

  return (
    <div className="min-h-dvh bg-zinc-100 font-Quicksand text-zinc-950 dark:bg-zinc-950 dark:text-zinc-100">
      <Toaster position="top-center" richColors theme="system" />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-zinc-100/85 backdrop-blur-xl dark:border-zinc-900 dark:bg-zinc-950/85">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <Logo />
            <span className="font-Eagle text-lg font-semibold tracking-tight">Doxtell</span>
          </Link>

          <div className="flex items-center gap-2">
            {/* Desktop search */}
            <div className="relative hidden md:block">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" size={15} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search titles, places, tags"
                aria-label="Search entries"
                className="w-64 rounded-full border border-zinc-300 bg-transparent py-2 pl-10 pr-4 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-950 dark:border-zinc-800 dark:focus:border-zinc-100"
              />
            </div>
            {/* Mobile search toggle */}
            <button
              onClick={() => setSearchOpen((s) => !s)}
              aria-label="Toggle search"
              className="rounded-full p-2 text-zinc-600 hover:bg-zinc-200 dark:text-zinc-400 dark:hover:bg-zinc-900 md:hidden"
            >
              {searchOpen ? <X size={20} /> : <Search size={20} />}
            </button>
            <Link
              to="/moments/create"
              className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-sm font-semibold text-zinc-100 transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-300"
            >
              <Plus size={16} />
              <span className="hidden sm:inline">Create</span>
            </Link>
          </div>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden px-4 md:hidden"
            >
              <div className="relative pb-3">
                <Search className="absolute left-3.5 top-[18px] -translate-y-1/2 text-zinc-400" size={15} />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search titles, places, tags"
                  className="w-full rounded-full border border-zinc-300 bg-transparent py-2 pl-10 pr-4 text-sm outline-none focus:border-zinc-950 dark:border-zinc-800 dark:focus:border-zinc-100"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Page */}
      <main className="mx-auto w-full max-w-7xl px-2 pb-36 pt-10 sm:px-6 sm:pt-14">
        {/* Masthead */}
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl">Stories, Places & Perspectives</h1>
          <p className="mt-3 text-base text-zinc-500 sm:text-lg">
            {activeTab === 'explore' && 'Moments, journeys and ideas from the community.'}
            {activeTab === 'my-entries' && 'Everything you have written. Tap an entry to read it.'}
            {activeTab === 'saved' && 'The entries you wanted to come back to.'}
          </p>
        </div>

        {/* Category filter */}
        <div className="mt-8 flex justify-center">
          <div role="group" aria-label="Filter by type" className="-mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            {categories.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setCategory(id)}
                aria-pressed={category === id}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-zinc-100 ${
                  category === id
                    ? 'border-zinc-950 bg-zinc-950 text-zinc-100 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                    : 'border-zinc-300 text-zinc-600 hover:border-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-100'
                }`}
              >
                <Icon size={15} /> {label}
              </button>
            ))}
          </div>
        </div>

        {/* Feed */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeTab}-${category}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-10 flex max-w-4xl flex-col items-center gap-5 "
          >
            {currentCards.map((card) => (
              <div key={card._id} className="relative mx-auto flex w-full max-w-3xl justify-center [&>*:first-child]:mx-auto">
                <FeedCard card={card} onClick={() => setSelectedEntry(card)} />

                {/* Edit / delete live on the card, only in "My entries" */}
                {isOwn && (
                  <div className="absolute right-3 top-3 z-20 flex gap-1.5">
                    <button
                      onClick={(e) => { e.stopPropagation(); setEntryToEdit(card); }}
                      aria-label={`Edit ${card.title}`}
                      className="rounded-full bg-zinc-100/95 p-2 text-zinc-800 shadow-sm backdrop-blur transition-colors hover:bg-zinc-950 hover:text-zinc-100 dark:bg-zinc-950/90 dark:text-zinc-200 dark:hover:bg-zinc-100 dark:hover:text-zinc-950"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); setEntryToDelete(card); }}
                      aria-label={`Delete ${card.title}`}
                      className="rounded-full bg-zinc-100/95 p-2 text-zinc-800 shadow-sm backdrop-blur transition-colors hover:bg-red-600 hover:text-white dark:bg-zinc-950/90 dark:text-zinc-200"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                )}
              </div>
            ))}

            {currentCards.length === 0 && (
              <div className="flex flex-col items-center gap-4 py-16 text-center">
                <p className="max-w-xs text-zinc-500">
                  {query ? `No entries match “${query}”.` : emptyCopy[activeTab]}
                </p>
                {!query && activeTab !== 'saved' && (
                  <Link
                    to="/moments/create"
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-950 px-5 py-2.5 text-sm font-semibold hover:bg-zinc-950 hover:text-zinc-100 dark:border-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-zinc-950"
                  >
                    <Plus size={16} /> Write a moment
                  </Link>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating dock: replaces the sidebar */}
      <nav
        aria-label="Journal sections"
        className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
      >
        <div className="flex gap-1 rounded-full border border-zinc-300 bg-zinc-100/90 p-1.5 shadow-xl backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/90">
          {tabs.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors sm:px-5 ${
                  active ? 'text-zinc-100 dark:text-zinc-950' : 'text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="dock-pill"
                    className="absolute inset-0 rounded-full bg-zinc-950 dark:bg-zinc-100"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <Icon size={17} className="relative" />
                {/* Label only on the active tab for small screens */}
                <span className={`relative ${active ? 'inline' : 'hidden sm:inline'}`}>{label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Overlays */}
      <Lightbox entry={selectedEntry} onClose={() => setSelectedEntry(null)} />
      <EditBottomSheet isOpen={!!entryToEdit} entry={entryToEdit} onClose={() => setEntryToEdit(null)} />
      <DeleteModal
        isOpen={!!entryToDelete}
        entry={entryToDelete}
        onClose={() => setEntryToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default JournalPage;