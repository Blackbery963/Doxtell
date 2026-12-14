// // import React, { useState, useMemo, useRef } from 'react';
// // import { motion, AnimatePresence } from 'framer-motion';
// // import { Search, Sparkles, ChevronLeft, ChevronRight, Zap, X, User } from 'lucide-react';
// // import { Link } from 'react-router-dom';
// // import UserCard from '../../components/models/user.model';
// // import UserLightbox from '../../components/lightbox/user/user.lightbox';
// // import BrandLogo from '../../components/common/BrandLogo.jsx'
// // import Connection from '../../assets/Connection.jpg'
// // import Header from '../../components/common/Header.jsx';

// // // Mock comprehensive user data
// // const allUsers = [
// //   { id: 1, name: 'Alex Rivera', role: 'Digital Artist', location: 'New York, USA', interests: ['Illustration', 'UI Design', 'Character Design'], avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop', bio: 'Just a Digital Artist who is obsessed with clarity, craft, and human-first experiences.', followers: 2400, specialty: 'UI Design', isPopular: true },
// //   { id: 2, name: 'Jordan Hayes', role: 'Photographer', location: 'California, USA', interests: ['Landscape', 'Nature'], avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop', bio: 'Capturing stories through light and composition across the world.', followers: 3200, specialty: 'Landscape Photography', isPopular: true },
// //   { id: 3, name: 'Morgan Smith', role: 'Illustrator', location: 'Toronto, Canada', interests: ['Character Design', 'Animation'], avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=500&fit=crop', bio: 'Digital illustrator telling stories through art and motion.', followers: 2800, specialty: 'Character Design', isPopular: false },
// //   { id: 4, name: 'Sam Chen', role: 'Motion Designer', location: 'San Francisco, USA', interests: ['Animation', '3D', 'VFX'], avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop', bio: 'Motion design enthusiast with 5+ years experience building visual systems.', followers: 1800, specialty: 'Animation', isPopular: false },
// //   { id: 5, name: 'Casey Lin', role: 'UI/UX Designer', location: 'Seattle, USA', interests: ['UI Design', 'Web Design'], avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop', bio: 'Designing intuitive interfaces for complex problems in the modern web.', followers: 1900, specialty: 'UI Design', isPopular: true },
// //   { id: 6, name: 'Alex Jordan', role: 'Concept Artist', location: 'Los Angeles, USA', interests: ['3D', 'Game Design'], avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop', bio: 'Bringing imaginative worlds to life through digital art and 3D modeling.', followers: 3500, specialty: '3D Art', isPopular: true },
// // ];

// // const categoryCategories = [
// //   { id: 'ui', name: 'Master UI Designers', specialty: 'UI Design', icon: '💻' },
// //   { id: 'landscape', name: 'Best of Landscape Photography', specialty: 'Landscape Photography', icon: '🏔️' },
// //   { id: 'animation', name: 'Popular in Animation', specialty: 'Animation', icon: '🎬' },
// // ];

// // const containerVariants = {
// //   hidden: { opacity: 0 },
// //   visible: {
// //     opacity: 1,
// //     transition: { staggerChildren: 0.05, delayChildren: 0.1 }
// //   }
// // };

// // export default function DiscoverPeople() {
// //   const [searchQuery, setSearchQuery] = useState('');
// //   const [selectedUser, setSelectedUser] = useState(null);
// //   const [followingUsers, setFollowingUsers] = useState({});
// //   const scrollRefs = useRef({});

// //   const randomUsers = useMemo(() => {
// //     return [...allUsers].sort(() => Math.random() - 0.5).slice(0, 6);
// //   }, []);

// //   const getCategoryUsers = (specialty) => {
// //     return allUsers.filter(u => u.specialty === specialty).sort((a, b) => b.followers - a.followers);
// //   };

// //   const toggleFollow = (userId) => {
// //     setFollowingUsers(prev => ({ ...prev, [userId]: !prev[userId] }));
// //   };

// //   const scrollHorizontal = (direction, refKey) => {
// //     const ref = scrollRefs.current[refKey];
// //     if (ref) {
// //       ref.scrollBy({ left: direction === 'left' ? -400 : 400, behavior: 'smooth' });
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen px-2 bg-zinc-100 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300 overflow-x-hidden font-Quicksand">
      
// //       {/* =========================================================
// //           Sticky Header
// //       ========================================================= */}
// //       <Header/>

// //       {/* =========================================================
// //           Compact Hero Section
// //       ========================================================= */}
// //       <section className="relative max-w-7xl mx-auto mt-18 border border-zinc-200/50 dark:border-zinc-800/50 rounded-lg overflow-hidden flex items-center justify-center overflow-hidden">
        
