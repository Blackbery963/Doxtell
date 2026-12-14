// import React, { useState, useEffect, useMemo } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Image as ImageIcon, Film, ShoppingBag, Play, LayoutGrid, Store } from 'lucide-react';
// import Lightbox from './ProfileComponents/Lightbox'; // Adjust path if needed
// import { fetchPostsService } from '../../service/media.service.js';

// const TABS = [
//   { id: 'all',      label: 'All',      icon: LayoutGrid },
//   { id: 'artworks', label: 'Artworks', icon: ImageIcon  },
//   { id: 'videos',   label: 'Videos',   icon: Play       },
//   { id: 'store',    label: 'Store',    icon: Store      },
// ];

// /* ──────────────────────────────────────────────────────────────
//    BENTO LAYOUT ENGINE

//    The old grid gave each tile a span based on its index and let the browser
//    fill the gaps (grid-flow-dense). That can't know where the list ends, so
//    the last row came out ragged.

//    Here the grid is split into "bands". Each band is a small block that
//    tiles a full rectangle (every column filled, no holes). The list is cut
//    into bands, and the final band always has a template for exactly the number
//    of items left over, so the bottom edge is always flush.

//    A template is T(rows, [col, row, width, height], ...) in grid units.
// ────────────────────────────────────────────────────────────── */
// const T = (rows, ...tiles) => ({ rows, tiles });

// const TEMPLATES = {
//   // 3 columns (phones, tablets, and the profile layout below xl)
//   3: {
//     1: [T(2, [0, 0, 3, 2])],
//     2: [
//       T(2, [0, 0, 2, 2], [2, 0, 1, 2]),
//       T(2, [0, 0, 1, 2], [1, 0, 2, 2]),
//     ],
//     3: [
//       T(2, [0, 0, 2, 2], [2, 0, 1, 1], [2, 1, 1, 1]),
//       T(2, [0, 0, 1, 1], [0, 1, 1, 1], [1, 0, 2, 2]),
//       T(2, [0, 0, 1, 2], [1, 0, 1, 2], [2, 0, 1, 2]),
//     ],
//     4: [
//       T(2, [0, 0, 1, 2], [1, 0, 1, 1], [2, 0, 1, 1], [1, 1, 2, 1]),
//       T(2, [0, 0, 2, 1], [2, 0, 1, 2], [0, 1, 1, 1], [1, 1, 1, 1]),
//       T(2, [0, 0, 1, 2], [1, 0, 2, 1], [1, 1, 1, 1], [2, 1, 1, 1]),
//     ],
//     5: [
//       T(3, [0, 0, 2, 2], [2, 0, 1, 1], [2, 1, 1, 1], [0, 2, 1, 1], [1, 2, 2, 1]),
//       T(3, [0, 0, 1, 1], [1, 0, 1, 1], [2, 0, 1, 1], [0, 1, 2, 2], [2, 1, 1, 2]),
//     ],
//   },
//   // 4 columns (xl screens)
//   4: {
//     1: [T(2, [0, 0, 4, 2])],
//     2: [
//       T(2, [0, 0, 2, 2], [2, 0, 2, 2]),
//       T(2, [0, 0, 3, 2], [3, 0, 1, 2]),
//     ],
//     3: [
//       T(2, [0, 0, 2, 2], [2, 0, 2, 1], [2, 1, 2, 1]),
//       T(2, [0, 0, 1, 2], [1, 0, 2, 2], [3, 0, 1, 2]),
//     ],
//     4: [
//       T(2, [0, 0, 2, 2], [2, 0, 1, 1], [3, 0, 1, 1], [2, 1, 2, 1]),
//       T(2, [0, 0, 1, 1], [1, 0, 1, 1], [2, 0, 2, 2], [0, 1, 2, 1]),
//       T(2, [0, 0, 1, 2], [1, 0, 1, 1], [1, 1, 1, 1], [2, 0, 2, 2]),
//     ],
//     5: [
//       T(2, [0, 0, 2, 2], [2, 0, 1, 1], [3, 0, 1, 1], [2, 1, 1, 1], [3, 1, 1, 1]),
//       T(2, [0, 0, 1, 2], [1, 0, 1, 1], [2, 0, 1, 1], [3, 0, 1, 2], [1, 1, 2, 1]),
//     ],
//   },
// };

// // Band sizes cycle for variety. The last band uses whatever is left over.
// const SIZE_CYCLE = [4, 3, 5, 3, 4, 5];
// const MAX_BAND = 5;

