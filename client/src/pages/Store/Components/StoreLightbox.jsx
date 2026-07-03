import React, { useState } from 'react';
import {  AnimatePresence, motion } from 'framer-motion';
import { 
  X, Heart, Bookmark, Eye, Send, ShoppingCart, 
  ChevronLeft, ChevronRight, Image as ImageIcon, Share2
} from 'lucide-react';

export default function StoreLightbox({ item, onClose, user, addToCart, defaultAvatar }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Normalize media files (fallback to coverImage if mediaFiles is missing)
  const mediaList = item?.mediaFiles?.length > 0 
    ? item.mediaFiles 
    : [{ url: item?.coverImage, type: item?.isVideo ? 'video' : 'image' }];

  const nextMedia = () => {
    setCurrentIndex((prev) => (prev + 1) % mediaList.length);
  };

  const prevMedia = () => {
    setCurrentIndex((prev) => (prev - 1 + mediaList.length) % mediaList.length);
  };

  const currentMedia = mediaList[currentIndex];

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 28, stiffness: 220 }}
        className="fixed inset-0 z-[100] bg-white dark:bg-zinc-950 flex flex-col md:flex-row overflow-y-auto md:overflow-hidden"
      >
        {/* Mobile Close Button */}
        <button 
          onClick={onClose} 
          className="md:hidden fixed top-4 right-4 z-50 w-10 h-10 flex items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md hover:bg-black/60 transition-colors shadow-md"
        >
          <X size={20} />
        </button>

        {/* ─── Left Side: Media Window ─── */}
        <div className="relative w-full md:w-3/5 lg:w-2/3 h-[65vh] md:h-full flex items-center justify-center border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800 flex-shrink-0 overflow-hidden bg-zinc-100 dark:bg-zinc-950">
          
          {/* 1. Dynamic Ambient Background */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`bg-${currentIndex}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
            >
              {currentMedia?.type === 'video' ? (
                <video src={currentMedia.url} className="w-full h-full object-cover blur-[60px] scale-125 opacity-60 dark:opacity-40" />
              ) : currentMedia?.url ? (
                <img src={currentMedia.url} alt="" className="w-full h-full object-cover blur-[60px] scale-125 opacity-60 dark:opacity-40" />
              ) : null}
              
              {/* Frosted Glass Overlay */}
              <div className="absolute inset-0 bg-white/40 dark:bg-zinc-950/60 backdrop-blur-2xl" />
              
              {/* Subtle Spotlight Gradient */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/5 dark:to-black/40" />
            </motion.div>
          </AnimatePresence>

          {/* 2. Main Foreground Media */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative z-10 w-full h-full flex items-center justify-center p-4 sm:p-8 "
            >
              {currentMedia?.type === 'video' ? (
                <video 
                  src={currentMedia.url} 
                  controls 
                  autoPlay 
                  loop
                  className="max-w-full max-h-full object-contain rounded-lg shadow-2xl ring-1 ring-black/5 dark:ring-white/10" 
                />
              ) : currentMedia?.url ? (
                <img 
                  src={currentMedia.url} 
                  alt={`${item.title} - ${currentIndex + 1}`} 
                  className="max-w-full max-h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)] dark:drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] border" 
                />
              ) : (
                <ImageIcon size={64} className="text-zinc-400 dark:text-zinc-600 drop-shadow-md" />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Combined Carousel Control Station */}
          {mediaList.length > 1 && (
            <div className="absolute bottom-4 right-4 z-30 flex items-center gap-1 bg-black/50 backdrop-blur-xl p-0.5 rounded-xl shadow-lg border border-white/20">
              <button 
                onClick={prevMedia}
                className="p-2 text-white/90 hover:text-white hover:bg-white/20 active:scale-95 rounded-lg transition-all"
                aria-label="Previous image"
              >
                <ChevronLeft size={20} strokeWidth={2.5} />
              </button>
              
              <span className="text-[11px] font-bold text-white tracking-tighter px-2 min-w-[36px] text-center font-Quicksand select-none drop-shadow-sm">
                {currentIndex + 1} / {mediaList.length}
              </span>

              <button 
                onClick={nextMedia}
                className="p-2 text-white/90 hover:text-white hover:bg-white/20 active:scale-95 rounded-lg transition-all"
                aria-label="Next image"
              >
                <ChevronRight size={20} strokeWidth={2.5} />
              </button>
            </div>
          )}
        </div>

        {/* ─── Right Side: Details Window ─── */}
        <div className="w-full md:w-2/5 lg:w-1/3 flex flex-col bg-white dark:bg-zinc-950 pb-32.5 md:pb-0 md:h-full relative z-20 shadow-[-10px_0_30px_rgba(0,0,0,0.05)] dark:shadow-[-10px_0_30px_rgba(0,0,0,0.3)]">
          
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b border-zinc-100 dark:border-zinc-800/60 md:shrink-0 sticky top-0 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md z-10">
            <div className="flex items-center gap-3">
              <img 
                src={item.author?.avatar || item.author?.profileImage || user?.profilePicture || user?.avatar || defaultAvatar} 
                alt="Artist" 
                className="w-10 h-10 rounded-full object-cover border border-zinc-200 dark:border-zinc-700" 
              />
              <div className="flex flex-col leading-tight">
                <span className="text-[14px] font-bold text-zinc-900 dark:text-zinc-100 font-Quicksand">
                  {item.author?.name || item.author?.username || user?.username || user?.name || "Anonymous"}
                </span>
                <span className="text-xs italic text-zinc-500 font-Playfair">
                  {item.tags?.[0] || 'Mixed Media'}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="text-sm font-bold text-zinc-900 dark:text-white hover:text-zinc-600 dark:hover:text-zinc-400 transition-colors font-Quicksand">Follow</button>
              <span className="hidden md:block w-px h-4 bg-zinc-200 dark:bg-zinc-700" />
              <button onClick={onClose} className="hidden md:flex text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Information Field */}
          <div className="flex-1 md:overflow-y-auto p-6 no-scrollbar">
            <div className="flex items-start justify-between gap-3 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 leading-snug tracking-tight mb-1 font-Quicksand">
                  {item.title || "Untitled"}
                </h2>
                {/* <p className="text-xl font-bold text-zinc-500 dark:text-zinc-400 underline">{item.price}</p>
                <p className="text-sm flex items-center gap-2 font-Quicksand font-bold text-zinc-500 dark:text-zinc-400 pb-2"><span>Stocks:</span>{item.stocks}</p> */}
<div className="flex items-center gap-3 mt-3">
  
  {/* Price Card */}
  <div className="px-4 py-2 rounded-2xl bg-gradient-to-br from-zinc-100 to-zinc-50 dark:from-zinc-900 dark:to-zinc-800 border border-zinc-200 dark:border-zinc-700 shadow-sm">
    <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 font-bold font-Quicksand">
      Price
    </p>

    <div className="flex items-end gap-1">
      <span className="text-2xl font-black text-zinc-900 dark:text-white font-Quicksand">
        {item.price}
      </span>
    </div>
  </div>

  {/* Stock Card */}
  <div className="px-4 py-2 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
    <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 font-bold font-Quicksand">
      Availability
    </p>

    <div className="flex items-center gap-2 mt-1">
      <div
        className={`w-2 h-2 rounded-full ${
          item.stocks > 0
            ? "bg-emerald-500 animate-pulse"
            : "bg-red-500"
        }`}
      />

      <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300 font-Quicksand">
        {item.stocks > 0
          ? `${item.stocks} in stock`
          : "Out of stock"}
      </span>
    </div>
  </div>

</div>
              </div>
              <div className="flex items-center gap-1">
                <button className="p-2.5 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors group">
                  <Heart size={20} strokeWidth={1.5} className="text-zinc-400 group-hover:text-[#b06060]" />
                </button>
                <button className="p-2.5 rounded-xl text-zinc-400 hover:text-zinc-900 hover:bg-zinc-50 dark:hover:text-white dark:hover:bg-zinc-900 transition-colors">
                  <Share2 size={20} strokeWidth={1.5} />
                </button>
                <button className="p-2.5 rounded-xl text-zinc-400 hover:text-zinc-900 hover:bg-zinc-50 dark:hover:text-white dark:hover:bg-zinc-900 transition-colors">
                  <Bookmark size={20} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            <p className="text-zinc-600 dark:text-zinc-400 text-[14px] leading-relaxed mb-6 font-Playfair">
              {item.description || "No description provided for this item."}
            </p>


            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div className="flex flex-wrap gap-2">
                {item.tags?.map((tag) => (
                  <span key={tag} className="px-2 py-1 bg-zinc-100 dark:bg-zinc-900 rounded-md text-zinc-500 dark:text-zinc-400 text-xs font-bold tracking-wide font-Quicksand">
                    #{tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-1.5 text-zinc-400">
                <Eye size={16} strokeWidth={1.5} />
                <span className="text-sm font-bold font-Quicksand">
                  {(item.viewsCount || 0).toLocaleString()}
                </span>
              </div>
            </div>
            
            <div className="flex items-center gap-2 mb-6">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider font-Quicksand">Reviews</span>
              <div className="flex-1 h-px bg-zinc-100 dark:bg-zinc-800/60"></div>
            </div>
            <div className="text-sm text-zinc-400 italic font-sans">No reviews yet. Be the first...</div>
          </div>

          {/* Mobile-Sticky & Desktop-Fixed Footer Action Sheet */}
          <div className="fixed bottom-0 left-0 right-0 md:relative p-5 border-t border-zinc-100 dark:border-zinc-800/60 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-lg shadow-[0_-4px_12px_rgba(0,0,0,0.03)] z-40 md:z-10">
            <div className="max-w-7xl mx-auto flex flex-col gap-3">
              <div className="flex items-center gap-3 bg-zinc-50 dark:bg-zinc-900/50 px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800">
                <img 
                  src={user?.profilePicture || user?.avatar || defaultAvatar} 
                  className="w-7 h-7 rounded-full object-cover border border-zinc-200/60 dark:border-zinc-700/60" 
                  alt="Your profile" 
                />
                <input 
                  type="text" 
                  placeholder="Leave a quiet thought…" 
                  className="flex-1 bg-transparent border-none outline-none text-sm italic text-zinc-600 dark:text-zinc-300 placeholder:text-zinc-400 font-Playfair" 
                />
                <button className="text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
                  <Send size={16} />
                </button>
              </div>
              
              <button 
                onClick={() => { addToCart(item); onClose(); }} 
                className="w-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 py-3.5 rounded-xl text-sm font-bold shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2 font-Quicksand"
              >
                Add to Cart <ShoppingCart size={18} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}