// // // import React, { useState, useEffect } from 'react';
// // // import { motion, AnimatePresence } from 'framer-motion';
// // // import { X, Calendar, MapPin, Heart, Bookmark, Share2, ChevronLeft, ChevronRight } from 'lucide-react';

// // // // Circular / orbital arc motion variants
// // // const arcVariants = {
// // //   enter: (direction) => ({
// // //     x: direction >= 0 ? 170 : -170,
// // //     y: 60,
// // //     rotate: direction >= 0 ? 9 : -9,
// // //     scale: 0.88,
// // //     opacity: 0,
// // //     filter: 'blur(6px)',
// // //   }),
// // //   center: {
// // //     x: 0,
// // //     y: 0,
// // //     rotate: 0,
// // //     scale: 1,
// // //     opacity: 1,
// // //     filter: 'blur(0px)',
// // //   },
// // //   exit: (direction) => ({
// // //     x: direction >= 0 ? -170 : 170,
// // //     y: 60,
// // //     rotate: direction >= 0 ? -9 : 9,
// // //     scale: 0.88,
// // //     opacity: 0,
// // //     filter: 'blur(6px)',
// // //   }),
// // // };

// // // const SWIPE_CONFIDENCE_THRESHOLD = 8000;
// // // const swipePower = (offset, velocity) => Math.abs(offset) * velocity;

// // // const Lightbox = ({ entry, onClose }) => {
// // //   // Store [index, direction] together so exit animations always receive the updated direction
// // //   const [[activeIndex, direction], setPage] = useState([0, 0]);

// // //   const totalImages = entry?.sketches?.length || 0;
// // //   const hasMultiple = totalImages > 1;
// // //   const currentImage = entry?.sketches?.[activeIndex];

// // //   const stepImage = (dir) => {
// // //     if (!hasMultiple) return;
// // //     const nextIndex = (activeIndex + dir + totalImages) % totalImages;
// // //     setPage([nextIndex, dir]);
// // //   };

// // //   const selectImage = (idx) => {
// // //     if (idx === activeIndex) return;
// // //     setPage([idx, idx > activeIndex ? 1 : -1]);
// // //   };

// // //   useEffect(() => {
// // //     if (entry && totalImages > 0) {
// // //       setPage([0, 0]);
// // //       document.body.style.overflow = 'hidden';
// // //     } else {
// // //       document.body.style.overflow = 'auto';
// // //     }
// // //     return () => {
// // //       document.body.style.overflow = 'auto';
// // //     };
// // //   }, [entry, totalImages]);

// // //   useEffect(() => {
// // //     if (!entry) return;
// // //     const handleKeyDown = (e) => {
// // //       if (e.key === 'Escape') onClose();
// // //       if (e.key === 'ArrowRight') stepImage(1);
// // //       if (e.key === 'ArrowLeft') stepImage(-1);
// // //     };
// // //     window.addEventListener('keydown', handleKeyDown);
// // //     return () => window.removeEventListener('keydown', handleKeyDown);
// // //   }, [entry, activeIndex, totalImages]);

// // //   return (
// // //     <AnimatePresence>
// // //       {entry && (
// // //         <div className="fixed inset-0 z-[100] flex flex-col lg:flex-row bg-zinc-100/90 dark:bg-zinc-950/90 backdrop-blur-2xl">
          
// // //           <button
// // //             onClick={onClose}
// // //             aria-label="Close lightbox"
// // //             className="absolute top-4 right-4 lg:right-6 lg:left-auto z-[110] p-2.5 rounded-full bg-white/80 dark:bg-black/50 text-zinc-900 dark:text-white hover:scale-105 transition-all backdrop-blur-md border border-zinc-200/50 dark:border-zinc-800/50 shadow-lg"
// // //           >
// // //             <X size={20} />
// // //           </button>

