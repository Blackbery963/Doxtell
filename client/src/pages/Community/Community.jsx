// // // import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
// // // import { Link, useParams } from 'react-router-dom';
// // // import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
// // // import {
// // //   Search, Plus, Users, Shield, Compass, Sparkles, User,
// // //   X, LogIn, ArrowRight, ShieldAlert, Hash
// // // } from 'lucide-react';
// // // import { toast, Toaster } from 'sonner';
// // // import BrandLogo from '../../components/common/BrandLogo.jsx';
// // // import { getAllCommunities } from '../../service/community.service.js';
// // // // import { getCommunitiesById } from '../../service/community.service.js';

// // // /* ------------------------------------------------------------------ */
// // // /* CONSTANTS & HELPERS                                                */
// // // /* ------------------------------------------------------------------ */

// // // // Replace with your authenticated user ID from context/store
// // // const CURRENT_USER_ID = 'user_123';

// // // const VIEWS = [
// // //   { id: 'discover', label: 'Discover', icon: Compass },
// // //   { id: 'joined', label: 'Joined', icon: Users },
// // //   { id: 'managing', label: 'Managing', icon: Shield },
// // // ];

// // // const getCreatorId = (creator) =>
// // //   typeof creator === 'object' && creator !== null
// // //     ? creator._id || creator.id
// // //     : creator;

// // // const getMemberCount = (community) => {
// // //   if (Array.isArray(community.members)) return community.members.length;
// // //   return community.membersCount ?? community.members ?? 0;
// // // };

// // // const formatMemberCount = (count) =>
// // //   count >= 1000 ? `${(count / 1000).toFixed(1)}k` : count;

// // // const checkMembership = (community, userId) => {
// // //   const isOwner = getCreatorId(community.creator) === userId;
// // //   if (isOwner || community.isJoined) return { isOwner, isMember: true };

// // //   if (Array.isArray(community.members)) {
// // //     const inMembers = community.members.some((m) =>
// // //       typeof m === 'object' && m !== null ? (m._id || m.id) === userId : m === userId
// // //     );
// // //     return { isOwner: false, isMember: inMembers };
// // //   }

// // //   return { isOwner: false, isMember: false };
// // // };

// // // /* ------------------------------------------------------------------ */
// // // /* COMPONENTS                                                         */
// // // /* ------------------------------------------------------------------ */

// // // function CommunityCardSkeleton() {
// // //   return (
// // //     <div className="flex flex-col overflow-hidden rounded-3xl border border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900 animate-pulse">
// // //       <div className="h-40 w-full bg-zinc-200 dark:bg-zinc-800" />
// // //       <div className="p-5 pt-0">
// // //         <div className="-mt-8 mb-3 h-16 w-16 rounded-2xl border-4 border-white bg-zinc-300 dark:border-zinc-900 dark:bg-zinc-700" />
// // //         <div className="mb-2 h-5 w-2/3 rounded-md bg-zinc-200 dark:bg-zinc-800" />
// // //         <div className="mb-1.5 h-3.5 w-full rounded bg-zinc-100 dark:bg-zinc-800/70" />
// // //         <div className="mb-4 h-3.5 w-4/5 rounded bg-zinc-100 dark:bg-zinc-800/70" />
// // //         <div className="mb-4 flex gap-1.5">
// // //           <div className="h-6 w-16 rounded-md bg-zinc-100 dark:bg-zinc-800" />
// // //           <div className="h-6 w-16 rounded-md bg-zinc-100 dark:bg-zinc-800" />
// // //         </div>
// // //         <div className="flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800/60">
// // //           <div className="h-4 w-24 rounded bg-zinc-100 dark:bg-zinc-800" />
// // //           <div className="h-7 w-16 rounded-full bg-zinc-200 dark:bg-zinc-800" />
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // function CommunityCard({ community, isOwner, isMember }) {
// // //   const communityId = community._id || community.id;
// // //   const coverUrl =
// // //     typeof community.coverImage === 'object'
// // //       ? community.coverImage?.url
// // //       : community.coverImage;
// // //   const logoUrl =
// // //     typeof community.logo === 'object'
// // //       ? community.logo?.url
// // //       : community.logo;
// // //   const memberCount = getMemberCount(community);

// // //   return (
// // //     <Link
// // //       to={`/community/${communityId}`}
// // //       className="group relative flex flex-col overflow-hidden rounded-3xl border border-zinc-200/80 bg-white transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-200/50 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:shadow-none"
// // //     >
// // //       {/* Banner */}
// // //       <div className="relative h-40 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
// // //         {coverUrl ? (
// // //           <img
// // //             src={coverUrl}
// // //             alt={`${community.name} cover`}
// // //             loading="lazy"
// // //             className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
// // //           />
// // //         ) : (
// // //           <div className="absolute inset-0 bg-gradient-to-br from-zinc-200 to-zinc-300 dark:from-zinc-800 dark:to-zinc-700 [background-size:16px_16px] bg-[radial-gradient(circle,rgba(0,0,0,0.05)_1px,transparent_1px)]" />
// // //         )}

