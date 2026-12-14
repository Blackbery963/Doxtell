// import React, { useState, useEffect, useRef, useMemo } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Search, X, Clock, Cloud, Calendar, MapPin, Heart, Plus, Check,
//   Sparkles, Palette, ShoppingBag, Users, Blocks, Camera,
//   ArrowUpRight, Clock3, TrendingUp, Flame,
//   User,
// } from "lucide-react";
// import { Link } from "react-router-dom";
// import BrandLogo from "../../components/common/BrandLogo";
// import Header from "../../components/common/Header";


// import ArtworkCard from "../../components/cards/gallery/Artwork.card";
// import PostCard from "../../components/cards/gallery/Post.card";
// import MomentCard from "../../components/cards/gallery/Moments.card";
// import DeepdiveCard from "../../components/cards/gallery/Deepdive.card";
// import OthersCard from "../../components/cards/gallery/Others.card";
// import CommunityCard from "../../components/cards/gallery/Community.card";


// /* ---------- CONFIG & PREMIUM COLORS ---------- */
// const CATEGORIES = [
//   { id: "all", label: "Everything", icon: Sparkles },
//   { id: "Arts", label: "Artworks", icon: Palette },
//   { id: "Moments", label: "Moments", icon: Camera },
//   { id: "Communities", label: "Communities", icon: Users },
//   { id: "Shop", label: "Shop", icon: ShoppingBag },
//   { id: "Resources", label: "Resources", icon: Blocks },
// ];

// const SUGGESTIONS = ["Oil painting", "Abstract", "Sketching", "Digital art", "Photography", "Sculpture"];

// // Premium subtle accents for each category
// const CAT_COLORS = {
//   Arts: { text: "text-indigo-600 dark:text-indigo-400", bg: "bg-indigo-600", lightBg: "bg-indigo-50 dark:bg-indigo-950/30", border: "border-indigo-200 dark:border-indigo-900/50" },
//   Moments: { text: "text-rose-600 dark:text-rose-400", bg: "bg-rose-600", lightBg: "bg-rose-50 dark:bg-rose-950/30", border: "border-rose-200 dark:border-rose-900/50" },
//   Communities: { text: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-600", lightBg: "bg-emerald-50 dark:bg-emerald-950/30", border: "border-emerald-200 dark:border-emerald-900/50" },
//   Shop: { text: "text-amber-700 dark:text-amber-500", bg: "bg-amber-600", lightBg: "bg-amber-50 dark:bg-amber-950/30", border: "border-amber-200 dark:border-amber-900/50" },
//   Resources: { text: "text-teal-600 dark:text-teal-400", bg: "bg-teal-600", lightBg: "bg-teal-50 dark:bg-teal-950/30", border: "border-teal-200 dark:border-teal-900/50" },
// };

// const U = (id, w = 700) => `https://images.unsplash.com/${id}?w=${w}&q=80`;

