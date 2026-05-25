import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, Film, ShoppingBag, Play, Award, LayoutGrid, Store } from 'lucide-react';
import Lightbox from './components/Lightbox'; // Adjust path if needed
import { fetchPostsService } from '../../service/media.service.js';

const TABS = [
  { id: 'all',      label: 'All',      icon: LayoutGrid  },
  { id: 'artworks', label: 'Artworks', icon: ImageIcon   },
  { id: 'videos',   label: 'Videos',   icon: Play        },
  { id: 'store',    label: 'Store',    icon: Store },
];

const getSpanClass = (index) => {
  if (index % 7 === 0) return 'col-span-2 row-span-2';
  if (index % 4 === 1) return 'row-span-2';
  if (index % 6 === 3) return 'col-span-2 md:col-span-1'; 
  return 'col-span-1 row-span-1';
};

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.055 } },
};

const cardVariants = {
  hidden:  { opacity: 0, y: 16, scale: 0.97 },
  visible: { opacity: 1, y: 0,  scale: 1,   transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:    { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
};

export default function UserCollection() {
  const [activeTab,    setActiveTab]    = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);
  const [uploads,      setUploads]      = useState([]);
  const [loading,      setLoading]      = useState(true);
  const [error,        setError]        = useState(null);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setLoading(true);
        const formattedData = await fetchPostsService();
        setUploads(formattedData);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch posts:", err);
        setError(err.message || "Failed to fetch posts.");
      } finally {
        setLoading(false);
      }
    };
    loadPosts();
  }, []);

  const filtered = activeTab === 'all' 
    ? uploads 
    : uploads.filter((u) => u.category === activeTab);

  return (
    <div className="lg:col-span-9 w-full min-h-0">

      {/* ── Tabs (Horizontally scrollable on mobile) ── */}
      <div 
        className="flex items-center gap-1 border-b border-zinc-200 dark:border-zinc-800 mb-6 w-full overflow-x-auto whitespace-nowrap"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <style>{`div::-webkit-scrollbar { display: none; }`}</style>
        
        {TABS.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`relative py-3 px-4 text-sm font-medium flex items-center gap-2 transition-colors duration-200 shrink-0 ${
                active ? 'text-zinc-900 dark:text-white' : 'text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
              }`}
            >
              <Icon size={15} strokeWidth={active ? 2.2 : 1.8} />
              {label}
              
              {active && (
                <motion.span
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-zinc-900 dark:bg-white rounded-full"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* ── Error State ── */}
      {!loading && error && (
        <div className="py-24 text-center text-red-400 text-sm bg-red-50 dark:bg-red-900/10 rounded-md border border-red-100 dark:border-red-900/20">
          {error}
        </div>
      )}

      {/* ── Loading Skeleton Grid ── */}
      {loading && (
        <div className="grid grid-cols-3 xl:grid-cols-4 gap-1 auto-rows-[140px] sm:auto-rows-[180px] lg:auto-rows-[210px] grid-flow-dense w-full">
          {Array.from({ length: 8 }).map((_, i) => (
            <div 
              key={i} 
              className={`${getSpanClass(i)} rounded-md bg-zinc-200 dark:bg-zinc-800/80 animate-pulse`} 
            />
          ))}
        </div>
      )}

      {/* ── Data Grid ── */}
      {!loading && !error && (
        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div
              key={activeTab}
              variants={gridVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="grid grid-cols-3 xl:grid-cols-4 gap-1 auto-rows-[140px] sm:auto-rows-[180px] lg:auto-rows-[210px] grid-flow-dense w-full"
            >
              {filtered.map((item, index) => (
                <motion.div
                  key={item.id}
                  layoutId={`card-${item.id}`}
                  variants={cardVariants}
                  onClick={() => setSelectedItem(item)}
                  className={`${getSpanClass(index)} relative overflow-hidden bg-zinc-100 dark:bg-zinc-900 group cursor-pointer`}
                >
                  {/* Media: Handle Video vs Image */}
                  {item.isVideo && item.coverImage ? (
                    // By appending #t=0.1, the browser loads the first frame of the video automatically
                    <video
                      src={`${item.coverImage}#t=0.1`}
                      preload="metadata"
                      muted
                      playsInline
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  ) : item.coverImage ? (
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-zinc-300 dark:text-zinc-700">
                      <ImageIcon size={28} strokeWidth={1.4} />
                    </div>
                  )}

                  {/* Permanent readable gradient overlay for the title */}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 group-hover:opacity-90" />

                  {/* Additional dark overlay that fades in slightly on hover for the whole image */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />

                  {/* Permanent Title with a smooth slight bump on hover */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 transition-transform duration-500 ease-out group-hover:-translate-y-1">
                    <p className="text-white text-[13px] font-medium leading-tight line-clamp-2 drop-shadow-md font-Quicksand">
                      {item.title || "Untitled"}
                    </p>
                  </div>

                  {/* Multiple images indicator */}
                  {item.mediaFiles.length > 1 && (
                     <div className="absolute top-2.5 right-2.5 bg-black/60 backdrop-blur-md text-white px-2 py-1 rounded-md text-[10px] font-bold shadow-sm">
                       1/{item.mediaFiles.length}
                     </div>
                  )}

                  {/* Video play icon (centered, grows slightly on hover) */}
                  {item.isVideo && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                      <div className="bg-black/30 backdrop-blur-md border border-white/20 p-3.5 rounded-full text-white shadow-lg transform transition-all duration-500 ease-out scale-95 group-hover:scale-105 group-hover:bg-black/40">
                        <Play fill="currentColor" size={22} className="ml-1" />
                      </div>
                    </div>
                  )}

                  {/* Price badge */}
                  {item.price && (
                    <div className="absolute top-2.5 left-2.5 bg-white/90 backdrop-blur-md dark:bg-zinc-900/90 text-zinc-900 dark:text-white text-[11px] font-semibold px-2.5 py-1 rounded-full border border-zinc-200/50 dark:border-zinc-700/50 shadow-sm transition-opacity duration-300">
                      {item.price}
                    </div>
                  )}

                  {/* Award badge */}
                  {item.isAwardWinning && (
                    <div className="absolute top-2.5 right-2.5 bg-amber-400/90 backdrop-blur-sm text-amber-900 p-1.5 rounded-full shadow-sm">
                      <Award size={12} strokeWidth={2.5} />
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key={`empty-${activeTab}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-24 w-full text-zinc-400 dark:text-zinc-600 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-md"
            >
              {activeTab === 'all'      && <LayoutGrid  size={40} className="mb-4 opacity-50" />}
              {activeTab === 'artworks' && <ImageIcon   size={40} className="mb-4 opacity-50" />}
              {activeTab === 'videos'   && <Film        size={40} className="mb-4 opacity-50" />}
              {activeTab === 'store'    && <ShoppingBag size={40} className="mb-4 opacity-50" />}
              <p className="text-sm font-medium">No {activeTab === 'all' ? 'posts' : activeTab} published yet.</p>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {selectedItem && (
          <Lightbox item={selectedItem} onClose={() => setSelectedItem(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}