// // //         {/* Badges Overlay */}
// // //         <div className="absolute left-3 top-3 flex gap-2">
// // //           {isOwner && (
// // //             <div className="flex items-center gap-1 rounded-full bg-zinc-900/80 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-md">
// // //               <Shield size={12} /> Admin
// // //             </div>
// // //           )}
// // //           {!isOwner && isMember && (
// // //             <span className="flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-medium text-zinc-900 backdrop-blur-md">
// // //               Joined
// // //             </span>
// // //           )}
// // //         </div>
// // //       </div>

// // //       {/* Content */}
// // //       <div className="relative flex flex-1 flex-col p-5 pt-0">
// // //         {/* Avatar (Overlapping banner) */}
// // //         <div className="-mt-8 mb-3 flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-zinc-100 shadow-sm dark:border-zinc-900 dark:bg-zinc-800">
// // //           {logoUrl ? (
// // //             <img src={logoUrl} alt={community.name} className="h-full w-full object-cover" />
// // //           ) : (
// // //             <Users size={24} className="text-zinc-400" />
// // //           )}
// // //         </div>

// // //         <h3 className="mb-1.5 text-lg font-bold leading-tight text-zinc-900 dark:text-white line-clamp-1">
// // //           {community.name}
// // //         </h3>

// // //         <p className="mb-4 text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2 flex-1">
// // //           {community.description}
// // //         </p>

// // //         {/* Tags */}
// // //         <div className="mb-4 flex flex-wrap gap-1.5">
// // //           {(community.tags || []).slice(0, 3).map((tag, idx) => (
// // //             <div
// // //               key={idx}
// // //               className="flex items-center gap-1 rounded-md bg-zinc-100 px-2 py-1 text-[11px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
// // //             >
// // //               <Hash size={10} /> {tag}
// // //             </div>
// // //           ))}
// // //         </div>

// // //         {/* Footer */}
// // //         <div className="mt-auto flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800/60">
// // //           <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
// // //             <Users size={14} />
// // //             <span>
// // //               {formatMemberCount(memberCount)} {memberCount === 1 ? 'member' : 'members'}
// // //             </span>
// // //           </div>

// // //           <button
// // //             type="button"
// // //             className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
// // //               isMember
// // //                 ? 'bg-zinc-100 text-zinc-900 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700'
// // //                 : 'bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200'
// // //             }`}
// // //           >
// // //             {isMember ? 'View' : <><LogIn size={14} /> Join</>}
// // //           </button>
// // //         </div>
// // //       </div>
// // //     </Link>
// // //   );
// // // }

// // // /* ------------------------------------------------------------------ */
// // // /* MAIN PAGE                                                          */
// // // /* ------------------------------------------------------------------ */



// // // export default function CommunityHub() {
// // //   const [communities, setCommunities] = useState([]);
// // //   const [view, setView] = useState('discover'); // discover | joined | managing
// // //   const [sort, setSort] = useState('popular');
// // //   const [query, setQuery] = useState('');
// // //   const [loading, setLoading] = useState(true);

// // //   const deferredQuery = useDeferredValue(query);
// // //   const searchRef = useRef(null);
// // //   // const {id} = useParams()

// // //   // "/" Hotkey focus
// // //   useEffect(() => {
// // //     const onKey = (e) => {
// // //       if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
// // //         e.preventDefault();
// // //         searchRef.current?.focus();
// // //       }
// // //     };
// // //     window.addEventListener('keydown', onKey);
// // //     return () => window.removeEventListener('keydown', onKey);
// // //   }, []);

// // //   // Fetch live communities from backend
// // //   useEffect(() => {
// // //     const fetchCommunities = async () => {
// // //       try {
// // //         setLoading(true);
// // //         const res = await getAllCommunities();
// // //         const list = Array.isArray(res) ? res : res?.communities || res?.data || [];
// // //         setCommunities(list);
// // //       } catch (error) {
// // //         toast.error(error?.response?.data?.message || error?.message || 'Failed to load communities');
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     };
// // //     fetchCommunities();
// // //   }, []);


// // //   // Fetch communities by ID 
// // //   // useEffect (() => {
// // //   //   const fetchCommunityByID = async () => {
// // //   //     try {
// // //   //       setLoading(true)
// // //   //       const res = await getCommunitiesById(id)
// // //   //       setCommunities(res?.communities || res?.community || res?.data || res)
// // //   //     } catch (error) {
// // //   //       console.error("Failed to fetch community", error)
// // //   //     }finally{
// // //   //       setLoading(false)
// // //   //     }
// // //   //   }
// // //   //   if(id) fetchCommunityByID()
// // //   // },[id])



// // //   /* ---------- Data Filtering ---------- */
// // //   const results = useMemo(() => {
// // //     const q = deferredQuery.trim().toLowerCase();

// // //     return communities
// // //       .filter((c) => {
// // //         const { isOwner, isMember } = checkMembership(c, CURRENT_USER_ID);
// // //         if (view === 'joined') return isMember;
// // //         if (view === 'managing') return isOwner;
// // //         return true; // discover shows all fetched communities
// // //       })
// // //       .filter((c) => {
// // //         if (!q) return true;
// // //         const nameMatch = (c.name || '').toLowerCase().includes(q);
// // //         const descMatch = (c.description || '').toLowerCase().includes(q);
// // //         const tagMatch = (c.tags || []).some((t) => t.toLowerCase().includes(q));
// // //         return nameMatch || descMatch || tagMatch;
// // //       })
// // //       .sort((a, b) => {
// // //         if (sort === 'name') return (a.name || '').localeCompare(b.name || '');
// // //         if (sort === 'newest') {
// // //           return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
// // //         }
// // //         return getMemberCount(b) - getMemberCount(a);
// // //       });
// // //   }, [communities, view, deferredQuery, sort]);