// //         {/* Background Image & Overlays */}
// //         <div className="absolute inset-0 z-0">
// //           <img 
// //             src={Connection}
// //             alt="Artistic Background" 
// //             className="w-full h-full object-cover opacity-[0.35] dark:opacity-20 mix-blend-multiply dark:mix-blend-overlay"
// //           />
// //           <div className="absolute inset-0 bg-linear-to-b from-zinc-100/10 via-zinc-100/50 to-zinc-100 dark:from-zinc-950/20 dark:via-zinc-950/60 dark:to-zinc-950" />
// //         </div>

// //         {/* Compact Hero Content */}
// //         <div className="relative z-10 w-full max-w-2xl mx-auto px-4 sm:px-6 py-10 sm:py-14 flex flex-col items-center text-center">
          
// //           <motion.div 
// //             initial={{ opacity: 0, y: 10 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.4, ease: "easeOut" }}
// //             className="inline-flex items-center gap-1.5 mb-4 px-2.5 py-1 rounded-full bg-white/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 backdrop-blur-md shadow-sm"
// //           >
// //             <Sparkles className="w-3 h-3 text-zinc-600 dark:text-zinc-400" />
// //             <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
// //               Community
// //             </span>
// //           </motion.div>

// //           <motion.h1 
// //             initial={{ opacity: 0, y: 10 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
// //             className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mb-3"
// //           >
// //             Find your next <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-600 to-zinc-900 dark:from-zinc-400 dark:to-white italic pr-1">inspiration.</span>
// //           </motion.h1>

// //           <motion.p 
// //             initial={{ opacity: 0, y: 10 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
// //             className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mb-6 max-w-md mx-auto leading-relaxed"
// //           >
// //             Discover master designers, photographers, and artists shaping the digital craft.
// //           </motion.p>

// //           {/* Compact Search Bar */}
// //           <motion.div 
// //             initial={{ opacity: 0, y: 10 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
// //             className="w-full max-w-md mx-auto relative group"
// //           >
// //             <div className="absolute inset-0 bg-zinc-200/50 dark:bg-zinc-800/50 rounded-xl blur-lg group-focus-within:bg-zinc-300/50 dark:group-focus-within:bg-zinc-700/50 transition-all duration-300" />
// //             <div className="relative h-12 flex items-center bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-sm transition-all duration-300 focus-within:ring-1 focus-within:ring-zinc-400 dark:focus-within:ring-zinc-600">
// //               <Search className="ml-4 w-4 h-4 text-zinc-400 dark:text-zinc-500 shrink-0" />
// //               <input
// //                 type="text"
// //                 placeholder="Search by name, role, or specialty..."
// //                 value={searchQuery}
// //                 onChange={(e) => setSearchQuery(e.target.value)}
// //                 className="w-full h-full px-3 bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 outline-none"
// //               />
// //             </div>
// //           </motion.div>
          
// //         </div>
// //       </section>

// //       {/* =========================================================
// //           Main Content
// //       ========================================================= */}
// //       <main className="max-w-7xl mx-auto sm:px-4 pb-24 pt-10">
        
// //         {/* Recommended Grid */}
// //         <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="mb-20">
// //           <div className="flex items-center gap-2 mb-6 pl-1">
// //             <Zap className="h-5 w-5 text-zinc-900 dark:text-white" />
// //             <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">Recommended For You</h2>
// //           </div>

// //           <motion.div
// //             variants={containerVariants}
// //             initial="hidden"
// //             animate="visible"
// //             className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
// //           >
// //             {randomUsers.map(user => (
// //               <UserCard
// //                 key={user.id}
// //                 user={user}
// //                 isFollowing={followingUsers[user.id]}
// //                 onFollow={toggleFollow}
// //                 onClick={() => setSelectedUser(user)}
// //               />
// //             ))}
// //           </motion.div>
// //         </motion.div>

// //         {/* Categories */}
// //         <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-16">
// //           {categoryCategories.map((category) => {
// //             const categoryUsers = getCategoryUsers(category.specialty);
// //             return categoryUsers.length > 0 ? (
// //               <div key={category.id} className="relative">
// //                 <div className="flex items-center gap-3 mb-6 pl-1">
// //                   <span className="text-xl sm:text-2xl drop-shadow-sm">{category.icon}</span>
// //                   <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">{category.name}</h3>
// //                 </div>

// //                 <div className="relative group">
// //                   <div
// //                     ref={el => scrollRefs.current[category.id] = el}
// //                     className="flex gap-6 overflow-x-auto pb-4 scroll-smooth no-scrollbar px-1"
// //                   >
// //                     {categoryUsers.map(user => (
// //                       <div key={user.id} className="w-[300px] flex-shrink-0">
// //                         <UserCard
// //                           user={user}
// //                           isFollowing={followingUsers[user.id]}
// //                           onFollow={toggleFollow}
// //                           onClick={() => setSelectedUser(user)}
// //                         />
// //                       </div>
// //                     ))}
// //                   </div>