// // //           {/* Left / Top Image Stage */}
// // //           <motion.div
// // //             initial={{ opacity: 0 }}
// // //             animate={{ opacity: 1 }}
// // //             exit={{ opacity: 0 }}
// // //             transition={{ duration: 0.4 }}
// // //             className="group/stage flex-1 flex flex-col relative h-[45vh] lg:h-screen pt-16 pb-4 lg:py-10 px-4 lg:px-12 bg-gradient-to-br from-zinc-200/30 to-transparent dark:from-zinc-900/30 dark:to-transparent overflow-hidden"
// // //           >
// // //             {/* Image Counter Pill */}
// // //             {hasMultiple && (
// // //               <div className="absolute top-5 left-5 lg:top-6 lg:left-8 z-20 rounded-full border border-zinc-200/60 bg-white/75 px-3 py-1 text-xs font-bold tracking-wider text-zinc-700 backdrop-blur-md dark:border-zinc-800/60 dark:bg-zinc-900/75 dark:text-zinc-300">
// // //                 {activeIndex + 1} / {totalImages}
// // //               </div>
// // //             )}

// // //             {/* Orbital Swipe Stage */}
// // //             <div className="flex-1 w-full min-h-0 mb-4 lg:mb-6 relative flex items-center justify-center">
// // //               <AnimatePresence initial={false} custom={direction}>
// // //                 {currentImage && (
// // //                   <motion.div
// // //                     key={activeIndex}
// // //                     custom={direction}
// // //                     variants={arcVariants}
// // //                     initial="enter"
// // //                     animate="center"
// // //                     exit="exit"
// // //                     transition={{
// // //                       x: { type: 'spring', stiffness: 280, damping: 28 },
// // //                       y: { type: 'spring', stiffness: 280, damping: 28 },
// // //                       rotate: { type: 'spring', stiffness: 260, damping: 26 },
// // //                       scale: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
// // //                       opacity: { duration: 0.3 },
// // //                       filter: { duration: 0.3 },
// // //                     }}
// // //                     drag={hasMultiple ? 'x' : false}
// // //                     dragConstraints={{ left: 0, right: 0 }}
// // //                     dragElastic={0.65}
// // //                     onDragEnd={(_, { offset, velocity }) => {
// // //                       const swipe = swipePower(offset.x, velocity.x);
// // //                       if (swipe < -SWIPE_CONFIDENCE_THRESHOLD || offset.x < -65) {
// // //                         stepImage(1);
// // //                       } else if (swipe > SWIPE_CONFIDENCE_THRESHOLD || offset.x > 65) {
// // //                         stepImage(-1);
// // //                       }
// // //                     }}
// // //                     style={{ transformOrigin: '50% 130%' }}
// // //                     className={`absolute inset-0 flex items-center justify-center p-1 select-none ${
// // //                       hasMultiple ? 'cursor-grab active:cursor-grabbing' : ''
// // //                     }`}
// // //                   >
// // //                     <img
// // //                       src={currentImage}
// // //                       alt={`Enlarged view ${activeIndex + 1}`}
// // //                       draggable={false}
// // //                       className="max-h-full max-w-full object-contain rounded-lg ring-1 ring-zinc-900/5 dark:ring-white/10 shadow-[0_0_40px_rgba(0,0,0,0.1)] dark:shadow-[0_0_50px_rgba(0,0,0,0.5)] bg-white dark:bg-zinc-950"
// // //                     />
// // //                   </motion.div>
// // //                 )}
// // //               </AnimatePresence>

// // //               {/* Desktop Hover Prev / Next Controls */}
// // //               {hasMultiple && (
// // //                 <>
// // //                   <button
// // //                     type="button"
// // //                     onClick={() => stepImage(-1)}
// // //                     aria-label="Previous image"
// // //                     className="hidden lg:flex absolute left-0 z-20 h-10 w-10 items-center justify-center rounded-full border border-zinc-200/70 bg-white/80 text-zinc-800 opacity-0 shadow-md backdrop-blur-md transition-all hover:scale-105 hover:bg-white group-hover/stage:opacity-100 dark:border-zinc-800/70 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:bg-zinc-900"
// // //                   >
// // //                     <ChevronLeft size={18} />
// // //                   </button>
// // //                   <button
// // //                     type="button"
// // //                     onClick={() => stepImage(1)}
// // //                     aria-label="Next image"
// // //                     className="hidden lg:flex absolute right-0 z-20 h-10 w-10 items-center justify-center rounded-full border border-zinc-200/70 bg-white/80 text-zinc-800 opacity-0 shadow-md backdrop-blur-md transition-all hover:scale-105 hover:bg-white group-hover/stage:opacity-100 dark:border-zinc-800/70 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:bg-zinc-900"
// // //                   >
// // //                     <ChevronRight size={18} />
// // //                   </button>
// // //                 </>
// // //               )}
// // //             </div>