// /** Returns one { col, row, w, h } per item, in reading order, filling a perfect rectangle. */
// function buildLayout(count, cols) {
//   const sets = TEMPLATES[cols];
//   const out = [];
//   let remaining = count;
//   let rowOffset = 0;
//   let band = 0;

//   while (remaining > 0) {
//     let size = remaining <= MAX_BAND ? remaining : SIZE_CYCLE[band % SIZE_CYCLE.length];
//     // Never leave a single orphan item for the last band if we can avoid it
//     if (remaining > MAX_BAND && remaining - size === 1) size -= 1;

//     const options = sets[size];
//     const tpl = options[band % options.length];

//     // Reading order (top to bottom, then left to right) so items stay in their original order
//     [...tpl.tiles]
//       .sort((a, b) => a[1] - b[1] || a[0] - b[0])
//       .forEach(([c, r, w, h]) => out.push({ col: c, row: rowOffset + r, w, h }));

//     remaining -= size;
//     rowOffset += tpl.rows;
//     band += 1;
//   }
//   return out;
// }

// const useColumns = () => {
//   const query = '(min-width: 1280px)';
//   const read = () => (typeof window !== 'undefined' && window.matchMedia(query).matches ? 4 : 3);
//   const [cols, setCols] = useState(read);

//   useEffect(() => {
//     const mq = window.matchMedia(query);
//     const onChange = () => setCols(mq.matches ? 4 : 3);
//     onChange();
//     mq.addEventListener('change', onChange);
//     return () => mq.removeEventListener('change', onChange);
//   }, []);

//   return cols;
// };

// const tileStyle = ({ col, row, w, h }) => ({
//   gridColumn: `${col + 1} / span ${w}`,
//   gridRow: `${row + 1} / span ${h}`,
// });

// const GRID_CLASSES = 'grid gap-1 auto-rows-[140px] sm:auto-rows-[180px] lg:auto-rows-[210px] w-full';

// const gridVariants = {
//   hidden: {},
//   visible: { transition: { staggerChildren: 0.055 } },
// };

// const cardVariants = {
//   hidden:  { opacity: 0, y: 16, scale: 0.97 },
//   visible: { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
//   exit:    { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
// };

// export default function UserCollection() {
//   const [activeTab,    setActiveTab]    = useState('all');
//   const [selectedItem, setSelectedItem] = useState(null);
//   const [uploads,      setUploads]      = useState([]);
//   const [loading,      setLoading]      = useState(true);
//   const [error,        setError]        = useState(null);

//   const cols = useColumns();

//   useEffect(() => {
//     const loadPosts = async () => {
//       try {
//         setLoading(true);
//         const formattedData = await fetchPostsService();
//         setUploads(formattedData);
//         setError(null);
//       } catch (err) {
//         console.error('Failed to fetch posts:', err);
//         setError(err.message || 'Failed to fetch posts.');
//       } finally {
//         setLoading(false);
//       }
//     };
//     loadPosts();
//   }, []);

//   const filtered = activeTab === 'all'
//     ? uploads
//     : uploads.filter((u) => u.category === activeTab);

//   // Recomputed whenever the number of items or the column count changes
//   const layout = useMemo(() => buildLayout(filtered.length, cols), [filtered.length, cols]);
//   const skeletonLayout = useMemo(() => buildLayout(8, cols), [cols]);

//   const gridStyle = { gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` };

//   return (
//     <div className="lg:col-span-9 w-full min-h-0">

//       {/* ── Tabs (Horizontally scrollable on mobile) ── */}
//       <div
//         className="flex items-center gap-1 border-b border-zinc-200 dark:border-zinc-800 mb-6 w-full overflow-x-auto whitespace-nowrap [&::-webkit-scrollbar]:hidden"
//         style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
//       >
//         {TABS.map(({ id, label, icon: Icon }) => {
//           const active = activeTab === id;
//           return (
//             <button
//               key={id}
//               onClick={() => setActiveTab(id)}
//               className={`relative py-3 px-4 text-sm font-medium flex items-center gap-2 transition-colors duration-200 shrink-0 ${
//                 active ? 'text-zinc-900 dark:text-white' : 'text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
//               }`}
//             >
//               <Icon size={15} strokeWidth={active ? 2.2 : 1.8} />
//               {label}

//               {active && (
//                 <motion.span
//                   layoutId="tab-indicator"
//                   className="absolute bottom-0 left-0 right-0 h-[2px] bg-zinc-900 dark:bg-white rounded-full"
//                   transition={{ type: 'spring', stiffness: 400, damping: 32 }}
//                 />
//               )}
//             </button>
//           );
//         })}
//       </div>