// // //   const isFiltering = !!deferredQuery.trim();

// // //   /* ---------- Render ---------- */
// // //   return (
// // //     <MotionConfig reducedMotion="user">
// // //       <div className="min-h-screen bg-zinc-50 font-Quicksand text-zinc-900 selection:bg-zinc-200 dark:bg-zinc-950 dark:text-zinc-100 dark:selection:bg-zinc-800">
// // //         <Toaster position="top-center" richColors theme="system" />

// // //         {/* Top Navbar */}
// // //         <nav className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur-xl dark:border-zinc-900 dark:bg-zinc-950/80 transition-colors">
// // //           <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
// // //             <div className="flex items-center gap-4">
// // //               <BrandLogo />
// // //             </div>

// // //             <div className="flex items-center gap-3">
// // //               <Link
// // //                 to="/community/create"
// // //                 className="hidden items-center gap-1.5 rounded-full bg-zinc-900 px-5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:scale-105 hover:bg-zinc-800 active:scale-95 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200 sm:flex"
// // //               >
// // //                 <Plus size={14} /> Create Community
// // //               </Link>
// // //               <Link
// // //                 to="/profile"
// // //                 className="grid h-9 w-9 place-items-center rounded-full border border-zinc-200 bg-zinc-100 text-zinc-600 transition-colors hover:bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
// // //               >
// // //                 <User size={18} />
// // //               </Link>
// // //             </div>
// // //           </div>
// // //         </nav>

// // //         <main className="mx-auto max-w-7xl px-2 pb-24 sm:px-6">
// // //           {/* COMPACT COMMUNITY HERO */}
// // //           <header
// // //             className="relative isolate mt-3 mb-7 overflow-hidden
// // //             rounded-2xl sm:rounded-3xl border border-zinc-200/70
// // //             dark:border-zinc-800 bg-zinc-950"
// // //           >
// // //             {/* Background */}
// // //             <div
// // //               className="absolute inset-0 -z-20 bg-cover bg-center"
// // //               style={{
// // //                 backgroundImage:
// // //                   "url('https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1800&q=85')",
// // //               }}
// // //             />

// // //             {/* Overlay */}
// // //             <div
// // //               className="absolute inset-0 -z-10 bg-gradient-to-r
// // //               from-black/85 via-black/65 to-black/35
// // //               dark:from-black/90 dark:via-black/75
// // //               dark:to-black/50"
// // //             />

// // //             <div className="relative z-10 px-5 py-6 sm:px-8 sm:py-7 lg:px-9">
// // //               {/* Label */}
// // //               <div
// // //                 className="mb-3 inline-flex items-center gap-1.5
// // //                 rounded-full border border-white/20
// // //                 bg-white/10 px-3 py-1 text-[10px]
// // //                 font-semibold tracking-wider text-white/90
// // //                 backdrop-blur-md"
// // //               >
// // //                 <Sparkles size={12} className="text-amber-300" />
// // //                 COMMUNITY HUB
// // //               </div>

// // //               {/* Heading */}
// // //               <h1
// // //                 className="max-w-xl text-[26px] font-bold
// // //                 leading-tight tracking-tight text-white
// // //                 sm:text-3xl lg:text-[34px]"
// // //               >
// // //                 {view === 'discover'
// // //                   ? 'Find your creative tribe.'
// // //                   : view === 'joined'
// // //                   ? 'Your active communities.'
// // //                   : 'Communities you lead.'}
// // //               </h1>

// // //               {/* Description */}
// // //               <p className="mt-2 max-w-lg text-xs leading-relaxed text-white/75 sm:text-sm">
// // //                 Connect with artists, exchange ideas, and discover communities that share your creative spirit.
// // //               </p>

// // //               {/* Glass Search */}
// // //               <div className="relative mt-5 max-w-lg z-10">
// // //                 <Search
// // //                   size={17}
// // //                   className="pointer-events-none absolute left-4 z-20 top-1/2 -translate-y-1/2 text-white/60"
// // //                 />

// // //                 <input
// // //                   ref={searchRef}
// // //                   value={query}
// // //                   onChange={(e) => setQuery(e.target.value)}
// // //                   placeholder="Search communities, interests..."
// // //                   className="h-11 w-full rounded-xl
// // //                     border border-white/25
// // //                     bg-white/[0.12] backdrop-blur-xl
// // //                     pl-11 pr-11 text-[13px] text-white
// // //                     shadow-[0_4px_20px_rgba(0,0,0,0.12)]
// // //                     outline-none transition-all duration-200
// // //                     placeholder:text-white/55
// // //                     hover:bg-white/[0.16]
// // //                     focus:border-white/50
// // //                     focus:bg-white/[0.18]
// // //                     focus:ring-2 focus:ring-white/15"
// // //                 />