// /* ---------- MOCK DATA ---------- */
// const DATA = [
//   { id: "a1", type: "artwork", cat: "Arts", title: "Silent Portraits", author: "Elena R.", likes: 1284, tags: ["portrait", "oil painting"], image: U("photo-1531746020798-e6953c6e8e04", 600) },
//   { id: "w1", type: "weather", cat: "widget", city: "Kolkata", temp: "28°", condition: "Hazy light, soft shadows. Good day for plein air." },
//   { id: "m1", type: "moment", cat: "Moments", title: "Studio morning light", author: "Sarah J.", tags: ["studio", "photography"], image: U("photo-1513364776144-60967b0f800f", 800) },
//   { id: "c1", type: "community", cat: "Communities", title: "Urban Sketchers", author: "24k members", live: 312, tags: ["sketching", "urban"], people: ["AM", "JT", "LK", "RS"], blurb: "Draw your city, one corner at a time." },
//   { id: "p1", type: "product", cat: "Shop", title: "Matte acrylic set", author: "Supply Co.", price: "₹1,450", tags: ["acrylic", "paint"], image: U("photo-1586075010999-9bc9e4c17613", 600) },
//   { id: "r1", type: "resource", cat: "Resources", subType: "Guide", title: "Oil mastery, step by step", author: "ArtDaily", time: "12 min", tags: ["oil painting", "guide"], blurb: "From underpainting to glazing, with a materials checklist." },
//   { id: "a2", type: "artwork", cat: "Arts", title: "Abstract blue", author: "Mia T.", likes: 902, tags: ["abstract"], image: U("photo-1547891654-e66ed7ebb968", 800) },
//   { id: "i1", type: "insight", cat: "Communities", title: "Most-saved medium this week", value: "Gouache", delta: "+38%", bars: [30, 42, 38, 55, 61, 74, 88], tags: ["insight", "trending"] },
//   { id: "m2", type: "moment", cat: "Moments", title: "Palette after a long day", author: "Dev P.", tags: ["palette"], image: U("photo-1460661419201-fd4cecdf8a8b", 600) },
//   { id: "h1", type: "history", cat: "widget", year: "1889", event: "Van Gogh paints The Starry Night from his asylum window." },
//   { id: "a3", type: "artwork", cat: "Arts", title: "Tidal study no. 4", author: "Rhea S.", likes: 640, tags: ["watercolor", "landscape"], image: U("photo-1578301978693-85fa9c0320b9", 600) },
//   { id: "r2", type: "resource", cat: "Resources", subType: "Paper", title: "Colour theory research", author: "Uni of Arts", time: "25 min", tags: ["colour", "research"], blurb: "How simultaneous contrast changes what we see in a painting." },
//   { id: "c2", type: "community", cat: "Communities", title: "Watercolor Wednesdays", author: "8.1k members", live: 94, tags: ["watercolor"], people: ["PN", "DG", "SK"], blurb: "A weekly prompt and a lot of puddles." },
//   { id: "p2", type: "product", cat: "Shop", title: "Hog-hair brush trio", author: "Atelier Nine", price: "₹820", tags: ["brushes", "oil painting"], image: U("photo-1513364776144-60967b0f800f", 500) },
// ];

// /* ---------- SHARED COMPONENTS ---------- */
// const Like = ({ n, color }) => {
//   const [on, setOn] = useState(false);
//   return (
//     <button onClick={(e) => { e.stopPropagation(); setOn(!on); }} aria-pressed={on} className={`flex items-center gap-1.5 text-xs tabular-nums text-zinc-500 hover:${color.text} transition-colors`}>
//       <Heart size={14} className={on ? `fill-current ${color.text}` : ""} />
//       {(n + (on ? 1 : 0)).toLocaleString()}
//     </button>
//   );
// };


// const RENDER = { artwork: ArtworkCard, moment: MomentCard, community: CommunityCard, product: ArtworkCard, resource: DeepdiveCard, insight: DeepdiveCard, weather: OthersCard, history: OthersCard };

// /* ---------- PAGE ---------- */
// const SearchPage = () => {
//   const [query, setQuery] = useState("");
//   const [activeCategory, setActiveCategory] = useState("all");
//   const [isFocused, setIsFocused] = useState(false);
//   const [history, setHistory] = useState(["Watercolor", "Digital"]);
  
//   const inputRef = useRef(null);
//   const boxRef = useRef(null);

//   useEffect(() => {
//     const onDown = (e) => boxRef.current && !boxRef.current.contains(e.target) && setIsFocused(false);
//     const onKey = (e) => {
//       if (e.key === "/" && document.activeElement?.tagName !== "INPUT") { e.preventDefault(); inputRef.current?.focus(); }
//       if (e.key === "Escape") { setIsFocused(false); inputRef.current?.blur(); }
//     };
//     document.addEventListener("mousedown", onDown);
//     document.addEventListener("keydown", onKey);
//     return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
//   }, []);

//   const q = query.trim().toLowerCase();

//   const counts = useMemo(() => {
//     const c = { all: DATA.filter((d) => d.cat !== "widget").length };
//     DATA.forEach((d) => { c[d.cat] = (c[d.cat] || 0) + 1; });
//     return c;
//   }, []);

//   const results = DATA.filter((d) => {
//     if (d.cat === "widget") return !q && activeCategory === "all";
//     if (activeCategory !== "all" && d.cat !== activeCategory) return false;
//     if (!q) return true;
//     const hay = [d.title, d.author, d.excerpt, d.blurb, ...(d.tags || [])].join(" ").toLowerCase();
//     return hay.includes(q);
//   });