//       {/* ── Error State ── */}
//       {!loading && error && (
//         <div className="py-24 text-center text-red-400 text-sm bg-red-50 dark:bg-red-900/10 rounded-md border border-red-100 dark:border-red-900/20">
//           {error}
//         </div>
//       )}

//       {/* ── Loading Skeleton Grid ── */}
//       {loading && (
//         <div className={GRID_CLASSES} style={gridStyle}>
//           {skeletonLayout.map((pos, i) => (
//             <div
//               key={i}
//               style={tileStyle(pos)}
//               className="rounded-md bg-zinc-200 dark:bg-zinc-800/80 animate-pulse"
//             />
//           ))}
//         </div>
//       )}

//       {/* ── Data Grid ── */}
//       {!loading && !error && (
//         <AnimatePresence mode="wait">
//           {filtered.length > 0 ? (
//             <motion.div
//               key={`${activeTab}-${cols}`}
//               variants={gridVariants}
//               initial="hidden"
//               animate="visible"
//               exit="exit"
//               className={GRID_CLASSES}
//               style={gridStyle}
//             >
//               {filtered.map((item, index) => {
//                 const pos = layout[index];
//                 const big = pos.w * pos.h >= 4;
//                 const mediaCount = item.mediaFiles?.length || 0;

//                 return (
//                   <motion.div
//                     key={item.id}
//                     layoutId={`card-${item.id}`}
//                     variants={cardVariants}
//                     onClick={() => setSelectedItem(item)}
//                     style={tileStyle(pos)}
//                     className="relative overflow-hidden bg-zinc-100 dark:bg-zinc-900 group cursor-pointer"
//                   >
//                     {/* Media: Handle Video vs Image */}
//                     {item.isVideo && item.coverImage ? (
//                       // Appending #t=0.1 makes the browser load the first frame of the video
//                       <video
//                         src={`${item.coverImage}#t=0.1`}
//                         preload="metadata"
//                         muted
//                         playsInline
//                         className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
//                       />
//                     ) : item.coverImage ? (
//                       <img
//                         src={item.coverImage}
//                         alt={item.title}
//                         className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
//                         onError={(e) => { e.currentTarget.style.display = 'none'; }}
//                       />
//                     ) : (
//                       <div className="w-full h-full flex items-center justify-center text-zinc-300 dark:text-zinc-700">
//                         <ImageIcon size={28} strokeWidth={1.4} />
//                       </div>
//                     )}

//                     {/* Permanent readable gradient overlay for the title */}
//                     <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 group-hover:opacity-90" />

//                     {/* Dark overlay that fades in on hover */}
//                     <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />

//                     {/* Title: larger on big tiles */}
//                     <div className={`absolute bottom-0 left-0 right-0 transition-transform duration-500 ease-out group-hover:-translate-y-1 ${big ? 'p-4' : 'p-3'}`}>
//                       <p
//                         className={`text-white font-medium leading-tight drop-shadow-md font-Quicksand ${
//                           big ? 'text-sm sm:text-base line-clamp-3' : 'text-[13px] line-clamp-2'
//                         }`}
//                       >
//                         {item.title || 'Untitled'}
//                       </p>
//                     </div>

//                     {/* Multiple images indicator */}
//                     {mediaCount > 1 && (
//                       <div className="absolute top-2.5 right-2.5 bg-black/60 backdrop-blur-md text-white px-2 py-1 rounded-md text-[10px] font-bold shadow-sm">
//                         1/{mediaCount}
//                       </div>
//                     )}

//                     {/* Video play icon */}
//                     {item.isVideo && (
//                       <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
//                         <div className="bg-black/30 backdrop-blur-md border border-white/20 p-3.5 rounded-full text-white shadow-lg transform transition-all duration-500 ease-out scale-95 group-hover:scale-105 group-hover:bg-black/40">
//                           <Play fill="currentColor" size={22} className="ml-1" />
//                         </div>
//                       </div>
//                     )}