// // //                 {query ? (
// // //                   <button
// // //                     type="button"
// // //                     onClick={() => setQuery('')}
// // //                     className="absolute right-3 top-1/2
// // //                       grid h-7 w-7 -translate-y-1/2
// // //                       place-items-center rounded-lg
// // //                       text-white/70 transition-colors
// // //                       hover:bg-white/15 hover:text-white"
// // //                   >
// // //                     <X size={15} />
// // //                   </button>
// // //                 ) : (
// // //                   <kbd
// // //                     className="pointer-events-none absolute
// // //                     right-3.5 top-1/2 hidden -translate-y-1/2
// // //                     rounded-md border border-white/20
// // //                     bg-white/10 px-2 py-0.5 text-[10px]
// // //                     text-white/60 sm:block"
// // //                   >
// // //                     /
// // //                   </kbd>
// // //                 )}
// // //               </div>
// // //             </div>
// // //           </header>

// // //           {/* Tab Views */}
// // //           <div className="mb-8 flex flex-col justify-between gap-4 border-b border-zinc-200 pb-px dark:border-zinc-800 sm:flex-row sm:items-center">
// // //             <div className="flex gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
// // //               {VIEWS.map((v) => (
// // //                 <button
// // //                   key={v.id}
// // //                   onClick={() => setView(v.id)}
// // //                   className={`group relative flex shrink-0 items-center gap-2 pb-3 text-sm font-medium transition-colors ${
// // //                     view === v.id
// // //                       ? 'text-zinc-900 dark:text-white'
// // //                       : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300'
// // //                   }`}
// // //                 >
// // //                   <v.icon
// // //                     size={16}
// // //                     className={
// // //                       view === v.id
// // //                         ? 'text-zinc-900 dark:text-white'
// // //                         : 'text-zinc-400 group-hover:text-zinc-500 dark:group-hover:text-zinc-300'
// // //                     }
// // //                   />
// // //                   {v.label}
// // //                   {view === v.id && (
// // //                     <motion.span
// // //                       layoutId="community-tab"
// // //                       className="absolute inset-x-0 -bottom-px h-0.5 rounded-t-full bg-zinc-900 dark:bg-white"
// // //                     />
// // //                   )}
// // //                 </button>
// // //               ))}
// // //             </div>
// // //           </div>

// // //           {/* Result Count */}
// // //           {!loading && isFiltering && results.length > 0 && (
// // //             <div className="mb-6 flex items-center justify-between text-xs text-zinc-500">
// // //               <span>
// // //                 Found {results.length} communit{results.length === 1 ? 'y' : 'ies'}
// // //               </span>
// // //               <button
// // //                 onClick={() => setQuery('')}
// // //                 className="font-medium underline-offset-2 hover:text-zinc-900 hover:underline dark:hover:text-white"
// // //               >
// // //                 Clear search
// // //               </button>
// // //             </div>
// // //           )}

// // //           {/* Content Grid */}
// // //           <section className="min-h-[400px]">
// // //             {loading ? (
// // //               <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
// // //                 {Array.from({ length: 8 }).map((_, idx) => (
// // //                   <CommunityCardSkeleton key={idx} />
// // //                 ))}
// // //               </div>
// // //             ) : results.length === 0 ? (
// // //               <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-zinc-200 py-24 text-center dark:border-zinc-800/60">
// // //                 <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-900">
// // //                   {view === 'managing' ? (
// // //                     <ShieldAlert size={24} className="text-zinc-400" />
// // //                   ) : (
// // //                     <Search size={24} className="text-zinc-400" />
// // //                   )}
// // //                 </div>
// // //                 <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
// // //                   {view === 'managing' && !isFiltering ? 'No communities managed' : 'No communities found'}
// // //                 </h3>
// // //                 <p className="max-w-sm text-xs text-zinc-500">
// // //                   {view === 'managing' && !isFiltering
// // //                     ? "You haven't created any communities yet. Start building your tribe today."
// // //                     : 'Try adjusting your search terms or exploring a different category.'}
// // //                 </p>
// // //                 {(isFiltering || view === 'managing') && (
// // //                   <button
// // //                     onClick={() => {
// // //                       setQuery('');
// // //                       setView('discover');
// // //                     }}
// // //                     className="mt-2 flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
// // //                   >
// // //                     Explore Discover <ArrowRight size={14} />
// // //                   </button>
// // //                 )}
// // //               </div>
// // //             ) : (
// // //               <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
// // //                 <AnimatePresence mode="popLayout">
// // //                   {results.map((community, i) => {
// // //                     const { isOwner, isMember } = checkMembership(community, CURRENT_USER_ID);
// // //                     const key = community._id || community.id;
// // //                     return (
// // //                       <motion.div
// // //                         key={key}
// // //                         layout
// // //                         initial={{ opacity: 0, scale: 0.95, y: 20 }}
// // //                         animate={{ opacity: 1, scale: 1, y: 0 }}
// // //                         exit={{ opacity: 0, scale: 0.95 }}
// // //                         transition={{ duration: 0.25, delay: Math.min(i, 12) * 0.04 }}
// // //                       >
// // //                         <CommunityCard community={community} isOwner={isOwner} isMember={isMember} />
// // //                       </motion.div>
// // //                     );
// // //                   })}
// // //                 </AnimatePresence>
// // //               </div>
// // //             )}
// // //           </section>
// // //         </main>