// // //             {/* Thumbnail Strip */}
// // //             {hasMultiple && (
// // //               <div className="shrink-0 z-20 flex items-center justify-center gap-3 overflow-x-auto p-3 [&::-webkit-scrollbar]:hidden">
// // //                 {entry.sketches.map((img, idx) => {
// // //                   const isActive = activeIndex === idx;
// // //                   return (
// // //                     <button
// // //                       key={idx}
// // //                       onClick={() => selectImage(idx)}
// // //                       className={`
// // //                         relative shrink-0 h-16 w-16 lg:h-20 lg:w-20 
// // //                         rounded-xl overflow-hidden transition-all duration-300 
// // //                         border-2 
// // //                         ${isActive 
// // //                           ? 'border-zinc-900 dark:border-white scale-110 shadow-xl opacity-100 z-10' 
// // //                           : 'border-transparent opacity-40 hover:opacity-100 hover:scale-105'
// // //                         }
// // //                       `}
// // //                     >
// // //                       <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
// // //                     </button>
// // //                   );
// // //                 })}
// // //               </div>
// // //             )}
// // //           </motion.div>

// // //           {/* Right / Bottom Details Panel */}
// // //           <motion.div
// // //             initial={{ x: '100%' }}
// // //             animate={{ x: 0 }}
// // //             exit={{ x: '100%' }}
// // //             transition={{ type: 'spring', damping: 25, stiffness: 200 }}
// // //             className="w-full lg:w-[500px] bg-white dark:bg-zinc-950 border-t lg:border-l border-zinc-200 dark:border-zinc-800/80 h-[50vh] lg:h-screen overflow-y-auto [&::-webkit-scrollbar]:hidden rounded-t-[2rem] lg:rounded-none shadow-2xl relative"
// // //           >
// // //             <div className="w-full flex justify-center py-4 lg:hidden sticky top-0 bg-white/80 dark:bg-zinc-950/80 backdrop-blur z-10">
// // //               <div className="w-12 h-1.5 rounded-full bg-zinc-300 dark:bg-zinc-800"></div>
// // //             </div>

// // //             <div className="px-6 pb-10 lg:p-12 lg:pt-24 flex flex-col min-h-full">
// // //               <div className="flex items-center gap-3 mb-6">
// // //                 <span className="text-zinc-900 dark:text-zinc-100 text-[10px] font-bold uppercase tracking-[0.25em]">
// // //                   {entry.diaryType === 'Travel_Log' ? 'Travel Log' : 'Creative Blog'}
// // //                 </span>
// // //                 <div className="flex-1 h-px bg-zinc-200 dark:bg-zinc-800" />
// // //               </div>

// // //               <h2 className="text-3xl lg:text-4xl font-Quicksand font-bold text-zinc-900 dark:text-white leading-tight mb-4">
// // //                 {entry.title}
// // //               </h2>

// // //               <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-zinc-500 mb-8">
// // //                 <div className="flex items-center gap-1.5">
// // //                   <Calendar size={14} />{' '}
// // //                   {new Date(entry.createdAt).toLocaleDateString(undefined, {
// // //                     month: 'long',
// // //                     day: 'numeric',
// // //                     year: 'numeric',
// // //                   })}
// // //                 </div>
// // //                 {entry.location && (
// // //                   <div className="flex items-center gap-1.5 text-zinc-800 dark:text-zinc-300">
// // //                     <MapPin size={14} /> {entry.location}
// // //                   </div>
// // //                 )}
// // //                 <span className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700 hidden sm:block" />
// // //                 <span className="text-zinc-800 dark:text-zinc-300 w-full sm:w-auto mt-2 sm:mt-0">
// // //                   By {entry.author?.username || entry.author?.name || entry.author || 'Artist'}
// // //                 </span>
// // //               </div>

// // //               <div className="text-zinc-700 dark:text-zinc-300/90 text-md font-semibold leading-loose whitespace-pre-wrap flex-1">
// // //                 {entry.description}
// // //               </div>