//   const submit = (term) => {
//     setQuery(term);
//     setIsFocused(false);
//     if (term && !history.map((h) => h.toLowerCase()).includes(term.toLowerCase())) setHistory([term, ...history].slice(0, 4));
//   };

//   return (
//     <div className="min-h-screen px-2 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-Quicksand ">
      
//       {/* Header outside Hero for structural cleanliness */}

//       <header className="w-full max-w-7xl mx-auto px-4 lg:px-6 py-4 flex justify-between items-center z-50 relative">
//         <BrandLogo />
//         <Link to="/profile" aria-label="Your account">
//           <Link to="/profile">
//           <User className="w-5 h-5 text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors cursor-pointer" />                  </Link>
//         </Link>
//       </header>

//         <section className="relative max-w-7xl mx-auto border border-zinc-200/50 dark:border-zinc-800/50 rounded-2xl flex items-center justify-center z-100 ">
        
//         {/* Background Image & Overlays (Isolated overflow-hidden) */}
//         <div className="absolute inset-0 z-0 rounded-2xl overflow-hidden pointer-events-none">
//           <img 
//             src="https://i.pinimg.com/736x/d6/1d/4b/d61d4b863e760af97115c82a335c714b.jpg"
//             alt="Artistic Background" 
//             className="w-full h-full object-cover opacity-[0.25] dark:opacity-20 mix-blend-multiply dark:mix-blend-overlay"
//           />
//           <div className="absolute inset-0 bg-linear-to-b from-zinc-100/10 via-zinc-100/50 to-zinc-50 dark:from-zinc-950/20 dark:via-zinc-950/60 dark:to-zinc-950" />
//         </div>

//         {/* Compact Hero Content (Dropdown allows overflow) */}
//         <div className="relative z-10 w-full max-w-2xl mx-auto px-4 sm:px-6 py-10 sm:py-14 flex flex-col items-center text-center">
          
//           <motion.div 
//             initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: "easeOut" }}
//             className="inline-flex items-center gap-1.5 mb-4 px-2.5 py-1 rounded-full bg-white/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 backdrop-blur-md shadow-sm"
//           >
//             <Sparkles className="w-3 h-3 text-zinc-600 dark:text-zinc-400" />
//             <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
//               Gallery
//             </span>
//           </motion.div>

//           <motion.h1 
//             initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
//             className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mb-3"
//           >
//             Find your next <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-500 to-zinc-900 dark:from-zinc-400 dark:to-white italic pr-1">inspiration.</span>
//           </motion.h1>

//           <motion.p 
//             initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
//             className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mb-8 max-w-md mx-auto leading-relaxed"
//           >
//             Discover master designers, photographers, and artists shaping the digital craft.
//           </motion.p>

//           {/* Compact Search Bar with Integrated Dropdown */}
//           <motion.div 
//             initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
//             className="w-full max-w-md mx-auto relative z-50"
//             ref={boxRef}
//           >
//             <div className={`absolute inset-0 bg-zinc-200/50 dark:bg-zinc-800/50 rounded-xl blur-lg transition-all duration-300 ${isFocused ? 'bg-zinc-300/50 dark:bg-zinc-700/50 opacity-100' : 'opacity-0'}`} />
            
//             <div className={`relative h-12 flex items-center bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl border rounded-xl shadow-sm transition-all duration-300 ${isFocused ? 'border-zinc-400 dark:border-zinc-500 ring-1 ring-zinc-400 dark:ring-zinc-600' : 'border-zinc-200 dark:border-zinc-800'}`}>
//               <Search className="ml-4 w-4 h-4 text-zinc-400 dark:text-zinc-500 shrink-0" />
//               <input
//                 type="text"
//                 ref={inputRef}
//                 value={query}
//                 onFocus={() => setIsFocused(true)}
//                 onChange={(e) => setQuery(e.target.value)}
//                 onKeyDown={(e) => e.key === "Enter" && submit(query.trim())}
//                 placeholder="Search by name, role, or specialty..."
//                 className="w-full h-full px-3 bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 outline-none"
//               />
//               {query ? (
//                 <button onClick={() => setQuery("")} aria-label="Clear search" className="mr-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 p-1.5 rounded-md"><X size={14} className="text-zinc-500" /></button>
//               ) : (
//                 <kbd className="hidden md:block mr-3 text-[10px] px-1.5 py-0.5 rounded border border-zinc-200 dark:border-zinc-700 text-zinc-400">/</kbd>
//               )}
//             </div>