// // //         {/* Mobile Create FAB */}
// // //         <Link
// // //           to="/community/create"
// // //           className="fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-zinc-900 text-white shadow-xl transition-transform active:scale-95 dark:bg-white dark:text-zinc-900 sm:hidden"
// // //         >
// // //           <Plus size={24} />
// // //         </Link>
// // //       </div>
// // //     </MotionConfig>
// // //   );
// // // }


import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import {
  Search,
  Plus,
  Users,
  Shield,
  Compass,
  User,
  X,
  ArrowUpRight,
  ArrowRight,
  ShieldAlert,
  Flame,
  Clock,
  ArrowDownAZ,
  Check,
  SlidersHorizontal,
  ChevronsRight,
} from 'lucide-react';
import { toast, Toaster } from 'sonner';
import BrandLogo from '../../components/common/BrandLogo.jsx';
import { getAllCommunities } from '../../service/community.service.js';

/* ------------------------------------------------------------------ */
/* CONSTANTS & HELPERS                                                */
/* ------------------------------------------------------------------ */

// Replace with your authenticated user ID from context/store
const CURRENT_USER_ID = 'user_123';

const VIEWS = [
  { id: 'discover', label: 'Discover', icon: Compass },
  { id: 'joined', label: 'Joined', icon: Users },
  { id: 'managing', label: 'Managing', icon: Shield },
];

const SORT_OPTIONS = [
  { id: 'popular', label: 'Most Popular', short: 'Popular', icon: Flame },
  { id: 'newest', label: 'Newest First', short: 'Newest', icon: Clock },
  { id: 'name', label: 'Alphabetical', short: 'A–Z', icon: ArrowDownAZ },
];

// Curated studio surfaces for communities without a cover image
const STUDIO_SURFACES = [
  'from-zinc-800 via-zinc-900 to-black',
  'from-stone-800 via-neutral-900 to-zinc-950',
  'from-[#3a1622] via-zinc-900 to-zinc-950',
  'from-slate-800 via-zinc-900 to-zinc-950',
  'from-neutral-800 via-stone-900 to-black',
];

const getStudioSurface = (seed = '') => {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  return STUDIO_SURFACES[Math.abs(hash) % STUDIO_SURFACES.length];
};

const getCreatorId = (creator) =>
  typeof creator === 'object' && creator !== null
    ? creator._id || creator.id
    : creator;

const getMemberCount = (community) => {
  if (Array.isArray(community.members)) return community.members.length;
  return community.membersCount ?? community.members ?? 0;
};

const formatMemberCount = (count) =>
  count >= 1000 ? `${(count / 1000).toFixed(1)}k` : count;

const checkMembership = (community, userId) => {
  const isOwner = getCreatorId(community.creator) === userId;
  if (isOwner || community.isJoined) return { isOwner, isMember: true };

  if (Array.isArray(community.members)) {
    const inMembers = community.members.some((m) =>
      typeof m === 'object' && m !== null ? (m._id || m.id) === userId : m === userId
    );
    return { isOwner: false, isMember: inMembers };
  }

  return { isOwner: false, isMember: false };
};

/* ------------------------------------------------------------------ */
/* FULL-BLEED EDITORIAL POSTER CARD (LOCKED HEIGHT: 340px)            */
/* ------------------------------------------------------------------ */

function CommunityCardSkeleton() {
  return (
    <div className="relative flex h-[340px] flex-col justify-between overflow-hidden rounded-[26px] border border-zinc-200/80 bg-zinc-200/70 p-4 dark:border-zinc-800/80 dark:bg-zinc-900 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="h-9 w-9 rounded-xl bg-zinc-300/80 dark:bg-zinc-800" />
        <div className="h-6 w-14 rounded-full bg-zinc-300/80 dark:bg-zinc-800" />
      </div>
      <div className="space-y-3">
        <div className="h-5 w-2/3 rounded-md bg-zinc-300/80 dark:bg-zinc-800" />
        <div className="space-y-1.5">
          <div className="h-3.5 w-full rounded bg-zinc-300/60 dark:bg-zinc-800/70" />
          <div className="h-3.5 w-4/5 rounded bg-zinc-300/60 dark:bg-zinc-800/70" />
        </div>
        <div className="flex items-center justify-between border-t border-zinc-300/60 pt-3 dark:border-zinc-800">
          <div className="h-3.5 w-24 rounded bg-zinc-300/70 dark:bg-zinc-800" />
          <div className="h-7 w-16 rounded-full bg-zinc-300/80 dark:bg-zinc-800" />
        </div>
      </div>
    </div>
  );
}