// //                   {/* Scroll controls */}
// //                   <div className="absolute top-1/2 -translate-y-1/2 -left-4 -right-4 flex justify-between pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:flex">
// //                     <button
// //                       onClick={() => scrollHorizontal('left', category.id)}
// //                       className="pointer-events-auto p-2.5 rounded-full bg-white/90 dark:bg-zinc-800/90 backdrop-blur-sm border border-zinc-200 dark:border-zinc-700 shadow-xl text-zinc-700 dark:text-zinc-300 hover:scale-110 transition-transform"
// //                     >
// //                       <ChevronLeft className="h-4 w-4" />
// //                     </button>
// //                     <button
// //                       onClick={() => scrollHorizontal('right', category.id)}
// //                       className="pointer-events-auto p-2.5 rounded-full bg-white/90 dark:bg-zinc-800/90 backdrop-blur-sm border border-zinc-200 dark:border-zinc-700 shadow-xl text-zinc-700 dark:text-zinc-300 hover:scale-110 transition-transform"
// //                     >
// //                       <ChevronRight className="h-4 w-4" />
// //                     </button>
// //                   </div>
// //                 </div>
// //               </div>
// //             ) : null;
// //           })}
// //         </motion.div>
// //       </main>

// //       {/* Lightbox Modal */}
// //       <AnimatePresence>
// //         {selectedUser && (() => {
// //           const currentIndex = allUsers.findIndex(u => u.id === selectedUser.id);
// //           const hasPrev = currentIndex > 0;
// //           const hasNext = currentIndex < allUsers.length - 1;

// //           const handlePrev = () => {
// //             if (hasPrev) setSelectedUser(allUsers[currentIndex - 1]);
// //           };

// //           const handleNext = () => {
// //             if (hasNext) setSelectedUser(allUsers[currentIndex + 1]);
// //           };

// //           return (
// //             <UserLightbox 
// //               user={selectedUser}
// //               onClose={() => setSelectedUser(null)}
// //               isFollowing={followingUsers[selectedUser.id]}
// //               onFollow={toggleFollow}
// //               onPrev={handlePrev}
// //               onNext={handleNext}
// //               hasPrev={hasPrev}
// //               hasNext={hasNext}
// //             />
// //           );
// //         })()}
// //       </AnimatePresence>

// //       <style jsx>{`
// //         .no-scrollbar::-webkit-scrollbar { display: none; }
// //         .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
// //       `}</style>
// //     </div>
// //   );
// // }






// import React, { useState, useMemo, useRef } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Search, X, Plus, Check, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
// import UserLightbox from '../../components/lightbox/user/user.lightbox';
// import Connection from '../../assets/Connection.jpg';
// import Header from '../../components/common/Header.jsx';

// /* ---------------------------------------------------------------
//    Data (swap for your API later)
// ---------------------------------------------------------------- */
// const allUsers = [
//   { id: 1, name: 'Alex Rivera', role: 'Digital Artist', location: 'New York, USA', interests: ['Illustration', 'UI Design', 'Character Design'], avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop', bio: 'Just a Digital Artist who is obsessed with clarity, craft, and human-first experiences.', followers: 2400, specialty: 'UI Design', isPopular: true },
//   { id: 2, name: 'Jordan Hayes', role: 'Photographer', location: 'California, USA', interests: ['Landscape', 'Nature'], avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop', bio: 'Capturing stories through light and composition across the world.', followers: 3200, specialty: 'Landscape Photography', isPopular: true },
//   { id: 3, name: 'Morgan Smith', role: 'Illustrator', location: 'Toronto, Canada', interests: ['Character Design', 'Animation'], avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=500&fit=crop', bio: 'Digital illustrator telling stories through art and motion.', followers: 2800, specialty: 'Character Design', isPopular: false },
//   { id: 4, name: 'Sam Chen', role: 'Motion Designer', location: 'San Francisco, USA', interests: ['Animation', '3D', 'VFX'], avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop', bio: 'Motion design enthusiast with 5+ years experience building visual systems.', followers: 1800, specialty: 'Animation', isPopular: false },
//   { id: 5, name: 'Casey Lin', role: 'UI/UX Designer', location: 'Seattle, USA', interests: ['UI Design', 'Web Design'], avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop', bio: 'Designing intuitive interfaces for complex problems in the modern web.', followers: 1900, specialty: 'UI Design', isPopular: true },
//   { id: 6, name: 'Alex Jordan', role: 'Concept Artist', location: 'Los Angeles, USA', interests: ['3D', 'Game Design'], avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop', bio: 'Bringing imaginative worlds to life through digital art and 3D modeling.', followers: 3500, specialty: '3D Art', isPopular: true },
// ];

// const focusRing =
//   'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:focus-visible:ring-zinc-600';
// const noScrollbar = '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden';
// const pickRandom = () => [...allUsers].sort(() => Math.random() - 0.5).slice(0, 6);