//             {/* Trending / History Dropdown */}
//             <AnimatePresence>
//               {isFocused && (
//                 <motion.div 
//                   initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 4 }} transition={{ duration: 0.15 }} 
//                   className="absolute top-[calc(100%+8px)] inset-x-0 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl rounded-xl shadow-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden text-left"
//                 >
//                   <div className="p-4">
//                     <p className="px-1 pb-3 text-[11px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5"><Flame size={14} /> Trending</p>
//                     <div className="flex flex-wrap gap-2">
//                       {SUGGESTIONS.map((s) => (
//                         <button key={s} onClick={() => submit(s)} className="text-xs font-medium px-3.5 py-1.5 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/50 dark:border-zinc-700/50 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors text-zinc-700 dark:text-zinc-300">{s}</button>
//                       ))}
//                     </div>
//                   </div>
//                   {history.length > 0 && (
//                     <div className="border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-950/50 py-1">
//                       {history.map((t) => (
//                         <button key={t} onClick={() => submit(t)} className="w-full flex items-center justify-between px-5 py-3 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors group">
//                           <span className="flex items-center gap-3"><Clock size={15} className="text-zinc-400 group-hover:text-zinc-800 dark:group-hover:text-zinc-200 transition-colors" /> {t}</span>
//                           <ArrowUpRight size={15} className="opacity-0 group-hover:opacity-100 text-zinc-400" />
//                         </button>
//                       ))}
//                     </div>
//                   )}
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </motion.div>
          
//         </div>
//       </section>

//       {/* --- STICKY FILTERS --- */}
//       <div className="sticky top-0 z-40 pb-3 pt-2 bg-zinc-50/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-200/50 dark:border-zinc-800/50 shadow-sm">
//         <div className="max-w-7xl mx-auto px-4 lg:px-6 flex md:justify-center gap-2.5 overflow-x-auto hide-scrollbar ">
//           {CATEGORIES.map((c) => {
//             const on = activeCategory === c.id;
//             const colorClass = CAT_COLORS[c.id]?.bg || "bg-rose-900";
//             return (
//               <button
//                 key={c.id}
//                 onClick={() => setActiveCategory(c.id)}
//                 className={`
//                   shrink-0 flex items-center gap-2 pl-3 pr-4 py-2 rounded-full text-xs font-bold transition-all border
//                   ${on 
//                     ? `${colorClass} text-white border-transparent shadow-md` 
//                     : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"}
//                 `}
//               >
//                 <c.icon size={14} className={on ? "opacity-100" : "opacity-60"} />
//                 {c.label}
//                 <span className={`tabular-nums ${on ? "text-white/80" : "text-zinc-400"}`}>{counts[c.id] || 0}</span>
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* --- FLUID MASONRY LAYOUT --- */}
//       <main className="max-w-7xl mx-auto lg:px-2 py-8">
//         <div className="flex items-center justify-between mb-6">
//            <h2 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
//              {q ? `Results for "${query}"` : activeCategory === "all" ? "Discover" : CATEGORIES.find((c) => c.id === activeCategory).label}
//            </h2>
//            <span className="text-xs font-medium text-zinc-500">{results.length} items</span>
//         </div>

//         {results.length === 0 ? (
//           <div className="text-center py-32 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl">
//             <Search size={36} className="mx-auto text-zinc-300 dark:text-zinc-700" />
//             <h3 className="font-serif text-2xl mt-4 text-zinc-900 dark:text-zinc-100">Nothing found for "{query}"</h3>
//             <p className="text-sm text-zinc-500 mt-2">Try searching for an artist, technique, or medium.</p>
//             <button onClick={() => { setQuery(""); setActiveCategory("all"); }} className="mt-6 text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 hover:bg-rose-900 dark:hover:bg-rose-900 dark:hover:text-white transition-colors">
//               Clear filters
//             </button>
//           </div>
//         ) : (
//           <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 md:gap-6">
//             <AnimatePresence mode="popLayout">
//               {results.map((item) => {
//                 const Card = RENDER[item.type];
//                 return (
//                   <motion.div
//                     key={item.id}
//                     layout
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, scale: 0.95 }}
//                     transition={{ duration: 0.3 }}
//                     className="break-inside-avoid mb-4 md:mb-6 cursor-pointer"
//                   >
//                     <Card item={item} />
//                   </motion.div>
//                 );
//               })}
//             </AnimatePresence>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// };