// // //               <div className="mt-12 pt-6 border-t border-zinc-200 dark:border-zinc-800/80 flex items-center justify-between">
// // //                 <div className="flex items-center gap-2">
// // //                   <button className="p-3 rounded-full bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-100 transition-colors">
// // //                     <Heart size={18} />
// // //                   </button>
// // //                   <button className="p-3 rounded-full bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-100 transition-colors">
// // //                     <Bookmark size={18} />
// // //                   </button>
// // //                 </div>
// // //                 <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-semibold hover:scale-105 transition-transform shadow-lg shadow-zinc-900/20 dark:shadow-white/10">
// // //                   <Share2 size={16} /> Share Note
// // //                 </button>
// // //               </div>
// // //             </div>
// // //           </motion.div>
// // //         </div>
// // //       )}
// // //     </AnimatePresence>
// // //   );
// // // };

// // // export default Lightbox;




import React, { useState, useEffect, useRef } from 'react';
import {
  motion, AnimatePresence, animate,
  useMotionValue, useTransform, useDragControls,
} from 'framer-motion';
import {
  X, Calendar, MapPin, Heart, Bookmark, Share2, ChevronLeft, ChevronRight, ChevronUp,
  Sparkles, Sun, Cloud, CloudRain, CloudFog, CloudLightning, Snowflake, Wind, Moon,
  PanelRightClose, PanelRightOpen, Check,
} from 'lucide-react';
import { getProfileInfo } from '../../../service/profile.service';

// ---- Tunables ----
const PEEK = 148;              // visible height of the collapsed mobile sheet (px)
const OPEN_RATIO = 0.70;       // expanded sheet height as a share of the screen
const OPEN_IMAGE_SCALE = 0.42; // how small the image gets when the sheet is open
const SPRING = { type: 'spring', stiffness: 380, damping: 38 };
const SWIPE_THRESHOLD = 8000;

const slideVariants = {
  enter: (d) => ({ x: d >= 0 ? 120 : -120, opacity: 0, scale: 0.94, filter: 'blur(8px)' }),
  center: { x: 0, opacity: 1, scale: 1, filter: 'blur(0px)' },
  exit: (d) => ({ x: d >= 0 ? -120 : 120, opacity: 0, scale: 0.94, filter: 'blur(8px)' }),
};

// ---- Helpers ----
const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = (e) => setMatches(e.matches);
    setMatches(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [query]);
  return matches;
};