//                     {/* Price badge */}
//                     {item.price && (
//                       <div className="absolute top-2.5 left-2.5 bg-white/90 backdrop-blur-md dark:bg-zinc-900/90 text-zinc-900 dark:text-white text-[11px] font-semibold px-2.5 py-1 rounded-full border border-zinc-200/50 dark:border-zinc-700/50 shadow-sm transition-opacity duration-300">
//                         {item.price}
//                       </div>
//                     )}
//                   </motion.div>
//                 );
//               })}
//             </motion.div>
//           ) : (
//             <motion.div
//               key={`empty-${activeTab}`}
//               initial={{ opacity: 0, y: 10 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0 }}
//               className="flex flex-col items-center justify-center py-24 w-full text-zinc-400 dark:text-zinc-600 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-md"
//             >
//               {activeTab === 'all'      && <LayoutGrid  size={40} className="mb-4 opacity-50" />}
//               {activeTab === 'artworks' && <ImageIcon   size={40} className="mb-4 opacity-50" />}
//               {activeTab === 'videos'   && <Film        size={40} className="mb-4 opacity-50" />}
//               {activeTab === 'store'    && <ShoppingBag size={40} className="mb-4 opacity-50" />}
//               <p className="text-sm font-medium">No {activeTab === 'all' ? 'posts' : activeTab} published yet.</p>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       )}

//       {/* ── Lightbox ── */}
//       <AnimatePresence>
//         {selectedItem && (
//           <Lightbox item={selectedItem} onClose={() => setSelectedItem(null)} />
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }


import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Images as ImageIcon, Film, ShoppingBag, Play, LayoutGrid, Store, CircleFadingPlay, LayoutGridCircles } from 'lucide-react';
import Lightbox from './ProfileComponents/Lightbox'; // Adjust path if needed
import { fetchPostsService } from '../../service/media.service.js';

const TABS = [
  { id: 'all',      label: 'All',      icon: LayoutGridCircles },
  { id: 'artworks', label: 'Artworks', icon: ImageIcon },
  { id: 'videos',   label: 'Videos',   icon: CircleFadingPlay },
  { id: 'store',    label: 'Store',    icon: Store },
];

// Explicit Tailwind maps so JIT never purges dynamic spans
const COL_SPAN = {
  1: 'col-span-1',
  2: 'col-span-2',
  3: 'col-span-3',
  4: 'col-span-4',
};

const ROW_SPAN = {
  1: 'row-span-1',
  2: 'row-span-2',
};

// Track active column count matching `grid-cols-3 xl:grid-cols-4`
const useGridColumns = () => {
  const [cols, setCols] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth >= 1280 ? 4 : 3
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1280px)');
    const onChange = (e) => setCols(e.matches ? 4 : 3);
    setCols(mq.matches ? 4 : 3);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return cols;
};

// Simulate CSS `grid-flow-dense` placement to inspect row occupancy
const simulatePack = (spans, cols) => {
  const occupied = [];
  const placements = [];

  const isFree = (r, c, w, h) => {
    for (let dr = 0; dr < h; dr++) {
      for (let dc = 0; dc < w; dc++) {
        if (occupied[r + dr]?.[c + dc]) return false;
      }
    }
    return true;
  };

  const occupy = (r, c, w, h) => {
    for (let dr = 0; dr < h; dr++) {
      if (!occupied[r + dr]) occupied[r + dr] = Array(cols).fill(false);
      for (let dc = 0; dc < w; dc++) {
        occupied[r + dr][c + dc] = true;
      }
    }
  };

  spans.forEach((span, index) => {
    const w = Math.min(span.c, cols);
    const h = span.r;
    let placed = false;

    for (let r = 0; !placed; r++) {
      for (let c = 0; c <= cols - w; c++) {
        if (isFree(r, c, w, h)) {
          occupy(r, c, w, h);
          placements.push({ index, row: r, col: c, c: w, r: h });
          placed = true;
          break;
        }
      }
    }
  });

  return { placements, occupied, rowCount: occupied.length };
};