// /* ---------------------------------------------------------------
//    Pieces
// ---------------------------------------------------------------- */
// function FollowButton({ following, onToggle }) {
//   return (
//     <button
//       type="button"
//       aria-pressed={!!following}
//       onClick={(e) => {
//         e.stopPropagation();
//         onToggle();
//       }}
//       className={`inline-flex h-7 items-center gap-1 rounded-full px-3 text-[11px] font-semibold transition-colors ${focusRing} ${
//         following
//           ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
//           : 'border border-zinc-300 text-zinc-700 hover:bg-zinc-200/60 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800'
//       }`}
//     >
//       {following ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
//       {following ? 'Following' : 'Follow'}
//     </button>
//   );
// }

// function MakerCard({ user, following, onFollow, onOpen }) {
//   return (
//     <article className="min-w-0">
//       <button type="button" onClick={() => onOpen(user)} className={`block w-full rounded-xl text-left ${focusRing}`}>
//         <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-zinc-200 dark:bg-zinc-800">
//           <img src={user.avatar} alt={user.name} loading="lazy" className="h-full w-full object-cover" />
//         </div>
//         <h3 className="mt-2 truncate text-[13px] font-semibold leading-tight">{user.name}</h3>
//         <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">{user.role}</p>
//       </button>
//       <div className="mt-2">
//         <FollowButton following={following} onToggle={() => onFollow(user.id)} />
//       </div>
//     </article>
//   );
// }

// function IconButton({ label, onClick, children }) {
//   return (
//     <button
//       type="button"
//       aria-label={label}
//       onClick={onClick}
//       className={`grid h-7 w-7 place-items-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-200/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white ${focusRing}`}
//     >
//       {children}
//     </button>
//   );
// }

// function SectionHead({ title, children }) {
//   return (
//     <div className="mb-3 flex items-center justify-between">
//       <h2 className="text-sm font-bold tracking-tight">{title}</h2>
//       {children && <div className="flex items-center gap-1">{children}</div>}
//     </div>
//   );
// }

// /* ---------------------------------------------------------------
//    Page
// ---------------------------------------------------------------- */
// export default function DiscoverPeople() {
//   const [query, setQuery] = useState('');
//   const [craft, setCraft] = useState('All');
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [followingUsers, setFollowingUsers] = useState({});
//   const [recommended] = useState(pickRandom);
//   const [spot, setSpot] = useState(0);
//   const scrollRefs = useRef({});

//   const types = useMemo(() => Array.from(new Set(allUsers.map((u) => u.specialty))), []);
//   const featuredPool = useMemo(() => {
//     const popular = allUsers.filter((u) => u.isPopular);
//     return popular.length ? popular : allUsers;
//   }, []);
//   const featured = featuredPool[spot % featuredPool.length];

//   const results = useMemo(() => {
//     const q = query.trim().toLowerCase();
//     return allUsers.filter((u) => {
//       if (craft !== 'All' && u.specialty !== craft) return false;
//       if (!q) return true;
//       return [u.name, u.role, u.location, u.specialty, ...u.interests].join(' ').toLowerCase().includes(q);
//     });
//   }, [query, craft]);

//   const isFiltering = query.trim() !== '' || craft !== 'All';
//   const toggleFollow = (id) => setFollowingUsers((p) => ({ ...p, [id]: !p[id] }));
//   const clearAll = () => {
//     setQuery('');
//     setCraft('All');
//   };
//   const stepSpot = (dir) => setSpot((s) => (s + dir + featuredPool.length) % featuredPool.length);
//   const scrollShelf = (dir, id) => {
//     const el = scrollRefs.current[id];
//     if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
//   };
//   const seeAll = (type) => {
//     setCraft(type);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const navList = isFiltering ? results : allUsers;
//   const navIndex = selectedUser ? navList.findIndex((u) => u.id === selectedUser.id) : -1;
//   const hasPrev = navIndex > 0;
//   const hasNext = navIndex > -1 && navIndex < navList.length - 1;

//   const grid = 'grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6';

//   return (
//     <div className="min-h-screen overflow-x-hidden bg-zinc-100 px-2 font-Quicksand text-zinc-900 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
//       <Header />

//       {/* ========================= Hero (40vh) ========================= */}
//       <section className="relative mx-auto mt-18 flex h-[30vh] min-h-[300px] max-w-6xl flex-col justify-end overflow-hidden rounded-2xl">
//         <img src={Connection} alt="" className="absolute inset-0 h-full w-full object-cover" />
//         <div className="absolute inset-0 bg-linear-to-t from-zinc-950/80 via-zinc-950/45 to-zinc-950/20" aria-hidden="true" />

//         <div className="relative px-4 pb-4 sm:px-8 sm:pb-6">
//           <h1 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">Discover people</h1>
//           <p className="mt-1 text-sm text-white/80">Artists and creators worth following.</p>