import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import {
  Search, X, Clock, Sparkles, Palette, ShoppingBag, Users, Blocks, Camera, User, ArrowUp,
} from "lucide-react";
import { Link } from "react-router-dom";
import BrandLogo from "../../components/common/BrandLogo";

import ArtworkCard from "../../components/cards/gallery/Artwork.card";
import MomentCard from "../../components/cards/gallery/Moments.card";
import DeepdiveCard from "../../components/cards/gallery/Deepdive.card";
import OthersCard from "../../components/cards/gallery/Others.card";
import CommunityCard from "../../components/cards/gallery/Community.card";
import PostCard from "../../components/cards/gallery/Post.card";


/* ---------- CONFIG ---------- */
const CATEGORIES = [
  { id: "all", label: "Everything", icon: Sparkles },
  { id: "Arts", label: "Post", icon: Palette },
  { id: "Moments", label: "Moments", icon: Camera },
  { id: "Communities", label: "Communities", icon: Users },
  { id: "Shop", label: "Shop", icon: ShoppingBag },
  { id: "Resources", label: "Resources", icon: Blocks },
];

const SUGGESTIONS = ["Oil painting", "Abstract", "Sketching", "Digital art", "Photography", "Sculpture"];

const DOT = {
  Arts: "bg-indigo-500",
  Moments: "bg-rose-500",
  Communities: "bg-emerald-500",
  Shop: "bg-amber-500",
  Resources: "bg-teal-500",
};

const U = (id, w = 700) => `https://images.unsplash.com/${id}?w=${w}&q=80`;

/* ---------- MOCK DATA ---------- */
const DATA = [
  { id: "a1", type: "post", cat: "Arts", title: "Silent Portraits", author: "Elena R.", likes: 1284, tags: ["portrait", "oil painting"], image: U("photo-1531746020798-e6953c6e8e04", 600) },
  { id: "w1", type: "weather", cat: "widget", city: "Kolkata", temp: "28°", condition: "Hazy light, soft shadows. Good day for plein air." },
  { id: "m1", type: "moment", cat: "Moments", title: "Studio morning light", author: "Sarah J.", tags: ["studio", "photography"], image: U("photo-1513364776144-60967b0f800f", 800) },
  { id: "c1", type: "community", cat: "Communities", title: "Urban Sketchers", author: "24k members", live: 312, tags: ["sketching", "urban"], people: ["AM", "JT", "LK", "RS"], blurb: "Draw your city, one corner at a time." },
  { id: "p1", type: "product", cat: "Shop", title: "Matte acrylic set", author: "Supply Co.", price: "₹1,450", tags: ["acrylic", "paint"], image: U("photo-1586075010999-9bc9e4c17613", 600) },
  { id: "r1", type: "resource", cat: "Resources", subType: "Guide", title: "Oil mastery, step by step", author: "ArtDaily", time: "12 min", tags: ["oil painting", "guide"], blurb: "From underpainting to glazing, with a materials checklist." },
  { id: "a2", type: "post", cat: "Arts", title: "Abstract blue", author: "Mia T.", likes: 902, tags: ["abstract"], image: U("photo-1547891654-e66ed7ebb968", 800) },
  { id: "i1", type: "insight", cat: "Communities", title: "Most-saved medium this week", value: "Gouache", delta: "+38%", bars: [30, 42, 38, 55, 61, 74, 88], tags: ["insight", "trending"] },
  { id: "m2", type: "moment", cat: "Moments", title: "Palette after a long day", author: "Dev P.", tags: ["palette"], image: U("photo-1460661419201-fd4cecdf8a8b", 600) },
  { id: "h1", type: "history", cat: "widget", year: "1889", event: "Van Gogh paints The Starry Night from his asylum window." },
  { id: "a3", type: "post", cat: "Arts", title: "Tidal study no. 4", author: "Rhea S.", likes: 640, tags: ["watercolor", "landscape"], image: U("photo-1578301978693-85fa9c0320b9", 600) },
  { id: "r2", type: "resource", cat: "Resources", subType: "Paper", title: "Colour theory research", author: "Uni of Arts", time: "25 min", tags: ["colour", "research"], blurb: "How simultaneous contrast changes what we see in a painting." },
  { id: "c2", type: "community", cat: "Communities", title: "Watercolor Wednesdays", author: "8.1k members", live: 94, tags: ["watercolor"], people: ["PN", "DG", "SK"], blurb: "A weekly prompt and a lot of puddles." },
  { id: "p2", type: "product", cat: "Shop", title: "Hog-hair brush trio", author: "Atelier Nine", price: "₹820", tags: ["brushes", "oil painting"], image: U("photo-1513364776144-60967b0f800f", 500) },
];