// Compute aspect-ratio-driven spans and heal bottom-row overhangs/gaps
const computeBentoSpans = (items, ratios, cols) => {
  const total = items.length;
  if (total === 0) return [];
  if (total === 1) return [{ c: cols, r: 2 }];
  if (total === 2) {
    return cols === 4
      ? [{ c: 2, r: 2 }, { c: 2, r: 2 }]
      : [{ c: 2, r: 2 }, { c: 1, r: 2 }];
  }

  // 1. Assign initial natural spans from media aspect ratios
  const spans = items.map((item, idx) => {
    const ratio =
      ratios[item.id] ||
      item.aspectRatio ||
      (item.width && item.height ? item.width / item.height : null);

    // Lead hero card when enough items exist to wrap cleanly around it
    if (idx === 0 && total >= 5) {
      return { c: 2, r: 2 };
    }

    if (ratio) {
      if (ratio >= 1.38) return { c: 2, r: 1 }; // Landscape
      if (ratio <= 0.76) return { c: 1, r: 2 }; // Portrait
      if (ratio >= 1.12 && idx % 6 === 0 && total >= 8) return { c: 2, r: 2 };
      return { c: 1, r: 1 };
    }

    // Balanced fallback rhythm before natural media dimensions load
    if (idx % 6 === 2) return { c: 1, r: 2 };
    if (idx % 5 === 3) return { c: 2, r: 1 };
    return { c: 1, r: 1 };
  });

  // 2. Tail-reconciliation pass: prevent tall trailing cards & fill final row gaps
  for (let pass = 0; pass < 8; pass++) {
    const { placements, occupied, rowCount } = simulatePack(spans, cols);
    if (rowCount === 0) break;

    const lastRow = rowCount - 1;
    const filledLast = occupied[lastRow].filter(Boolean).length;

    // If the bottom row is completely flush, we are done
    if (filledLast === cols) break;

    let mutated = false;

    // Fix A: A `row-span-2` card started on `lastRow - 1` and pokes down into `lastRow`
    const overhangingTall = [...placements]
      .reverse()
      .find((p) => p.r === 2 && p.row + p.r - 1 === lastRow);

    if (overhangingTall) {
      spans[overhangingTall.index] = { ...spans[overhangingTall.index], r: 1 };
      mutated = true;
    } else {
      // Fix B: Expand items sitting on `lastRow` horizontally to absorb empty trailing cells
      const bottomItems = placements
        .filter((p) => p.row === lastRow)
        .sort((a, b) => b.index - a.index);

      for (const candidate of bottomItems) {
        if (spans[candidate.index].c < cols) {
          const nextSpans = spans.map((s, idx) =>
            idx === candidate.index ? { ...s, c: s.c + 1 } : s
          );
          const nextSim = simulatePack(nextSpans, cols);
          const nextFilled = nextSim.occupied[nextSim.rowCount - 1]?.filter(Boolean).length || 0;

          if (
            nextSim.rowCount < rowCount ||
            (nextSim.rowCount === rowCount && nextFilled > filledLast)
          ) {
            spans[candidate.index] = nextSpans[candidate.index];
            mutated = true;
            break;
          }
        }
      }
    }

    if (!mutated) break;
  }

  return spans;
};

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045 } },
};