//           <div className="mt-4 flex h-10 max-w-md items-center rounded-xl bg-white dark:bg-zinc-900">
//             <label htmlFor="discover-search" className="sr-only">
//               Search people
//             </label>
//             <Search className="ml-3 h-4 w-4 shrink-0 text-zinc-400" />
//             <input
//               id="discover-search"
//               type="text"
//               placeholder="Search name, craft or place"
//               value={query}
//               onChange={(e) => setQuery(e.target.value)}
//               className="h-full w-full bg-transparent px-2.5 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 dark:text-zinc-100"
//             />
//             {query && (
//               <button
//                 type="button"
//                 aria-label="Clear search"
//                 onClick={() => setQuery('')}
//                 className={`mr-1.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 ${focusRing}`}
//               >
//                 <X className="h-4 w-4" />
//               </button>
//             )}
//           </div>

//           <div role="group" aria-label="Filter by type" className={`-mr-4 mt-3 flex gap-1.5 overflow-x-auto pr-4 sm:mr-0 sm:pr-0 ${noScrollbar}`}>
//             {['All', ...types].map((c) => {
//               const active = craft === c;
//               return (
//                 <button
//                   key={c}
//                   type="button"
//                   aria-pressed={active}
//                   onClick={() => setCraft(c)}
//                   className={`h-7 shrink-0 whitespace-nowrap rounded-full px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
//                     active ? 'bg-white text-zinc-900' : 'border border-white/40 text-white hover:bg-white/15'
//                   }`}
//                 >
//                   {c}
//                 </button>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       <main className="mx-auto max-w-6xl px-2 pb-16 pt-8 sm:px-4">
//         {isFiltering ? (
//           /* ---------- Results ---------- */
//           <section aria-live="polite">
//             <SectionHead title={`${results.length} ${results.length === 1 ? 'person' : 'people'}${craft !== 'All' ? ` in ${craft}` : ''}`}>
//               <button
//                 type="button"
//                 onClick={clearAll}
//                 className={`rounded px-1 text-xs font-semibold text-zinc-500 underline underline-offset-4 hover:text-zinc-900 dark:hover:text-white ${focusRing}`}
//               >
//                 Clear
//               </button>
//             </SectionHead>
//             {results.length ? (
//               <div className={grid}>
//                 {results.map((u) => (
//                   <MakerCard key={u.id} user={u} following={followingUsers[u.id]} onFollow={toggleFollow} onOpen={setSelectedUser} />
//                 ))}
//               </div>
//             ) : (
//               <div className="py-16 text-center">
//                 <p className="text-sm font-semibold">No one matches that</p>
//                 <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">Try a shorter search or a different type.</p>
//                 <button
//                   type="button"
//                   onClick={clearAll}
//                   className={`mt-4 h-8 rounded-full bg-zinc-900 px-4 text-xs font-semibold text-white dark:bg-white dark:text-zinc-900 ${focusRing}`}
//                 >
//                   Show everyone
//                 </button>
//               </div>
//             )}
//           </section>
//         ) : (
//           <>
//             {/* ---------- Highlight ---------- */}
//             <section>
//               <SectionHead title="Creator spotlight">
//                 <IconButton label="Previous creator" onClick={() => stepSpot(-1)}>
//                   <ChevronLeft className="h-4 w-4" />
//                 </IconButton>
//                 <IconButton label="Next creator" onClick={() => stepSpot(1)}>
//                   <ChevronRight className="h-4 w-4" />
//                 </IconButton>
//               </SectionHead>

//               <AnimatePresence mode="wait" initial={false}>
//                 <motion.div
//                   key={featured.id}
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   exit={{ opacity: 0 }}
//                   transition={{ duration: 0.18 }}
//                   className="flex gap-3 rounded-2xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900 sm:gap-5 sm:p-4"
//                 >
//                   <button
//                     type="button"
//                     onClick={() => setSelectedUser(featured)}
//                     className={`aspect-[4/5] w-28 shrink-0 overflow-hidden rounded-xl bg-zinc-200 dark:bg-zinc-800 sm:w-44 ${focusRing}`}
//                     aria-label={`Open ${featured.name}'s profile`}
//                   >
//                     <img src={featured.avatar} alt="" className="h-full w-full object-cover" />
//                   </button>

//                   <div className="flex min-w-0 flex-1 flex-col py-0.5">
//                     <h3 className="truncate text-base font-bold leading-tight sm:text-xl">{featured.name}</h3>
//                     <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{featured.role}</p>
//                     <p className="mt-1 flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
//                       <MapPin className="h-3 w-3 shrink-0" />
//                       <span className="truncate">{featured.location}</span>
//                     </p>
//                     <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-zinc-700 dark:text-zinc-300">{featured.bio}</p>
//                     <div className="mt-2 hidden flex-wrap gap-1.5 sm:flex">
//                       {featured.interests.slice(0, 3).map((i) => (
//                         <span key={i} className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
//                           {i}
//                         </span>
//                       ))}
//                     </div>
//                     <div className="mt-auto flex items-center gap-3 pt-3">
//                       <FollowButton following={followingUsers[featured.id]} onToggle={() => toggleFollow(featured.id)} />
//                       <button
//                         type="button"
//                         onClick={() => setSelectedUser(featured)}
//                         className={`rounded text-xs font-semibold text-zinc-600 underline underline-offset-4 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white ${focusRing}`}
//                       >
//                         View profile
//                       </button>
//                     </div>
//                   </div>
//                 </motion.div>
//               </AnimatePresence>
//             </section>