const useViewportHeight = () => {
  const [h, setH] = useState(() => (typeof window !== 'undefined' ? window.innerHeight : 800));
  useEffect(() => {
    const onResize = () => setH(window.innerHeight);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return h;
};

const getWeather = (w) => {
  if (!w) return null;
  const isString = typeof w === 'string';
  const condition = isString ? w : w.condition || w.summary || w.description || w.main || '';
  const temp = isString ? null : w.temp ?? w.temperature;
  const label = [condition, temp != null ? `${temp}°` : null].filter(Boolean).join(' · ');
  if (!label) return null;

  const k = condition.toLowerCase();
  let Icon = Cloud;
  if (/storm|thunder/.test(k)) Icon = CloudLightning;
  else if (/rain|shower|drizzle/.test(k)) Icon = CloudRain;
  else if (/snow|sleet|frost/.test(k)) Icon = Snowflake;
  else if (/fog|mist|haze/.test(k)) Icon = CloudFog;
  else if (/wind|breez|gust/.test(k)) Icon = Wind;
  else if (/night|moon/.test(k)) Icon = Moon;
  else if (/clear|sun|hot|warm/.test(k)) Icon = Sun;
  return { label, Icon };
};

const formatDate = (d, month = 'short') =>
  new Date(d).toLocaleDateString(undefined, { month, day: 'numeric', year: 'numeric' });

// ---- Small UI pieces ----
const GlassButton = ({ onClick, label, children }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    title={label}
    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-white/75 text-zinc-900 shadow-lg backdrop-blur-xl transition-all hover:scale-105 hover:bg-white active:scale-95 dark:border-white/10 dark:bg-zinc-900/75 dark:text-white dark:hover:bg-zinc-900"
  >
    {children}
  </button>
);

const Chip = ({ icon: Icon, children }) => (
  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-zinc-200/70 bg-zinc-100/80 px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-800/80 dark:bg-zinc-900/80 dark:text-zinc-200">
    <Icon size={12} className="opacity-75" /> {children}
  </span>
);

const FieldNote = ({ icon: Icon, label, value, wide }) => (
  <div
    className={`rounded-2xl border border-zinc-200/70 bg-zinc-50/80 p-3.5 dark:border-zinc-800/70 dark:bg-zinc-900/60 ${
      wide ? 'col-span-2' : ''
    }`}
  >
    <p className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-400">
      <Icon size={12} /> {label}
    </p>
    <p className="truncate text-sm font-semibold capitalize text-zinc-900 dark:text-zinc-100">{value}</p>
  </div>
);

const AuthorAvatar = ({ src, name }) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [src]);

  const initials = (name || 'A')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-zinc-200/80 bg-zinc-900 text-xs font-bold tracking-wider text-white shadow-sm ring-2 ring-white/70 dark:border-zinc-700/80 dark:bg-zinc-100 dark:text-zinc-900 dark:ring-zinc-900/70">
      {src && !imgError ? (
        <img
          src={src}
          alt={name || 'Author'}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
};

// ---- Shared details body ----
const Details = ({ entry, vibe, weather, isTravel, showTitle }) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    let active = true;
    const profile = async () => {
      try {
        const data = await getProfileInfo();
        if (active) setUser(data?.user || data?.data || data || null);
      } catch (error) {
        console.error('Failed to fetch user info', error);
      }
    };
    profile();
    return () => {
      active = false;
    };
  }, []);

  const authorName =
    entry.author?.username ||
    entry.author?.name ||
    (typeof entry.author === 'string' ? entry.author : '') ||
    user?.username ||
    user?.name ||
    'Artist';

  const avatarSrc =
    entry.author?.avatar ||
    entry.author?.profilePic ||
    entry.author?.image ||
    user?.avatar ||
    user?.profilePic ||
    null;

  const share = async () => {
    const data = { title: entry.title, text: entry.description?.slice(0, 120), url: window.location.href };
    try {
      if (navigator.share) {
        await navigator.share(data);
      } else {
        await navigator.clipboard.writeText(data.url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      /* user cancelled */
    }
  };

  const hasNotes = vibe || weather || (isTravel && entry.location);

  return (
    <div className="flex min-h-full flex-col">
      <div className="flex-1 pt-1">
        {showTitle && (
          <>
            <div className="mb-3 flex items-center gap-2.5">
              <span className="inline-flex items-center rounded-full border border-zinc-200/80 bg-zinc-100/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                {isTravel ? 'Travel Log' : 'Creative Blog'}
              </span>
              <div className="h-px flex-1 bg-zinc-200/70 dark:bg-zinc-800/70" />
            </div>
              <h2 className="mb-5 text-2xl font-bold leading-snug tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
              {entry.title}
              </h2>
          </>
        )}

        {/* Author Row */}
        <div className="mb-6 flex items-center gap-3.5 rounded-2xl border border-zinc-200/60 bg-zinc-50/70 p-2.5 dark:border-zinc-800/60 dark:bg-zinc-900/40">
          <AuthorAvatar src={avatarSrc} name={authorName} />
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-sm font-bold text-zinc-900 dark:text-zinc-100">{authorName}</p>
            <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-zinc-500">
              <Calendar size={12} className="shrink-0" />
              <span>{formatDate(entry.createdAt, 'long')}</span>
            </p>
          </div>
        </div>

        {/* Field / Studio Notes */}
        {hasNotes && (
          <div className="mb-6">
            <p className="mb-2.5 text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-400">
              {isTravel ? 'Field notes' : 'Studio notes'}
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {vibe && <FieldNote icon={Sparkles} label="Vibe" value={vibe} />}
              {weather && <FieldNote icon={weather.Icon} label="Weather" value={weather.label} />}
              {isTravel && entry.location && <FieldNote icon={MapPin} label="Location" value={entry.location} wide />}
            </div>
          </div>
        )}

        {/* Description */}
        {entry.description && (
          <p className="whitespace-pre-wrap text-[15px] font-medium leading-[1.8] text-zinc-700 dark:text-zinc-300">
            {entry.description}
          </p>
        )}
      </div>

      {/* Sticky Action Bar */}
      <div className="sticky bottom-0 -mx-1 flex items-center justify-between border rounded-full border-zinc-200/80 px-2 pt-2 pb-2 backdrop-blur-xl dark:border-zinc-800/80 ">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLiked((v) => !v)}
            aria-pressed={liked}
            aria-label="Like"
            className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all active:scale-95 ${
              liked
                ? 'border-red-200 bg-red-50 text-red-500 dark:border-red-500/20 dark:bg-red-500/10'
                : 'border-zinc-200/80 bg-zinc-100/80 text-zinc-800 hover:bg-zinc-200/80 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800'
            }`}
          >
            <Heart size={18} className={liked ? 'fill-current' : ''} />
          </button>
          <button
            type="button"
            onClick={() => setSaved((v) => !v)}
            aria-pressed={saved}
            aria-label="Save"
            className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all active:scale-95 ${
              saved
                ? 'border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-900'
                : 'border-zinc-200/80 bg-zinc-100/80 text-zinc-800 hover:bg-zinc-200/80 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800'
            }`}
          >
            <Bookmark size={18} className={saved ? 'fill-current' : ''} />
          </button>
        </div>

        <button
          type="button"
          onClick={share}
          className="flex h-11 items-center gap-2 rounded-full bg-zinc-900 px-6 text-sm font-bold text-white shadow-md transition-all hover:bg-zinc-800 active:scale-95 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {copied ? <Check size={16} /> : <Share2 size={16} />}
          <span>{copied ? 'Copied' : 'Share'}</span>
        </button>
      </div>
    </div>
  );
};