const cardVariants = {
  hidden:  { opacity: 0, y: 14, scale: 0.98 },
  visible: { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:    { opacity: 0, scale: 0.96, transition: { duration: 0.18 } },
};

export default function UserCollection() {
  const [activeTab,    setActiveTab]    = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);
  const [uploads,      setUploads]      = useState([]);
  const [ratios,       setRatios]       = useState({});
  const [loading,      setLoading]      = useState(true);
  const [error,        setError]        = useState(null);

  const cols = useGridColumns();

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setLoading(true);
        const formattedData = await fetchPostsService();
        setUploads(formattedData);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch posts:', err);
        setError(err.message || 'Failed to fetch posts.');
      } finally {
        setLoading(false);
      }
    };
    loadPosts();
  }, []);

  // Capture real media aspect ratios as thumbnails/videos load
  const recordRatio = useCallback((id, width, height) => {
    if (!width || !height) return;
    const nextRatio = Number((width / height).toFixed(2));
    setRatios((prev) => (prev[id] === nextRatio ? prev : { ...prev, [id]: nextRatio }));
  }, []);

  const filtered = useMemo(
    () => (activeTab === 'all' ? uploads : uploads.filter((u) => u.category === activeTab)),
    [activeTab, uploads]
  );

  const spans = useMemo(
    () => computeBentoSpans(filtered, ratios, cols),
    [filtered, ratios, cols]
  );

  const skeletonSpans = useMemo(
    () => computeBentoSpans(Array.from({ length: 8 }, (_, id) => ({ id })), {}, cols),
    [cols]
  );

  return (
    <div className="lg:col-span-9 w-full min-h-0">
      {/* ── Tabs (Horizontally scrollable on mobile) ── */}
      <div
        className="flex items-center gap-1 border-b border-zinc-200 dark:border-zinc-800 mb-6 w-full overflow-x-auto whitespace-nowrap [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {TABS.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`relative py-3 px-4 text-sm font-medium flex items-center gap-2 transition-colors duration-200 shrink-0 ${
                active
                  ? 'text-zinc-900 dark:text-white'
                  : 'text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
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
        <div className="grid grid-cols-3 xl:grid-cols-4 gap-1.5 auto-rows-[140px] sm:auto-rows-[180px] lg:auto-rows-[210px] grid-flow-dense w-full">
          {skeletonSpans.map((span, i) => (
            <div
              key={i}
              className={`${COL_SPAN[span.c] || 'col-span-1'} ${ROW_SPAN[span.r] || 'row-span-1'} rounded-lg bg-zinc-200 dark:bg-zinc-800/80 animate-pulse`}
            />
          ))}
        </div>
      )}

      {/* ── Dynamic Balanced Bento Grid ── */}
      {!loading && !error && (
        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div
              key={activeTab}
              variants={gridVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="grid grid-cols-3 xl:grid-cols-4 gap-0.5 auto-rows-[140px] sm:auto-rows-[180px] lg:auto-rows-[210px] grid-flow-dense w-full"
              >
              {filtered.map((item, index) => {
                const span = spans[index] || { c: 1, r: 1 };
                const spanClasses = `${COL_SPAN[span.c] || 'col-span-1'} ${ROW_SPAN[span.r] || 'row-span-1'}`;

                return (
                  <motion.div
                    key={item.id}
                    layout
                    layoutId={`card-${item.id}`}
                    variants={cardVariants}
                    onClick={() => setSelectedItem(item)}
                    className={`${spanClasses} relative overflow-hidden rounded-sm bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/70 group cursor-pointer`}
                  >
                    {/* Media: Handle Video vs Image */}
                    {item.isVideo && item.coverImage ? (
                      <video
                        src={`${item.coverImage}#t=0.1`}
                        preload="metadata"
                        muted
                        playsInline
                        onLoadedMetadata={(e) =>
                          recordRatio(item.id, e.currentTarget.videoWidth, e.currentTarget.videoHeight)
                        }
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    ) : item.coverImage ? (
                      <img
                        src={item.coverImage}
                        alt={item.title}
                        onLoad={(e) =>
                          recordRatio(item.id, e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)
                        }
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-300 dark:text-zinc-700">
                        <ImageIcon size={28} strokeWidth={1.4} />
                      </div>
                    )}

                    {/* Permanent readable gradient overlay for the title */}
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 group-hover:opacity-90" />

                    {/* Subtle hover dim */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />

                    {/* Permanent Title */}
                    <div className="absolute bottom-0 left-0 right-0 p-3 transition-transform duration-500 ease-out group-hover:-translate-y-1">
                      <p className="text-white text-[13px] font-medium leading-tight line-clamp-2 drop-shadow-md font-Quicksand">
                        {item.title || 'Untitled'}
                      </p>
                    </div>

                    {/* Multiple images indicator */}
                    {item.mediaFiles?.length > 1 && (
                      <div className="absolute top-2.5 right-2.5 bg-black/65 backdrop-blur-md text-white px-2 py-1 rounded-md text-[10px] font-bold shadow-sm">
                        1/{item.mediaFiles.length}
                      </div>
                    )}

                    {/* Video play icon */}
                    {item.isVideo && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                        <div className="bg-black/35 backdrop-blur-md border border-white/20 p-3.5 rounded-full text-white shadow-lg transform transition-all duration-500 ease-out scale-95 group-hover:scale-105 group-hover:bg-black/50">
                          <Play fill="currentColor" size={22} className="ml-0.5" />
                        </div>
                      </div>
                    )}

                    {/* Price badge */}
                    {item.price && (
                      <div className="absolute top-2.5 left-2.5 bg-white/90 backdrop-blur-md dark:bg-zinc-900/90 text-zinc-900 dark:text-white text-[11px] font-semibold px-2.5 py-1 rounded-full border border-zinc-200/50 dark:border-zinc-700/50 shadow-sm">
                        {item.price}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key={`empty-${activeTab}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-24 w-full text-zinc-400 dark:text-zinc-600 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-lg"
              >
              {activeTab === 'all'      && <LayoutGrid  size={40} className="mb-4 opacity-50" />}
              {activeTab === 'artworks' && <ImageIcon   size={40} className="mb-4 opacity-50" />}
              {activeTab === 'videos'   && <CircleFadingPlay        size={40} className="mb-4 opacity-50" />}
              {activeTab === 'store'    && <ShoppingBag size={40} className="mb-4 opacity-50" />}
              <p className="text-sm font-medium">
                No {activeTab === 'all' ? 'posts' : activeTab} published yet.
              </p>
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