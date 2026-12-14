import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Tag, Heart, MessageCircle, Share2, Eye,
  ChevronLeft, ChevronRight, ChevronUp, Play,
  Maximize2, Minimize2, Sparkles, ShoppingBag, Layers,
} from 'lucide-react';
import ShareModal from '../../../components/models/share.model';
import { getProfileInfo } from '../../../service/profile.service';

const fmt = (n) =>
  n ? Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(n) : '0';

const formatPrice = (price) => {
  if (price === null || price === undefined || price === '') return null;
  const raw = String(price).trim();
  if (/^\d+(\.\d+)?$/.test(raw)) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(Number(raw));
  }
  return raw;
};

const EASE = [0.22, 1, 0.36, 1];
const SWIPE_POWER = 7500;

const stageVariants = {
  enter: (dir) => ({
    x: dir === 0 ? 0 : dir > 0 ? 80 : -80,
    opacity: 0,
    scale: 0.97,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir) => ({
    x: dir === 0 ? 0 : dir > 0 ? -80 : 80,
    opacity: 0,
    scale: 0.97,
  }),
};

export default function Lightbox({ item, onClose }) {
  const [[currentIndex, direction], setSlide] = useState([0, 0]);
  const [showInfo, setShowInfo] = useState(false);
  const [zenMode, setZenMode] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeBurst, setLikeBurst] = useState(false);
  const [openShare, setOpenShare] = useState(false);
  const [user, setUser] = useState(null);
  const lastTapRef = useRef(0);

  const mediaFiles = item?.mediaFiles || [];
  const total = mediaFiles.length;
  const hasMultiple = total > 1;
  const currentMedia = mediaFiles[currentIndex];
  const isVideo = currentMedia?.type === 'video';

  // // Store & stock normalization
  const formattedPrice = formatPrice(item?.price);
  const isForSale = Boolean(
    item?.isForSale ||
    item?.forSale ||
    item?.category === 'store' ||
    formattedPrice
  );

  const rawStock = item?.stocks ?? item?.availableStock ?? item?.quantity ?? item?.countInStock;
  const hasStockInfo = rawStock !== undefined && rawStock !== null && rawStock !== '';
  const stockCount = hasStockInfo && !Number.isNaN(Number(rawStock)) ? Number(rawStock) : null;
  const isOutOfStock = stockCount !== null && stockCount <= 0;
  const isLowStock = stockCount !== null && stockCount > 0 && stockCount <= 3;

  const stockLabel = isOutOfStock
    ? 'Sold out'
    : stockCount !== null
    ? `${stockCount} in stock`
    : 'Available';


  // Store & stock normalization
// const formattedPrice = formatPrice(item?.price);

// const isForSale = Boolean(
//   item?.isForSale ||
//   item?.forSale ||
//   item?.category === 'store' ||
//   formattedPrice
// );

// const rawStock =
//   item?.stocks ??
//   item?.availableStock ??
//   item?.quantity ??
//   item?.countInStock;

// const stockLabel =
//   rawStock !== undefined && rawStock !== null && rawStock !== ''
//     ? `${rawStock} in stock`
//     : null;

   // Reset state when opening a new item
   useEffect(() => {
    setSlide([0, 0]);
    setShowInfo(false);
    setZenMode(false);
    setLiked(Boolean(item?.isLiked));
  }, [item]);

  // Fetch fallback profile info
  useEffect(() => {
    let active = true;
    const getProfile = async () => {
      try {
        const profileData = await getProfileInfo();
        if (active) setUser(profileData?.user || null);
      } catch (error) {
        console.error('Failed to fetch user', error);
      }
    };
    getProfile();
    return () => {
      active = false;
    };
  }, []);

  // Lock body scroll
  useEffect(() => {
    if (!item) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [item]);

  const stepSlide = (dir) => {
    if (!hasMultiple) return;
    setSlide([(currentIndex + dir + total) % total, dir]);
  };

  const jumpToSlide = (idx) => {
    if (idx === currentIndex) return;
    setSlide([idx, idx > currentIndex ? 1 : -1]);
  };

  // Keyboard shortcuts
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (zenMode) setZenMode(false);
        else if (showInfo) setShowInfo(false);
        else onClose();
      } else if (e.key === 'ArrowRight' && hasMultiple) {
        stepSlide(1);
      } else if (e.key === 'ArrowLeft' && hasMultiple) {
        stepSlide(-1);
      } else if (e.key.toLowerCase() === 'i') {
        setShowInfo((prev) => !prev);
      } else if (e.key.toLowerCase() === 'f') {
        setZenMode((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!item) return null;

  const authorName =
    item?.author?.username ||
    item?.author?.name ||
    (typeof item?.author === 'string' ? item.author : '') ||
    item?.nickname ||
    user?.username ||
    'Creator';

  const authorAvatar =
    item?.author?.avatar ||
    item?.author?.profilePic ||
    item?.author?.image ||
    user?.avatar ||
    null;

  const displayedLikes =
    (item?.likesCount || 0) + (liked && !item?.isLiked ? 1 : !liked && item?.isLiked ? -1 : 0);

  const triggerLikeBurst = () => {
    if (!liked) setLiked(true);
    setLikeBurst(true);
    setTimeout(() => setLikeBurst(false), 650);
  };

  const handleStageTap = () => {
    if (isVideo) return;
    const now = Date.now();
    if (now - lastTapRef.current < 280) {
      triggerLikeBurst();
    }
    lastTapRef.current = now;
  };

  const mediaHeightClass = zenMode
    ? 'max-h-[88vh] max-w-[94vw]'
    : hasMultiple
    ? 'max-h-[58vh] max-w-[90vw] sm:max-h-[62vh] sm:max-w-[82vw]'
    : 'max-h-[64vh] max-w-[90vw] sm:max-h-[68vh] sm:max-w-[82vw]';

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.26, ease: EASE }}
      className="fixed inset-0 z-[100] flex flex-col overflow-hidden bg-zinc-100/95 font-Quicksand text-zinc-900 backdrop-blur-2xl dark:bg-zinc-950/95 dark:text-white"
    >
      {/* Subtle Ambient Backdrop */}
      {!isVideo && currentMedia?.url && (
        <img
          src={currentMedia.url}
          alt=""
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-20 blur-3xl saturate-150 dark:opacity-25"
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.08)_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />

      {/* ── Top Floating Exhibition HUD ── */}
      <AnimatePresence>
        {!zenMode && (
          <motion.header
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="relative z-[120] flex items-center justify-between px-4 pt-[max(0.85rem,env(safe-area-inset-top))] sm:px-6"
          >
            {/* Left: Creator Pill */}
            <div className="flex items-center gap-2.5 rounded-full border border-zinc-300/90 bg-white/90 py-1.5 pl-1.5 pr-3.5 shadow-md backdrop-blur-xl dark:border-zinc-700/80 dark:bg-zinc-900/90">
              <div className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-zinc-900 text-[11px] font-bold text-white dark:bg-zinc-100 dark:text-zinc-900">
                {authorAvatar ? (
                  <img src={authorAvatar} alt={authorName} className="h-full w-full object-cover" />
                ) : (
                  authorName.slice(0, 2).toUpperCase()
                )}
              </div>
              <span className="max-w-[140px] truncate text-xs font-bold tracking-wide text-zinc-900 sm:max-w-[200px] dark:text-zinc-100">
                @{authorName}
              </span>
            </div>

            {/* Center: Format & Counter Pill */}
            <div className="hidden items-center gap-2 rounded-full border border-zinc-300/90 bg-white/90 px-3.5 py-1.5 text-xs font-bold tracking-wider text-zinc-800 shadow-md backdrop-blur-xl sm:flex dark:border-zinc-700/80 dark:bg-zinc-900/90 dark:text-zinc-200">
              <span className="text-[10px] uppercase text-zinc-500 dark:text-zinc-400">
                {isForSale ? 'Store' : isVideo ? 'Video' : 'Artwork'}
              </span>
              {hasMultiple && (
                <>
                  <span className="h-3 w-px bg-zinc-300 dark:bg-zinc-700" />
                  <span>
                    {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                  </span>
                </>
              )}
            </div>

            {/* Right: Clean Stage & Close Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowInfo(false);
                  setZenMode(true);
                }}
                title="Clean stage mode (F)"
                aria-label="Clean stage mode"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300/90 bg-white/90 text-zinc-800 shadow-md backdrop-blur-xl transition-all hover:border-zinc-900 hover:bg-zinc-900 hover:text-white active:scale-95 dark:border-zinc-700/80 dark:bg-zinc-900/90 dark:text-zinc-100 dark:hover:border-white dark:hover:bg-white dark:hover:text-zinc-900"
              >
                <Maximize2 size={17} />
              </button>

              <button
                type="button"
                onClick={onClose}
                title="Close (Esc)"
                aria-label="Close lightbox"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300/90 bg-white/90 text-zinc-800 shadow-md backdrop-blur-xl transition-all hover:border-rose-600 hover:bg-rose-600 hover:text-white active:scale-95 dark:border-zinc-700/80 dark:bg-zinc-900/90 dark:text-zinc-100 dark:hover:border-rose-500 dark:hover:bg-rose-500 dark:hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Restore HUD button when in Clean Stage Mode */}
      {zenMode && (
        <button
          type="button"
          onClick={() => setZenMode(false)}
          title="Exit clean stage (F)"
          className="fixed right-4 top-4 z-[130] flex items-center gap-1.5 rounded-full border border-zinc-300/90 bg-white/95 px-3.5 py-2 text-xs font-bold text-zinc-900 shadow-lg backdrop-blur-xl transition-all hover:bg-zinc-900 hover:text-white dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-white dark:hover:bg-white dark:hover:text-zinc-900"
        >
          <Minimize2 size={15} />
          <span>Show HUD</span>
        </button>
      )}

      {/* ── Main Center Media Stage ── */}
      <div
        onClick={() => showInfo && setShowInfo(false)}
        className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-2 sm:px-10"
      >
        <div className="flex max-h-full max-w-full flex-col items-center justify-center">
          {/* Animated Media Slide (Only the media inside transitions) */}
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={stageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: EASE }}
              drag={!isVideo && hasMultiple ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              onDragEnd={(_, { offset, velocity }) => {
                const power = Math.abs(offset.x) * velocity.x;
                if (power < -SWIPE_POWER || offset.x < -65) stepSlide(1);
                else if (power > SWIPE_POWER || offset.x > 65) stepSlide(-1);
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleStageTap();
              }}
              className={`relative flex items-center justify-center ${
                !isVideo && hasMultiple ? 'cursor-grab active:cursor-grabbing' : ''
              }`}
            >
              {/* Framed Media Box */}
              <div className="relative overflow-hidden rounded-2xl border border-zinc-300/80 bg-white/90 p-1.5 shadow-[0_24px_70px_rgba(0,0,0,0.2)] backdrop-blur-md dark:border-zinc-700/80 dark:bg-zinc-900/90 dark:shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
                {isVideo ? (
                  <video
                    src={currentMedia.url}
                    controls
                    autoPlay
                    playsInline
                    className={`block rounded-xl bg-black object-contain ${mediaHeightClass}`}
                  />
                ) : (
                  <img
                    src={currentMedia?.url}
                    alt={item.title || 'Post media'}
                    draggable={false}
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      triggerLikeBurst();
                    }}
                    className={`block select-none rounded-xl object-contain ${mediaHeightClass}`}
                  />
                )}

                {/* Double-tap Heart Burst Feedback */}
                <AnimatePresence>
                  {likeBurst && (
                    <motion.div
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1.15, opacity: 1 }}
                      exit={{ scale: 1.4, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="pointer-events-none absolute inset-0 flex items-center justify-center"
                    >
                      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-rose-500/95 text-white shadow-2xl">
                        <Heart size={38} className="fill-current" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Fixed External Carousel Toggle (Outside & Below the Image Box) */}
          {hasMultiple && !zenMode && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-2.5 flex w-full items-center justify-end gap-2 px-1"
            >
              <span className="rounded-full border border-zinc-300/80 bg-white/85 px-2.5 py-1 text-[11px] font-bold tracking-wider text-zinc-600 backdrop-blur-md sm:hidden dark:border-zinc-700/80 dark:bg-zinc-900/85 dark:text-zinc-300">
                {currentIndex + 1} / {total}
              </span>
              <div className="flex items-center overflow-hidden rounded-full border border-zinc-300/90 bg-white/95 shadow-lg backdrop-blur-xl dark:border-zinc-700 dark:bg-zinc-900/95">
                <button
                  type="button"
                  onClick={() => stepSlide(-1)}
                  aria-label="Previous media"
                  title="Previous (←)"
                  className="flex h-9 w-10 items-center justify-center text-zinc-800 transition-colors hover:bg-zinc-900 hover:text-white active:scale-95 dark:text-zinc-100 dark:hover:bg-white dark:hover:text-zinc-900"
                >
                  <ChevronLeft size={18} strokeWidth={2.3} />
                </button>
                <span className="h-4 w-px bg-zinc-300 dark:bg-zinc-700" />
                <button
                  type="button"
                  onClick={() => stepSlide(1)}
                  aria-label="Next media"
                  title="Next (→)"
                  className="flex h-9 w-10 items-center justify-center text-zinc-800 transition-colors hover:bg-zinc-900 hover:text-white active:scale-95 dark:text-zinc-100 dark:hover:bg-white dark:hover:text-zinc-900"
                >
                  <ChevronRight size={18} strokeWidth={2.3} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Expandable Bento Drawer Backdrop ── */}
      <AnimatePresence>
        {showInfo && !zenMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowInfo(false)}
            className="fixed inset-0 z-[115] bg-black/40 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>

      {/* ── Bottom Floating Bento Console & Story Drawer ── */}
      <AnimatePresence>
        {!zenMode && (
          <motion.div
            initial={{ y: 32, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 32, opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="relative z-[120] mx-auto w-full max-w-3xl px-3 pb-[max(0.85rem,env(safe-area-inset-bottom))] sm:px-6"
          >
            {/* Expanded Bento Story & Metadata Drawer (Full-Width Stacked Rows) */}
            <AnimatePresence>
              {showInfo && (
                <motion.div
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="mb-2.5 max-h-[60vh] overflow-y-auto rounded-3xl border border-zinc-300/90 bg-white/95 p-4 shadow-2xl backdrop-blur-2xl sm:p-5 [&::-webkit-scrollbar]:hidden dark:border-zinc-700/80 dark:bg-zinc-900/95"
                >
                  <div className="flex flex-col gap-2.5">
                    {/* Row 1: Full-Width Post Story */}
                    <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
                      <div className="mb-1.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                        <Sparkles size={12} />
                        <span>{isForSale ? 'Edition Story' : 'Post Story'}</span>
                      </div>
                      <h2 className="text-lg font-bold leading-snug text-zinc-900 sm:text-xl dark:text-white">
                        {item.title || 'Untitled Post'}
                      </h2>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                        {item.description || 'No caption provided for this post.'}
                      </p>
                    </div>

                    {/* Row 1.5: Price & Available Stock Bento Strip (Store / For-Sale Items) */}
                    {isForSale && (
                      <div className="grid grid-cols-2 gap-2.5">
                        {/* Price Card */}
                        <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 px-3.5 py-3 dark:border-zinc-800 dark:bg-zinc-950/80">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900">
                            <ShoppingBag size={16} strokeWidth={2} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-base font-bold leading-tight text-zinc-900 dark:text-white">
                              {formattedPrice || 'Price on request'}
                            </p>
                            <p className="mt-0.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                              Listing Price
                            </p>
                          </div>
                        </div>

                        {/* Available Stock Card */}
                        <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 px-3.5 py-3 dark:border-zinc-800 dark:bg-zinc-950/80">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white shadow-xs dark:bg-zinc-900">
                            <Layers size={16} strokeWidth={2} className="text-zinc-700 dark:text-zinc-300" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`h-2 w-2 shrink-0 rounded-full ${
                                  isOutOfStock
                                    ? 'bg-rose-500'
                                    : isLowStock
                                    ? 'bg-amber-500'
                                    : 'bg-emerald-500'
                                }`}
                              />
                              <p className="truncate text-base font-bold leading-tight text-zinc-900 dark:text-white">
                                {stockLabel}
                              </p>
                            </div>
                            <p className="mt-0.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                              Availability
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Row 2: Full-Width 4-Column Metrics & Share Bar */}
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {/* Likes */}
                      <button
                        type="button"
                        onClick={() => setLiked((v) => !v)}
                        className="group flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 px-3.5 py-3 text-left transition-all hover:border-rose-300 hover:bg-rose-50/70 active:scale-[0.98] dark:border-zinc-800 dark:bg-zinc-950/80 dark:hover:border-rose-500/40 dark:hover:bg-rose-500/10"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white shadow-xs dark:bg-zinc-900">
                          <Heart
                            size={17}
                            strokeWidth={1.9}
                            className={
                              liked
                                ? 'fill-rose-500 text-rose-500'
                                : 'text-zinc-600 transition-colors group-hover:text-rose-500 dark:text-zinc-400'
                            }
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-base font-bold leading-tight text-zinc-900 dark:text-white">
                            {fmt(displayedLikes)}
                          </p>
                          <p className="mt-0.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                            Likes
                          </p>
                        </div>
                      </button>

                      {/* Comments */}
                      <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 px-3.5 py-3 dark:border-zinc-800 dark:bg-zinc-950/80">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white shadow-xs dark:bg-zinc-900">
                          <MessageCircle size={17} strokeWidth={1.9} className="text-zinc-600 dark:text-zinc-400" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-base font-bold leading-tight text-zinc-900 dark:text-white">
                            {fmt(item.commentsCount)}
                          </p>
                          <p className="mt-0.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                            Comments
                          </p>
                        </div>
                      </div>

                      {/* Views */}
                      <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 px-3.5 py-3 dark:border-zinc-800 dark:bg-zinc-950/80">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white shadow-xs dark:bg-zinc-900">
                          <Eye size={17} strokeWidth={1.9} className="text-zinc-600 dark:text-zinc-400" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-base font-bold leading-tight text-zinc-900 dark:text-white">
                            {fmt(item.viewsCount)}
                          </p>
                          <p className="mt-0.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                            Views
                          </p>
                        </div>
                      </div>

                      {/* Share */}
                      <button
                        type="button"
                        onClick={() => setOpenShare(true)}
                        className="group flex items-center gap-3 rounded-2xl border border-zinc-900 bg-zinc-900 px-3.5 py-3 text-left transition-all hover:bg-zinc-700 active:scale-[0.98] dark:border-zinc-100 dark:bg-zinc-100 dark:hover:bg-zinc-300"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 dark:bg-zinc-900/10">
                          <Share2 size={17} strokeWidth={1.9} className="text-white dark:text-zinc-900" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-base font-bold leading-tight text-white dark:text-zinc-900">
                            Share
                          </p>
                          <p className="mt-0.5 text-[11px] font-medium text-zinc-300 dark:text-zinc-600">
                            Send link
                          </p>
                        </div>
                      </button>
                    </div>

                    {/* Row 3: Full-Width Tags Bar */}
                    <div className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950/80">
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="mr-1 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                          <Tag size={12} /> Tags
                        </div>
                        {item.tags?.length ? (
                          item.tags.map((tag, idx) => (
                            <span
                              key={idx}
                              className="rounded-lg border border-zinc-300/80 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                            >
                              #{tag}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs italic text-zinc-500">No tags added</span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Compact Floating Control Dock */}
            <div className="rounded-3xl border border-zinc-300/90 bg-white/95 p-2 shadow-[0_14px_40px_rgba(0,0,0,0.14)] backdrop-blur-2xl sm:px-4 dark:border-zinc-700/80 dark:bg-zinc-900/95 dark:shadow-[0_14px_40px_rgba(0,0,0,0.65)]">
              {/* Filmstrip Row (Multi-media posts only) */}
              {hasMultiple && (
                <div className="mb-2.5 flex items-center justify-center gap-2 overflow-x-auto border-b border-zinc-200 pb-2.5 pt-1 [&::-webkit-scrollbar]:hidden dark:border-zinc-800">
                  {mediaFiles.map((media, idx) => {
                    const active = idx === currentIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => jumpToSlide(idx)}
                        aria-label={`View slide ${idx + 1}`}
                        className={`relative h-11 w-11 shrink-0 overflow-hidden rounded-xl transition-all ${
                          active
                            ? 'scale-105 opacity-100 ring-2 ring-zinc-900 ring-offset-2 ring-offset-white dark:ring-white dark:ring-offset-zinc-900'
                            : 'opacity-55 hover:scale-105 hover:opacity-100'
                        }`}
                      >
                        {media.type === 'video' ? (
                          <>
                            <video
                              src={media.url}
                              muted
                              playsInline
                              preload="metadata"
                              className="h-full w-full object-cover"
                            />
                            <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-white">
                              <Play size={12} className="fill-current" />
                            </span>
                          </>
                        ) : (
                          <img src={media.url} alt="" className="h-full w-full object-cover" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Bottom Dock Primary Row */}
              <div className="flex items-center justify-between gap-3">
                {/* Title + Price/Stock Pill + Details Trigger */}
                <button
                  type="button"
                  onClick={() => setShowInfo((prev) => !prev)}
                  className="group/title flex min-w-0 flex-1 items-center gap-2.5 rounded-full px-3 py-1 text-left transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800/70"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="truncate text-sm font-bold text-zinc-900 sm:text-base dark:text-white">
                        {item.title || 'Untitled Post'}
                      </h3>
                      {/* {isForSale && formattedPrice && (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-zinc-300/90 bg-zinc-100 px-2 py-0.5 text-[11px] font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100">
                          <ShoppingBag size={10} className="shrink-0" />
                          <span>{formattedPrice}</span>
                          {hasStockInfo && (
                            <>
                              <span className="opacity-40">·</span>
                              <span
                                className={
                                  isOutOfStock
                                    ? 'text-rose-600 dark:text-rose-400'
                                    : isLowStock
                                    ? 'text-amber-600 dark:text-amber-400'
                                    : 'text-emerald-600 dark:text-emerald-400'
                                }
                              >
                                {isOutOfStock ? 'Sold out' : `${stockCount} left`}
                              </span>
                            </>
                          )}
                        </span>
                      )} */}
                    </div>
                    <p className="truncate text-xs text-zinc-600 dark:text-zinc-400">
                      {item.description || 'Tap to view details, stats & tags'}
                    </p>
                  </div>
                  <div className="-mx-1 inline-flex shrink-0 items-center gap-1 rounded-full border border-zinc-300 bg-zinc-100 px-3 py-1.5 text-xs font-bold text-zinc-800 transition-colors group-hover/title:border-zinc-900 group-hover/title:bg-zinc-900 group-hover/title:text-white dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:group-hover/title:border-white dark:group-hover/title:bg-white dark:group-hover/title:text-zinc-900">
                    <span>{showInfo ? 'Hide' : 'Details'}</span>
                    <ChevronUp
                      size={14}
                      className={`transition-transform duration-300 ${showInfo ? 'rotate-180' : ''}`}
                    />
                  </div>
                </button>

                {/* Like & Share Only */}
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setLiked((v) => !v)}
                    aria-pressed={liked}
                    aria-label="Like post"
                    className={`flex h-10 items-center gap-1.5 rounded-full border px-3.5 text-xs font-bold transition-all active:scale-95 ${
                      liked
                        ? 'border-rose-300 bg-rose-50 text-rose-600 hover:bg-rose-100 dark:border-rose-500/40 dark:bg-rose-500/20 dark:text-rose-400 dark:hover:bg-rose-500/30'
                        : 'border-zinc-300 bg-zinc-100 text-zinc-800 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:border-rose-500/40 dark:hover:bg-rose-500/20 dark:hover:text-rose-400'
                    }`}
                  >
                    <Heart size={15} className={liked ? 'fill-current' : ''} />
                    <span>{fmt(displayedLikes)}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOpenShare(true)}
                    aria-label="Share post"
                    title="Share"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 text-white shadow-sm transition-all hover:bg-zinc-700 active:scale-95 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
                  >
                    <Share2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Share Modal */}
      {openShare && (
        <ShareModal
          isOpen={openShare}
          onClose={() => setOpenShare(false)}
          title={item?.title}
          text={item?.description}
          url={`${window.location.origin}/media/${item?._id}`}
        />
      )}
    </motion.div>
  );
}