function CommunityCard({ community, isOwner, isMember }) {
  const communityId = community._id || community.id;
  const coverUrl =
    typeof community.coverImage === 'object'
      ? community.coverImage?.url
      : community.coverImage;
  const logoUrl =
    typeof community.logo === 'object' ? community.logo?.url : community.logo;
  const memberCount = getMemberCount(community);
  const tags = Array.isArray(community.tags) ? community.tags.slice(0, 2) : [];
  const studioSurface = getStudioSurface(community.name || communityId);
  const monogram = (community.name || '?').trim().charAt(0).toUpperCase();

  return (
    <Link
      to={`/community/${communityId}`}
      className="group relative isolate flex lg:h-[340px] h-[300px] flex-col justify-between overflow-hidden rounded-[26px] bg-zinc-950 ring-1 ring-black/10 transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_24px_50px_-18px_rgba(0,0,0,0.35)] dark:ring-white/10 dark:hover:ring-white/25 dark:hover:shadow-[0_24px_50px_-18px_rgba(0,0,0,0.75)]"
    >
      {/* Background Canvas (Cover Image or Architectural Monogram Surface) */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={`${community.name} cover`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
        ) : (
          <div className={`relative h-full w-full bg-gradient-to-br ${studioSurface}`}>
            <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.22)_1px,transparent_1px)] [background-size:18px_18px]" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -top-6 select-none text-[160px] font-black leading-none text-white/[0.04] transition-transform duration-700 group-hover:scale-105"
            >
              {monogram}
            </span>
          </div>
        )}
      </div>

      {/* Top Subtle Scrim */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-black/55 via-black/20 to-transparent" />

      {/* Bottom Foggy Glass Fade */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[66%] backdrop-blur-[8px]"
        style={{
          maskImage: 'linear-gradient(to top, black 42%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to top, black 42%, transparent 100%)',
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[72%] bg-gradient-to-t from-zinc-950 via-zinc-950/85 via-45% to-transparent" />

      {/* Top Floating Bar */}
      <div className="relative z-10 flex items-start justify-between p-4">
        <div className="flex items-center gap-2">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/25 bg-zinc-900/70 shadow-md backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
            {logoUrl ? (
              <img
                src={logoUrl}
                alt={community.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-xs font-bold uppercase tracking-wider text-white/90">
                {(community.name || '?').slice(0, 2)}
              </span>
            )}
          </div>

          {isOwner && (
            <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/50 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white backdrop-blur-md">
              <Shield size={10} className="text-amber-300" />
              Admin
            </span>
          )}
          {!isOwner && isMember && (
            <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/15 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white backdrop-blur-md">
              <Check size={10} className="text-emerald-300" />
              Joined
            </span>
          )}
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md">
          <Users size={11} className="text-white/70" />
          {formatMemberCount(memberCount)}
        </div>
      </div>

      {/* Bottom Fixed-Geometry Editorial Block */}
      <div className="relative z-10 flex flex-col px-5 pb-4 pt-2">
        <h3 className="h-6 truncate text-[17px] font-bold tracking-tight text-white">
          {community.name}
        </h3>

        <p className="mt-1.5 h-10 line-clamp-2 text-[12.5px] leading-5 text-zinc-300/90">
          {community.description || 'A curated space to exchange ideas, craft, and stories.'}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/[0.12] pt-3">
          <div className="flex h-5 min-w-0 items-center gap-2 overflow-hidden text-[11px] font-medium text-zinc-400">
            {tags.length > 0 ? (
              tags.map((tag, idx) => (
                <span key={`${tag}-${idx}`} className="truncate">
                  #{tag}
                </span>
              ))
            ) : (
              <span className="text-zinc-500">Community</span>
            )}
          </div>

          <div
            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition-all duration-300 ${
              isMember
                ? 'border border-white/20 bg-white/10 text-white backdrop-blur-md group-hover:bg-white group-hover:text-zinc-950'
                : 'bg-white text-zinc-950 group-hover:bg-zinc-200'
            }`}
          >
            {isMember ? 'Enter' : 'Join'}
            <ChevronsRight
              size={12}
            />
          </div>
        </div>
      </div>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* MAIN PAGE                                                          */
/* ------------------------------------------------------------------ */

export default function CommunityHub() {
  const [communities, setCommunities] = useState([]);
  const [view, setView] = useState('discover'); // discover | joined | managing
  const [sort, setSort] = useState('popular'); // popular | newest | name
  const [selectedTag, setSelectedTag] = useState(null);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);

  const deferredQuery = useDeferredValue(query);
  const searchRef = useRef(null);
  const filterRef = useRef(null);

  // "/" Hotkey to focus search, "Escape" to blur or close filter popover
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

  // Close filter menu on outside click
  useEffect(() => {
    const onClickOutside = (e) => {
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setFilterOpen(false);
      }
    };
    if (filterOpen) document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, [filterOpen]);

  // Fetch live communities from backend
  useEffect(() => {
    const fetchCommunities = async () => {
      try {
        setLoading(true);
        const res = await getAllCommunities();
        const list = Array.isArray(res) ? res : res?.communities || res?.data || [];
        setCommunities(list);
      } catch (error) {
        toast.error(
          error?.response?.data?.message || error?.message || 'Failed to load communities'
        );
      } finally {
        setLoading(false);
      }
    };
    fetchCommunities();
  }, []);

  /* ---------- Derived Metadata ---------- */
  const { tabCounts, popularTags, totalMembers, previewLogos } = useMemo(() => {
    let joined = 0;
    let managing = 0;
    let membersSum = 0;
    const tagFreq = new Map();

    communities.forEach((c) => {
      const { isOwner, isMember } = checkMembership(c, CURRENT_USER_ID);
      if (isMember) joined += 1;
      if (isOwner) managing += 1;
      membersSum += Number(getMemberCount(c)) || 0;

      (c.tags || []).forEach((t) => {
        const clean = String(t).trim();
        if (clean) tagFreq.set(clean, (tagFreq.get(clean) || 0) + 1);
      });
    });

    const topTags = [...tagFreq.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([tag]) => tag);

    const previews = communities.slice(0, 4).map((c) => ({
      id: c._id || c.id,
      name: c.name || '?',
      logo: typeof c.logo === 'object' ? c.logo?.url : c.logo,
    }));

    return {
      tabCounts: { discover: communities.length, joined, managing },
      popularTags: topTags,
      totalMembers: membersSum,
      previewLogos: previews,
    };
  }, [communities]);

  /* ---------- Filtered & Sorted Results ---------- */
  const results = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();

    return communities
      .filter((c) => {
        const { isOwner, isMember } = checkMembership(c, CURRENT_USER_ID);
        if (view === 'joined') return isMember;
        if (view === 'managing') return isOwner;
        return true;
      })
      .filter((c) => {
        if (!selectedTag) return true;
        return (c.tags || []).some(
          (t) => t.toLowerCase() === selectedTag.toLowerCase()
        );
      })
      .filter((c) => {
        if (!q) return true;
        const nameMatch = (c.name || '').toLowerCase().includes(q);
        const descMatch = (c.description || '').toLowerCase().includes(q);
        const tagMatch = (c.tags || []).some((t) => t.toLowerCase().includes(q));
        return nameMatch || descMatch || tagMatch;
      })
      .sort((a, b) => {
        if (sort === 'name') return (a.name || '').localeCompare(b.name || '');
        if (sort === 'newest') {
          return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
        }
        return getMemberCount(b) - getMemberCount(a);
      });
  }, [communities, view, selectedTag, deferredQuery, sort]);

  const isFiltering = Boolean(deferredQuery.trim() || selectedTag);
  const activeSortOption = SORT_OPTIONS.find((opt) => opt.id === sort) || SORT_OPTIONS[0];

  const clearAllFilters = () => {
    setQuery('');
    setSelectedTag(null);
    setSort('popular');
  };

  const heroCopy = {
    discover: {
      index: '01 / DISCOVER',
      title: 'Where creative minds gather.',
      subtitle:
        'Focused rooms to share work, trade notes, and grow alongside people who care about the craft.',
    },
    joined: {
      index: '02 / YOUR SPACES',
      title: 'Your active communities.',
      subtitle:
        'Pick up right where you left off across your joined circles and ongoing critiques.',
    },
    managing: {
      index: '03 / STUDIO HOST',
      title: 'Communities you lead.',
      subtitle:
        'Shape the culture, moderate conversations, and curate the spaces you built.',
    },
  }[view];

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
                to="/community/create"
                className="hidden items-center gap-1.5 rounded-full bg-[#6B1D2F] px-5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#571625] active:scale-95 dark:bg-[#82243A] dark:hover:bg-[#962A43] sm:inline-flex"
              >
                <Plus size={14} /> Create Community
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

        {/* FLAT ARCHITECTURAL HERO (Left-Aligned Masthead with Taller Editorial Proportions) */}
        <header className="relative z-30 isolate border-b border-zinc-200/80 bg-white dark:border-zinc-800/80 dark:bg-zinc-950">
          {/* Subtle Flat Editorial Dot Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.45] dark:opacity-[0.18] [background-image:radial-gradient(#a1a1aa_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_60%_90%_at_85%_20%,#000_20%,transparent_100%)]"
          />

          <div className="mx-auto max-w-7xl px-4 pb-6 pt-8 sm:px-6 sm:pb-8 sm:pt-12">
            {/* Row 1: Editorial Index & Live Avatar Stack */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-[#6B1D2F] dark:bg-[#B83B56]" />
                {heroCopy.index}
              </div>

              {!loading && communities.length > 0 && (
                <div className="flex items-center gap-2.5">
                  <div className="flex -space-x-2">
                    {previewLogos.map((item) => (
                      <div
                        key={item.id}
                        className="flex h-6 w-6 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-zinc-100 text-[9px] font-bold uppercase text-zinc-600 dark:border-zinc-950 dark:bg-zinc-800 dark:text-zinc-300"
                      >
                        {item.logo ? (
                          <img
                            src={item.logo}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          item.name.slice(0, 1)
                        )}
                      </div>
                    ))}
                  </div>
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                      {communities.length}
                    </strong>{' '}
                    spaces ·{' '}
                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                      {formatMemberCount(totalMembers)}
                    </strong>{' '}
                    members
                  </span>
                </div>
              )}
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

            {/* Row 3: Left-Aligned Search & Filter Bar (Consistent Across Mobile & Desktop) */}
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
                  placeholder="Search communities, #tags..."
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

              {/* Filter / Sort Popover Button */}
              <div ref={filterRef} className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => setFilterOpen((prev) => !prev)}
                  aria-expanded={filterOpen}
                  aria-label="Sort and filter communities"
                  className={`inline-flex h-11 items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition-colors ${
                    filterOpen || sort !== 'popular'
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
                        const active = sort === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              setSort(opt.id);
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

                      {(isFiltering || sort !== 'popular') && (
                        <>
                          <div className="my-1.5 border-t border-zinc-100 dark:border-zinc-800" />
                          <button
                            type="button"
                            onClick={() => {
                              clearAllFilters();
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

            {/* Row 4: Integrated Flat Topic Filter Strip */}
            {!loading && popularTags.length > 0 && (
              <div className="mt-7 flex items-center justify-between gap-4 border-t border-zinc-100 pt-4 dark:border-zinc-900">
                <div className="flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  <button
                    type="button"
                    onClick={() => setSelectedTag(null)}
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                      selectedTag === null
                        ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                        : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white'
                    }`}
                  >
                    All Topics
                  </button>
                  {popularTags.map((tag) => {
                    const active = selectedTag === tag;
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setSelectedTag(active ? null : tag)}
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                          active
                            ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                            : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white'
                        }`}
                      >
                        #{tag}
                      </button>
                    );
                  })}
                </div>

                {isFiltering && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setSelectedTag(null);
                    }}
                    className="shrink-0 text-xs font-semibold text-zinc-500 underline underline-offset-4 hover:text-zinc-900 dark:hover:text-white"
                  >
                    Clear ({results.length})
                  </button>
                )}
              </div>
            )}
          </div>
        </header>

        {/* UNIFORM FIXED-HEIGHT POSTER GALLERY */}
        <main className="mx-auto max-w-7xl px-2 pb-32 pt-7 sm:px-6 sm:pt-8">
          <section className="min-h-[400px]">
            {loading ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <CommunityCardSkeleton key={idx} />
                ))}
              </div>
            ) : results.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 rounded-[26px] border border-dashed border-zinc-300/80 bg-white/60 py-24 text-center dark:border-zinc-800 dark:bg-zinc-900/30">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-zinc-100 text-zinc-400 dark:bg-zinc-800">
                  {view === 'managing' ? <ShieldAlert size={22} /> : <Search size={22} />}
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                  {view === 'managing' && !isFiltering
                    ? 'No spaces managed yet'
                    : 'No matching spaces'}
                </h3>
                <p className="max-w-xs text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {view === 'managing' && !isFiltering
                    ? 'Create a space around your craft and invite collaborators in.'
                    : 'Try clearing your search or exploring another topic.'}
                </p>
                <div className="mt-2">
                  {view === 'managing' && !isFiltering ? (
                    <Link
                      to="/community/create"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#6B1D2F] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#571625] dark:bg-[#82243A] dark:hover:bg-[#962A43]"
                    >
                      <Plus size={14} /> Create Community
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        clearAllFilters();
                        setView('discover');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950"
                    >
                      Explore Discover <ArrowRight size={14} />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <AnimatePresence mode="popLayout">
                  {results.map((community, i) => {
                    const { isOwner, isMember } = checkMembership(community, CURRENT_USER_ID);
                    const key = community._id || community.id;
                    return (
                      <motion.div
                        key={key}
                        layout
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.24, delay: Math.min(i, 10) * 0.03 }}
                      >
                        <CommunityCard
                          community={community}
                          isOwner={isOwner}
                          isMember={isMember}
                        />
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </section>
        </main>

        {/* FLOATING BOTTOM BAR (Responsive Compact Fit + Deep Burgundy Accents) */}
        <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-2.5 sm:bottom-6 sm:px-4">
          <div className="pointer-events-auto flex max-w-full items-center gap-1.5 sm:gap-2.5">
            {/* Liquid-Glass Navigation Pill */}
            <nav
              aria-label="Community views"
              className="flex min-w-0 items-center gap-0.5 rounded-full border border-zinc-200/80 bg-white/85 p-1 shadow-[0_14px_38px_-10px_rgba(0,0,0,0.2)] backdrop-blur-2xl sm:gap-1 sm:p-1.5 dark:border-white/15 dark:bg-zinc-900/85 dark:shadow-[0_18px_44px_-10px_rgba(0,0,0,0.8)]"
            >
              {VIEWS.map((v) => {
                const active = view === v.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setView(v.id)}
                    className={`relative flex shrink-0 items-center gap-1 rounded-full px-2.5 py-2 text-[11px] font-semibold transition-colors sm:gap-1.5 sm:px-4 sm:py-2 sm:text-xs ${
                      active
                        ? 'text-white'
                        : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="floating-bottom-tab"
                        transition={{ type: 'spring', bounce: 0.18, duration: 0.4 }}
                        className="absolute inset-0 rounded-full bg-[#6B1D2F] shadow-sm dark:bg-[#82243A]"
                      />
                    )}
                    <v.icon size={13} className="relative z-10 shrink-0 sm:h-3.5 sm:w-3.5" />
                    <span className="relative z-10 whitespace-nowrap">{v.label}</span>
                    {!loading && (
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

            {/* Mobile Companion Create Button (Tightly Matched Height & Burgundy Fill) */}
            <Link
              to="/community/create"
              aria-label="Create community"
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