//             {/* ---------- Recommended ---------- */}
//             <section className="mt-9">
//               <SectionHead title="Recommended for you" />
//               <div className={grid}>
//                 {recommended.map((u) => (
//                   <MakerCard key={u.id} user={u} following={followingUsers[u.id]} onFollow={toggleFollow} onOpen={setSelectedUser} />
//                 ))}
//               </div>
//             </section>

//             {/* ---------- Types of creators ---------- */}
//             {types.map((type) => {
//               const list = allUsers.filter((u) => u.specialty === type).sort((a, b) => b.followers - a.followers);
//               return (
//                 <section key={type} className="mt-9">
//                   <SectionHead title={type}>
//                     <button
//                       type="button"
//                       onClick={() => seeAll(type)}
//                       className={`rounded px-1 text-xs font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-white ${focusRing}`}
//                     >
//                       See all
//                     </button>
//                     <span className="hidden items-center sm:flex">
//                       <IconButton label={`Scroll ${type} left`} onClick={() => scrollShelf(-1, type)}>
//                         <ChevronLeft className="h-4 w-4" />
//                       </IconButton>
//                       <IconButton label={`Scroll ${type} right`} onClick={() => scrollShelf(1, type)}>
//                         <ChevronRight className="h-4 w-4" />
//                       </IconButton>
//                     </span>
//                   </SectionHead>
//                   <div
//                     ref={(el) => (scrollRefs.current[type] = el)}
//                     className={`-mx-2 flex snap-x gap-3 overflow-x-auto px-2 sm:mx-0 sm:px-0 ${noScrollbar}`}
//                   >
//                     {list.map((u) => (
//                       <div key={u.id} className="w-[132px] shrink-0 snap-start sm:w-[160px]">
//                         <MakerCard user={u} following={followingUsers[u.id]} onFollow={toggleFollow} onOpen={setSelectedUser} />
//                       </div>
//                     ))}
//                   </div>
//                 </section>
//               );
//             })}
//           </>
//         )}
//       </main>

//       <AnimatePresence>
//         {selectedUser && (
//           <UserLightbox
//             user={selectedUser}
//             onClose={() => setSelectedUser(null)}
//             isFollowing={followingUsers[selectedUser.id]}
//             onFollow={toggleFollow}
//             onPrev={() => hasPrev && setSelectedUser(navList[navIndex - 1])}
//             onNext={() => hasNext && setSelectedUser(navList[navIndex + 1])}
//             hasPrev={hasPrev}
//             hasNext={hasNext}
//           />
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }



import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import UserLightbox from '../../components/lightbox/user/user.lightbox';
import Connection from '../../assets/Connection.jpg';
import Header from '../../components/common/Header.jsx';
import MakerCard, { FollowButton } from '../../components/models/user.model.jsx';