// ---- Lightbox ----
const Lightbox = ({ entry, onClose }) => {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const vh = useViewportHeight();

  const [[index, direction], setPage] = useState([0, 0]);
  const [open, setOpen] = useState(false);          // mobile sheet expanded
  const [panelOpen, setPanelOpen] = useState(true); // desktop panel visible

  const images = entry?.sketches || [];
  const total = images.length;
  const multiple = total > 1;
  const current = images[index];

  const isTravel = entry?.diaryType === 'Travel_Log';
  const vibe = Array.isArray(entry?.vibe) ? entry.vibe.join(' · ') : entry?.vibe;
  const weather = getWeather(entry?.weather);

  // ---- Sheet geometry & motion ----
  const sheetH = Math.round(vh * OPEN_RATIO);
  const collapsedY = sheetH - PEEK;
  const geo = useRef({ sheetH, collapsedY });
  geo.current = { sheetH, collapsedY };

  const y = useMotionValue(collapsedY);
  const progress = useTransform(y, (v) =>
    Math.min(1, Math.max(0, 1 - v / (geo.current.collapsedY || 1)))
  );
  const stageScale = useTransform(progress, [0, 1], [1, OPEN_IMAGE_SCALE]);
  const stageY = useTransform(progress, (p) => -p * (geo.current.sheetH / 2 - 24));
  const dotsOpacity = useTransform(progress, [0, 0.25], [1, 0]);
  const scrimOpacity = useTransform(progress, [0, 1], [0, 0.35]);
  const sheetBodyOpacity = useTransform(progress, [0.05, 0.35], [0, 1]);

  const dragControls = useDragControls();
  const didDrag = useRef(false);

  useEffect(() => {
    animate(y, open ? 0 : collapsedY, SPRING);
  }, [open, collapsedY]); // eslint-disable-line react-hooks/exhaustive-deps

  const onSheetDragEnd = (_, { velocity }) => {
    const shouldOpen =
      velocity.y < -400 ? true : velocity.y > 400 ? false : y.get() < collapsedY / 2;
    setOpen(shouldOpen);
    animate(y, shouldOpen ? 0 : collapsedY, SPRING);
    setTimeout(() => { didDrag.current = false; }, 0);
  };

  // ---- Paging ----
  const stepImage = (dir) => {
    if (!multiple) return;
    setPage([(index + dir + total) % total, dir]);
  };
  const selectImage = (i) => {
    if (i === index) return;
    setPage([i, i > index ? 1 : -1]);
  };

  useEffect(() => {
    if (entry) {
      setPage([0, 0]);
      setOpen(false);
      document.body.style.overflow = 'hidden';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [entry]);

  useEffect(() => {
    if (!entry) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') stepImage(1);
      if (e.key === 'ArrowLeft') stepImage(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [entry, index, total]); // eslint-disable-line react-hooks/exhaustive-deps

  const stageStyle = {
    paddingTop: 72,
    paddingBottom: isDesktop ? (multiple ? 120 : 32) : PEEK + 40,
    paddingLeft: isDesktop ? 32 : 12,
    paddingRight: isDesktop ? (panelOpen ? 488 : 32) : 12,
    ...(isDesktop ? {} : { scale: stageScale, y: stageY }),
  };

  return (
    <AnimatePresence>
      {entry && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] overflow-hidden bg-zinc-100 font-Quicksand dark:bg-zinc-950"
        >
          {/* Ambient glow from the current image */}
          <AnimatePresence initial={false}>
            {current && (
              <motion.img
                key={current}
                src={current}
                alt=""
                aria-hidden
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.55 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover blur-3xl saturate-150"
              />
            )}
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-0 bg-white/45 dark:bg-zinc-950/60" />

          {/* Top bar */}
          <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-4 pb-2 pt-[max(0.75rem,env(safe-area-inset-top))] lg:px-6">
            {multiple ? (
              <div className="flex h-10 items-center rounded-full border border-white/50 bg-white/75 px-4 text-xs font-bold tracking-wider text-zinc-800 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/75 dark:text-zinc-200">
                {index + 1} / {total}
              </div>
            ) : (
              <span />
            )}
            <div className="flex items-center gap-2">
              {isDesktop && (
                <GlassButton
                  onClick={() => setPanelOpen((o) => !o)}
                  label={panelOpen ? 'Hide details' : 'Show details'}
                >
                  {panelOpen ? <PanelRightClose size={18} /> : <PanelRightOpen size={18} />}
                </GlassButton>
              )}
              <GlassButton onClick={onClose} label="Close">
                <X size={20} />
              </GlassButton>
            </div>
          </div>

          {/* Image stage */}
          <motion.div
            style={stageStyle}
            className="group/stage absolute inset-0 transition-[padding] duration-500 ease-out"
          >
            <div className="relative h-full w-full">
              <AnimatePresence initial={false} custom={direction}>
                {current && (
                  <motion.div
                    key={index}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      x: { type: 'spring', stiffness: 300, damping: 30 },
                      scale: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                      opacity: { duration: 0.3 },
                      filter: { duration: 0.3 },
                    }}
                    drag={multiple ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.6}
                    onDragEnd={(_, { offset, velocity }) => {
                      const power = Math.abs(offset.x) * velocity.x;
                      if (power < -SWIPE_THRESHOLD || offset.x < -60) stepImage(1);
                      else if (power > SWIPE_THRESHOLD || offset.x > 60) stepImage(-1);
                    }}
                    className={`absolute inset-0 flex select-none items-center justify-center ${
                      multiple ? 'cursor-grab active:cursor-grabbing' : ''
                    }`}
                  >
                    <img
                      src={current}
                      alt={`${entry.title} – image ${index + 1}`}
                      draggable={false}
                      className="max-h-full max-w-full rounded-2xl bg-white object-contain shadow-[0_24px_70px_rgba(0,0,0,0.35)] ring-1 ring-black/5 dark:bg-zinc-900 dark:ring-white/10"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Desktop arrows */}
              {multiple && isDesktop && (
                <>
                  <button
                    type="button"
                    onClick={() => stepImage(-1)}
                    aria-label="Previous image"
                    className="absolute left-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/80 text-zinc-800 opacity-0 shadow-lg backdrop-blur-xl transition-all hover:scale-105 hover:bg-white group-hover/stage:opacity-100 dark:border-white/10 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:bg-zinc-900"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepImage(1)}
                    aria-label="Next image"
                    className="absolute right-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/80 text-zinc-800 opacity-0 shadow-lg backdrop-blur-xl transition-all hover:scale-105 hover:bg-white group-hover/stage:opacity-100 dark:border-white/10 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:bg-zinc-900"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>
          </motion.div>

          {/* Desktop thumbnails */}
          {isDesktop && multiple && (
            <div
              style={{ paddingRight: panelOpen ? 488 : 32 }}
              className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex justify-center pl-8 transition-[padding] duration-500 ease-out"
            >
              <div className="pointer-events-auto flex max-w-full items-center gap-3 overflow-x-auto rounded-3xl border border-white/50 bg-white/70 p-2.5 shadow-xl backdrop-blur-xl [&::-webkit-scrollbar]:hidden dark:border-white/10 dark:bg-zinc-900/70">
                {images.map((img, i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => selectImage(i)}
                    aria-label={`Show image ${i + 1}`}
                    className={`h-14 w-14 shrink-0 overflow-hidden rounded-xl transition-all duration-300 ${
                      i === index
                        ? 'scale-105 opacity-100 ring-2 ring-zinc-900 ring-offset-2 ring-offset-white/80 dark:ring-white dark:ring-offset-zinc-900/80'
                        : 'opacity-45 hover:scale-105 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ---------- MOBILE: draggable sheet ---------- */}
          {!isDesktop && (
            <>
              {multiple && total <= 8 && (
                <motion.div
                  style={{ bottom: PEEK + 14, opacity: dotsOpacity }}
                  className="pointer-events-none absolute inset-x-0 z-10 flex justify-center gap-1.5"
                >
                  {images.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 rounded-full bg-zinc-900 transition-all duration-300 dark:bg-white ${
                        i === index ? 'w-5 opacity-90' : 'w-1.5 opacity-30'
                      }`}
                    />
                  ))}
                </motion.div>
              )}

              {/* Tap the dimmed image to collapse */}
              <motion.div
                style={{ opacity: scrimOpacity, pointerEvents: open ? 'auto' : 'none' }}
                onClick={() => setOpen(false)}
                className="absolute inset-0 z-10 bg-black"
              />

              <motion.section
                style={{ y, height: sheetH }}
                drag="y"
                dragControls={dragControls}
                dragListener={false}
                dragConstraints={{ top: 0, bottom: collapsedY }}
                dragElastic={{ top: 0.04, bottom: 0.12 }}
                dragMomentum={false}
                onDragStart={() => { didDrag.current = true; }}
                onDragEnd={onSheetDragEnd}
                className="absolute inset-x-0 bottom-0 z-20 flex flex-col rounded-t-[2rem] border-t border-white/60 bg-white/90 shadow-[0_-20px_60px_rgba(0,0,0,0.25)] backdrop-blur-2xl dark:border-white/10 dark:bg-zinc-950/90"
              >
                {/* Drag handle + peek header */} 
                 <div
                  onPointerDown={(e) => dragControls.start(e)}
                  onClick={() => { if (!didDrag.current) setOpen((o) => !o); }}
                  className="shrink-0 cursor-grab touch-none px-5 pb-3.5 pt-2.5"
                >
                  <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <div className="flex items-center gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-500">
                        {isTravel ? 'Travel Log' : 'Creative Blog'}
                      </p>
                      <h2
                      className={`text-lg font-bold leading-snug text-zinc-900 dark:text-white ${
                      open
                      ? 'whitespace-normal break-words'
                      : 'truncate'
                      }`}
                      >
                      {entry.title}
                      </h2>
                    </div>
                    <div className="flex h-9 shrink-0 items-center gap-1 rounded-full bg-zinc-900/5 px-3 text-xs font-bold text-zinc-700 dark:bg-white/10 dark:text-zinc-200">
                      {!open && <span>Read</span>}
                      <ChevronUp size={16} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                    </div>
                  </div>

                </div>


                {/* Scrollable body (fades in as sheet expands) */}
                <motion.div
                  style={{ opacity: sheetBodyOpacity }}
                  className={`min-h-0 flex-1 overscroll-contain px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] [&::-webkit-scrollbar]:hidden ${
                    open ? 'overflow-y-auto' : 'pointer-events-none overflow-hidden'
                  }`}
                >
                  <Details
                    key={entry._id ?? entry.id ?? entry.title}
                    entry={entry}
                    vibe={vibe}
                    weather={weather}
                    isTravel={isTravel}
                    showTitle={false}
                  />
                </motion.div>
              </motion.section>
            </>
          )}

          {/* ---------- DESKTOP: floating glass panel ---------- */}
          {isDesktop && (
            <AnimatePresence>
              {panelOpen && (
                <motion.aside
                  initial={{ x: 60, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 60, opacity: 0 }}
                  transition={SPRING}
                  className="absolute bottom-6 right-6 top-20 z-20 w-[440px] overflow-y-auto rounded-[2rem] border border-white/60 bg-white/85 px-8 pt-8 pb-5 shadow-2xl backdrop-blur-2xl [&::-webkit-scrollbar]:hidden dark:border-white/10 dark:bg-zinc-950/80"
                >
                  <Details
                    key={entry._id ?? entry.id ?? entry.title}
                    entry={entry}
                    vibe={vibe}
                    weather={weather}
                    isTravel={isTravel}
                    showTitle
                  />
                </motion.aside>
              )}
            </AnimatePresence>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Lightbox;