const RENDER = {
  post: PostCard, moment: MomentCard, community: CommunityCard, product: ArtworkCard,
  resource: DeepdiveCard, insight: DeepdiveCard, weather: OthersCard, history: OthersCard,
};

const matches = (d, q) =>
  !q || [d.title, d.author, d.excerpt, d.blurb, ...(d.tags || [])].join(" ").toLowerCase().includes(q);

/* ---------- PAGE ---------- */
const SearchPage = () => {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [history, setHistory] = useState(["Watercolor", "Digital"]);
  const [pastHero, setPastHero] = useState(false);

  const inputRef = useRef(null);
  const sentinelRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === "Escape") inputRef.current?.blur();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const q = query.trim().toLowerCase();

  const counts = useMemo(() => {
    const c = { all: 0 };
    DATA.forEach((d) => {
      if (d.cat === "widget" || !matches(d, q)) return;
      c.all += 1;
      c[d.cat] = (c[d.cat] || 0) + 1;
    });
    return c;
  }, [q]);

  const results = DATA.filter((d) => {
    if (d.cat === "widget") return !q && activeCategory === "all";
    if (activeCategory !== "all" && d.cat !== activeCategory) return false;
    return matches(d, q);
  });

  const itemCount = results.filter((d) => d.cat !== "widget").length;

  const submit = (term) => {
    setQuery(term);
    inputRef.current?.blur();
    if (term && !history.some((h) => h.toLowerCase() === term.toLowerCase())) {
      setHistory([term, ...history].slice(0, 4));
    }
  };

  const backToSearch = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => inputRef.current?.focus(), 350);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-Quicksand">
        
        {/* Header & Hero wrapped together for shared background */}
        <div className="relative">
          {/* Subtle minimal background image */}
          <div 
              className="absolute inset-0 z-0 opacity-10 dark:opacity-20 pointer-events-none mix-blend-luminosity"            style={{
              backgroundImage: `url('https://i.pinimg.com/736x/d6/1d/4b/d61d4b863e760af97115c82a335c714b.jpg')`,
              backgroundSize: "cover",
              backgroundPosition: "center 20%",
            }}
          />
          {/* Gradient overlay to smoothly fade into the page background below */}
          <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-zinc-50/70 to-zinc-50 dark:via-zinc-950/70 dark:to-zinc-950 pointer-events-none" />

          <div className="relative z-10">
            {/* Top bar */}
            <header className="w-full max-w-7xl mx-auto px-2 lg:px-6 py-4 flex justify-between items-center">
              <BrandLogo />
              <Link
                to="/profile"
                aria-label="Your account"
                className="p-2 -mr-2 rounded-full text-zinc-500 hover:text-zinc-900 dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-white transition-colors"
              >
                <User className="w-5 h-5" />
              </Link>
            </header>

            {/* Hero Section */}
            <section className="w-full max-w-7xl mx-auto px-2 lg:px-6 pt-6 sm:pt-10 pb-8 sm:pb-12">
              <div className="max-w-3xl">
                <h1 className="font-Playfair text-3xl sm:text-5xl leading-[1.1] tracking-tight text-zinc-900 dark:text-white">
                There's always something new to <span className="italic">inspire you.</span>
                </h1>
                <div className="mt-8 sm:mt-10 flex items-center gap-4 border-b border-zinc-300 dark:border-zinc-700 focus-within:border-zinc-900 dark:focus-within:border-white transition-colors pb-3">
                  <Search className="w-6 h-6 shrink-0 text-zinc-400" aria-hidden />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && submit(query.trim())}
                    placeholder="Search for creativity..."
                    aria-label="Search the gallery"
                    className="w-full bg-transparent text-xl sm:text-3xl outline-none placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
                  />
                  {query ? (
                    <button
                      onClick={() => { setQuery(""); inputRef.current?.focus(); }}
                      aria-label="Clear search"
                      className="p-1.5 rounded-full text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
                    >
                      <X size={18} />
                    </button>
                  ) : (
                    <kbd className="hidden md:block text-xs px-2 py-1 rounded border border-zinc-300 dark:border-zinc-700 text-zinc-400">/</kbd>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                  {SUGGESTIONS.slice(0, 5).map((s) => (
                    <button
                      key={s}
                      onClick={() => submit(s)}
                      className={`transition-colors hover:text-zinc-900 dark:hover:text-white ${
                        q === s.toLowerCase() ? "text-zinc-900 dark:text-white font-semibold" : "text-zinc-500"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                {history.length > 0 && (
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-400">
                    <Clock size={14} aria-label="Recent searches" />
                    {history.map((t) => (
                      <button key={t} onClick={() => submit(t)} className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                        {t}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
        <div ref={sentinelRef} aria-hidden className="h-px" />

        {/* Sticky tabs */}
        <nav
          aria-label="Content type"
          className="sticky top-0 z-40 bg-zinc-50/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800"
        >
          <div className="max-w-7xl mx-auto px-4 lg:px-6 flex items-center justify-between gap-4">
            <div className="flex gap-6 sm:gap-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {CATEGORIES.map((c) => {
                const on = activeCategory === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => setActiveCategory(c.id)}
                    aria-current={on}
                    className={`relative shrink-0 flex items-center gap-2 py-3.5 text-sm font-semibold transition-colors ${
                      on ? "text-zinc-900 dark:text-white" : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300"
                    }`}
                  >
                    {DOT[c.id] && <span className={`w-1.5 h-1.5 rounded-full ${DOT[c.id]}`} />}
                    {c.label}
                    <span className="text-xs font-normal tabular-nums text-zinc-400">{counts[c.id] || 0}</span>
                    {on && (
                      <motion.span
                        layoutId="tab-underline"
                        className="absolute inset-x-0 -bottom-px h-0.5 bg-zinc-900 dark:bg-white"
                        transition={{ type: "spring", stiffness: 500, damping: 40 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <AnimatePresence>
              {pastHero && (
                <motion.button
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  onClick={backToSearch}
                  className="shrink-0 hidden sm:flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
                >
                  <ArrowUp size={14} /> Search
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Feed */}
        <main className="max-w-7xl mx-auto px-2 lg:px-6 py-8">
          {q && (
            <p className="mb-6 text-sm text-zinc-500">
              {itemCount} {itemCount === 1 ? "result" : "results"} for <span className="text-zinc-900 dark:text-white font-semibold">“{query.trim()}”</span>
            </p>
          )}

          {results.length === 0 ? (
            <div className="py-28 max-w-sm mx-auto text-center">
              <h2 className="font-serif text-2xl">No matches for “{query.trim()}”</h2>
              <p className="text-sm text-zinc-500 mt-2">Try a medium, a technique, or an artist’s name.</p>
              <button
                onClick={() => { setQuery(""); setActiveCategory("all"); }}
                className="mt-6 text-sm font-semibold px-5 py-2.5 rounded-full bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 hover:opacity-90 transition-opacity"
              >
                Clear search
              </button>
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 md:gap-6">
              <AnimatePresence mode="popLayout">
                {results.map((item) => {
                  const Card = RENDER[item.type];
                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="break-inside-avoid mb-4 md:mb-6"
                    >
                      <Card item={item} />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </main>
      </div>
    </MotionConfig>
  );
};

export default SearchPage;