/* ---------------------------------------------------------------
   Data (swap for your API later)
---------------------------------------------------------------- */
const allUsers = [
  { id: 1, name: 'Alex Rivera', role: 'Digital Artist', location: 'New York, USA', interests: ['Illustration', 'UI Design', 'Character Design'], avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop', bio: 'Just a Digital Artist who is obsessed with clarity, craft, and human-first experiences.', followers: 2400, specialty: 'UI Design', isPopular: true },
  { id: 2, name: 'Jordan Hayes', role: 'Photographer', location: 'California, USA', interests: ['Landscape', 'Nature'], avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop', bio: 'Capturing stories through light and composition across the world.', followers: 3200, specialty: 'Landscape Photography', isPopular: true },
  { id: 3, name: 'Morgan Smith', role: 'Illustrator', location: 'Toronto, Canada', interests: ['Character Design', 'Animation'], avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=500&fit=crop', bio: 'Digital illustrator telling stories through art and motion.', followers: 2800, specialty: 'Character Design', isPopular: false },
  { id: 4, name: 'Sam Chen', role: 'Motion Designer', location: 'San Francisco, USA', interests: ['Animation', '3D', 'VFX'], avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop', bio: 'Motion design enthusiast with 5+ years experience building visual systems.', followers: 1800, specialty: 'Animation', isPopular: false },
  { id: 5, name: 'Casey Lin', role: 'UI/UX Designer', location: 'Seattle, USA', interests: ['UI Design', 'Web Design'], avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop', bio: 'Designing intuitive interfaces for complex problems in the modern web.', followers: 1900, specialty: 'UI Design', isPopular: true },
  { id: 6, name: 'Alex Jordan', role: 'Concept Artist', location: 'Los Angeles, USA', interests: ['3D', 'Game Design'], avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop', bio: 'Bringing imaginative worlds to life through digital art and 3D modeling.', followers: 3500, specialty: '3D Art', isPopular: true },
];

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:focus-visible:ring-zinc-600';
const noScrollbar = '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden';
const pickRandom = () => [...allUsers].sort(() => Math.random() - 0.5).slice(0, 6);

/* ---------------------------------------------------------------
   Pieces
---------------------------------------------------------------- */
function IconButton({ label, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`grid h-7 w-7 place-items-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-200/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white ${focusRing}`}
    >
      {children}
    </button>
  );
}

function SectionHead({ title, children }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-sm font-bold tracking-tight">{title}</h2>
      {children && <div className="flex items-center gap-1">{children}</div>}
    </div>
  );
}

/* ---------------------------------------------------------------
   Page
---------------------------------------------------------------- */
export default function DiscoverPeople() {
  const [query, setQuery] = useState('');
  const [craft, setCraft] = useState('All');
  const [selectedUser, setSelectedUser] = useState(null);
  const [followingUsers, setFollowingUsers] = useState({});
  const [recommended] = useState(pickRandom);
  const [spot, setSpot] = useState(0);
  const scrollRefs = useRef({});

  const types = useMemo(() => Array.from(new Set(allUsers.map((u) => u.specialty))), []);
  const featuredPool = useMemo(() => {
    const popular = allUsers.filter((u) => u.isPopular);
    return popular.length ? popular : allUsers;
  }, []);
  const featured = featuredPool[spot % featuredPool.length];

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allUsers.filter((u) => {
      if (craft !== 'All' && u.specialty !== craft) return false;
      if (!q) return true;
      return [u.name, u.role, u.location, u.specialty, ...u.interests].join(' ').toLowerCase().includes(q);
    });
  }, [query, craft]);

  const isFiltering = query.trim() !== '' || craft !== 'All';
  const toggleFollow = (id) => setFollowingUsers((p) => ({ ...p, [id]: !p[id] }));
  const clearAll = () => {
    setQuery('');
    setCraft('All');
  };
  const stepSpot = (dir) => setSpot((s) => (s + dir + featuredPool.length) % featuredPool.length);
  const scrollShelf = (dir, id) => {
    const el = scrollRefs.current[id];
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };
  const seeAll = (type) => {
    setCraft(type);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navList = isFiltering ? results : allUsers;
  const navIndex = selectedUser ? navList.findIndex((u) => u.id === selectedUser.id) : -1;
  const hasPrev = navIndex > 0;
  const hasNext = navIndex > -1 && navIndex < navList.length - 1;

  // Slightly larger cards across breakpoints
  const grid = 'grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5';

  return (
    <div className="min-h-screen overflow-x-hidden bg-zinc-100 px-2 font-Quicksand text-zinc-900 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
      <Header />

      {/* ========================= Hero ========================= */}
      <section className="relative mx-auto mt-18 flex h-[34vh] min-h-[290px] max-w-6xl flex-col justify-end overflow-hidden rounded-2xl">
        <img src={Connection} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-zinc-950/85 via-zinc-950/45 to-zinc-950/20" aria-hidden="true" />

        <div className="relative px-4 pb-4 sm:px-8 sm:pb-6">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">Discover people</h1>
          <p className="mt-1 text-sm text-white/80">Artists and creators worth following.</p>

          {/* Glassy Search Bar */}
          <div className="mt-4 flex h-10 max-w-md items-center rounded-xl border border-white/25 bg-white/15 backdrop-blur-md transition-colors focus-within:border-white/45 focus-within:bg-white/20">
            <label htmlFor="discover-search" className="sr-only">
              Search people
            </label>
            <Search className="ml-3 h-4 w-4 shrink-0 text-white/75" />
            <input
              id="discover-search"
              type="text"
              placeholder="Search name, craft or place"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-full w-full bg-transparent px-2.5 text-sm text-white outline-none placeholder:text-white/65"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery('')}
                className="mr-1.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-white/70 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div role="group" aria-label="Filter by type" className={`-mr-4 mt-3 flex gap-1.5 overflow-x-auto pr-4 sm:mr-0 sm:pr-0 ${noScrollbar}`}>
            {['All', ...types].map((c) => {
              const active = craft === c;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCraft(c)}
                  className={`h-7 shrink-0 whitespace-nowrap rounded-full px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                    active ? 'bg-white text-zinc-900' : 'border border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-0 pb-16 pt-8 sm:px-4">
        {isFiltering ? (
          /* ---------- Results ---------- */
          <section aria-live="polite">
            <SectionHead title={`${results.length} ${results.length === 1 ? 'person' : 'people'}${craft !== 'All' ? ` in ${craft}` : ''}`}>
              <button
                type="button"
                onClick={clearAll}
                className={`rounded px-1 text-xs font-semibold text-zinc-500 underline underline-offset-4 hover:text-zinc-900 dark:hover:text-white ${focusRing}`}
              >
                Clear
              </button>
            </SectionHead>
            {results.length ? (
              <div className={grid}>
                {results.map((u) => (
                  <MakerCard key={u.id} user={u} following={followingUsers[u.id]} onFollow={toggleFollow} onOpen={setSelectedUser} />
                ))}
              </div>
            ) : (
              <div className="py-16 text-center">
                <p className="text-sm font-semibold">No one matches that</p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">Try a shorter search or a different type.</p>
                <button
                  type="button"
                  onClick={clearAll}
                  className={`mt-4 h-8 rounded-full bg-zinc-900 px-4 text-xs font-semibold text-white dark:bg-white dark:text-zinc-900 ${focusRing}`}
                >
                  Show everyone
                </button>
              </div>
            )}
          </section>
        ) : (
          <>
            {/* ---------- Highlight ---------- */}
            <section>
              <SectionHead title="Creator spotlight">
                <IconButton label="Previous creator" onClick={() => stepSpot(-1)}>
                  <ChevronLeft className="h-4 w-4" />
                </IconButton>
                <IconButton label="Next creator" onClick={() => stepSpot(1)}>
                  <ChevronRight className="h-4 w-4" />
                </IconButton>
              </SectionHead>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={featured.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="flex gap-3 rounded-2xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900 sm:gap-5 sm:p-4"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedUser(featured)}
                    className={`aspect-[4/5] w-28 shrink-0 overflow-hidden rounded-xl bg-zinc-200 dark:bg-zinc-800 sm:w-44 ${focusRing}`}
                    aria-label={`Open ${featured.name}'s profile`}
                  >
                    <img src={featured.avatar} alt="" className="h-full w-full object-cover" />
                  </button>

                  <div className="flex min-w-0 flex-1 flex-col py-0.5">
                    <h3 className="truncate text-base font-bold leading-tight sm:text-xl">{featured.name}</h3>
                    <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{featured.role}</p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span className="truncate">{featured.location}</span>
                    </p>
                    <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-zinc-700 dark:text-zinc-300">{featured.bio}</p>
                    <div className="mt-2 hidden flex-wrap gap-1.5 sm:flex">
                      {featured.interests.slice(0, 3).map((i) => (
                        <span key={i} className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                          {i}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto flex items-center gap-3 pt-3">
                      <FollowButton following={followingUsers[featured.id]} onToggle={() => toggleFollow(featured.id)} />
                      <button
                        type="button"
                        onClick={() => setSelectedUser(featured)}
                        className={`rounded text-xs font-semibold text-zinc-600 underline underline-offset-4 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white ${focusRing}`}
                      >
                        View profile
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </section>

            {/* ---------- Recommended ---------- */}
            <section className="mt-9">
              <SectionHead title="Recommended for you" />
              <div className={grid}>
                {recommended.map((u) => (
                  <MakerCard key={u.id} user={u} following={followingUsers[u.id]} onFollow={toggleFollow} onOpen={setSelectedUser} />
                ))}
              </div>
            </section>

            {/* ---------- Types of creators ---------- */}
            {types.map((type) => {
              const list = allUsers.filter((u) => u.specialty === type).sort((a, b) => b.followers - a.followers);
              return (
                <section key={type} className="mt-9">
                  <SectionHead title={type}>
                    <button
                      type="button"
                      onClick={() => seeAll(type)}
                      className={`rounded px-1 text-xs font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-white ${focusRing}`}
                    >
                      See all
                    </button>
                    <span className="hidden items-center sm:flex">
                      <IconButton label={`Scroll ${type} left`} onClick={() => scrollShelf(-1, type)}>
                        <ChevronLeft className="h-4 w-4" />
                      </IconButton>
                      <IconButton label={`Scroll ${type} right`} onClick={() => scrollShelf(1, type)}>
                        <ChevronRight className="h-4 w-4" />
                      </IconButton>
                    </span>
                  </SectionHead>
                  <div
                    ref={(el) => (scrollRefs.current[type] = el)}
                    className={`-mx-2 flex snap-x gap-3.5 overflow-x-auto px-2 sm:mx-0 sm:px-0 ${noScrollbar}`}
                  >
                    {list.map((u) => (
                      <div key={u.id} className="w-[168px] shrink-0 snap-start sm:w-[200px]">
                        <MakerCard user={u} following={followingUsers[u.id]} onFollow={toggleFollow} onOpen={setSelectedUser} />
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </>
        )}
      </main>

      <AnimatePresence>
        {selectedUser && (
          <UserLightbox
            user={selectedUser}
            onClose={() => setSelectedUser(null)}
            isFollowing={followingUsers[selectedUser.id]}
            onFollow={toggleFollow}
            onPrev={() => hasPrev && setSelectedUser(navList[navIndex - 1])}
            onNext={() => hasNext && setSelectedUser(navList[navIndex + 1])}
            hasPrev={hasPrev}
            hasNext={hasNext}
          />
        )}
      </AnimatePresence>
    </div>
  );
}