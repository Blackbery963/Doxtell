// import React, { useState, useEffect, useRef, useMemo } from 'react';
// import { AnimatePresence, motion } from 'framer-motion';
// import {
//   MessageCircle, Users, Info, Lock, Globe, Shield, MapPin, Paperclip, Send,
//   Image as ImageIcon, FileText, Palette, Map, Heart, Reply, Check, X, Search,
//   ChevronDown, HeartHandshake, Loader2, Hash
// } from 'lucide-react';
// import { useParams, useNavigate } from 'react-router-dom';
// import Logo from '../../components/common/Logo';
// import { getCommunitiesById } from '../../service/community.service';

// // Keep chat feed mock until your messages API is connected
// const INITIAL_FEED = [
//   {
//     id: 1, type: 'art', author: 'Sarah Chen', avatar: 'SC', time: '2:30 PM',
//     content: 'Just finished this piece in Kyoto. The neon lights reflecting on the wet pavement were incredible.',
//     attachment: { title: 'Kyoto Streets at Night', url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&auto=format&fit=crop&q=80' },
//     likes: 42, liked: false, replies: 5,
//   },
//   {
//     id: 2, type: 'text', author: 'Mike Ross', avatar: 'MR', time: '3:15 PM',
//     content: 'Does anyone have recommendations for good travel watercolor palettes? Mine keeps leaking in my backpack.',
//     likes: 12, liked: false, replies: 8,
//   },
// ];

// const tabs = [
//   { id: 'chat', label: 'Chat', icon: MessageCircle },
//   { id: 'members', label: 'Members', icon: Users },
//   { id: 'about', label: 'About', icon: Info },
// ];

// // Helper to get 2-letter initials from a name
// const getInitials = (name = '') =>
//   name
//     .trim()
//     .split(/\s+/)
//     .slice(0, 2)
//     .map((w) => w[0]?.toUpperCase())
//     .join('') || 'CM';

// // --- Shared Components ---
// const Avatar = ({ src, text, size = 'h-10 w-10', online }) => (
//   <div className="relative shrink-0">
//     <div className={`${size} flex items-center justify-center overflow-hidden rounded-full bg-zinc-100 border border-zinc-200/60 shadow-sm text-xs font-bold text-zinc-700 dark:bg-zinc-900 dark:border-zinc-800/60 dark:text-zinc-300`}>
//       {src ? (
//         <img src={src} alt={text || 'Avatar'} className="h-full w-full object-cover" />
//       ) : (
//         text
//       )}
//     </div>
//     {online !== undefined && (
//       <span
//         className={`absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-[2.5px] border-white dark:border-[#09090b] ${
//           online ? 'bg-emerald-500' : 'bg-zinc-400'
//         }`}
//       />
//     )}
//   </div>
// );

// export default function CommunityDashboard({ onCommunitiesClick }) {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [community, setCommunity] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   const [activeTab, setActiveTab] = useState('chat');
//   const [feed, setFeed] = useState(INITIAL_FEED);
//   const [requests, setRequests] = useState([]);
//   const [message, setMessage] = useState('');
//   const [showAttach, setShowAttach] = useState(false);
//   const [showInfoMenu, setShowInfoMenu] = useState(false);

//   const bottomRef = useRef(null);
//   const infoMenuRef = useRef(null);

//   // Fetch ONLY this community by ID
//   useEffect(() => {
//     const fetchCommunityByID = async () => {
//       try {
//         setLoading(true);
//         setError('');
//         const res = await getCommunitiesById(id);
//         const data = res?.community || res?.data || res;
//         setCommunity(data);
//         setRequests(data?.joinRequests || []);
//       } catch (err) {
//         console.error('Failed to fetch community:', err);
//         setError(err?.message || 'Could not load community.');
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (id) fetchCommunityByID();
//   }, [id]);

//   // Normalize backend fields so the UI works whether fields are populated or minimal
//   const normalized = useMemo(() => {
//     if (!community) return null;

//     const name = community.name || 'Untitled Community';
//     const privacy = community.privacyType || community.privacy || 'public';
//     const isPrivate = privacy.toLowerCase() === 'private';
//     const logoUrl = typeof community.logo === 'object' ? community.logo?.url : community.logo;
//     const coverUrl = typeof community.coverImage === 'object' ? community.coverImage?.url : community.coverImage;
//     const initials = getInitials(name);

//     // Build member list from populated members, ensuring creator is included as admin
//     const rawMembers = Array.isArray(community.members) ? community.members : [];
//     const formattedMembers = rawMembers.map((m, idx) => {
//       if (typeof m === 'string') {
//         return { id: m, name: `Member ${idx + 1}`, role: 'member', status: 'offline', avatar: 'MB', location: '' };
//       }
//       const memberName = m.name || m.username || 'Member';
//       return {
//         id: m._id || m.id || idx,
//         name: memberName,
//         role: m.role || (m._id === community.creator?._id ? 'admin' : 'member'),
//         status: m.status || 'online',
//         avatar: getInitials(memberName),
//         avatarUrl: m.avatar?.url || m.avatar || '',
//         location: m.location || '',
//       };
//     });

//     // If members array wasn't populated yet, show the creator as Admin
//     if (formattedMembers.length === 0 && community.creator) {
//       const creatorName =
//         typeof community.creator === 'object'
//           ? community.creator.name || community.creator.username || 'Creator'
//           : 'Community Admin';
//       formattedMembers.push({
//         id: community.creator._id || community.creator,
//         name: creatorName,
//         role: 'admin',
//         status: 'online',
//         avatar: getInitials(creatorName),
//         avatarUrl: community.creator?.avatar?.url || '',
//         location: '',
//       });
//     }

//     return {
//       ...community,
//       name,
//       privacy: isPrivate ? 'Private' : 'Public',
//       isPrivate,
//       logoUrl,
//       coverUrl,
//       initials,
//       rules: Array.isArray(community.rules) ? community.rules : [],
//       tags: Array.isArray(community.tags) ? community.tags : [],
//       membersList: formattedMembers,
//     };
//   }, [community]);

//   useEffect(() => {
//     if (activeTab === 'chat') {
//       bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
//     }
//   }, [feed, activeTab]);

//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (infoMenuRef.current && !infoMenuRef.current.contains(e.target)) {
//         setShowInfoMenu(false);
//       }
//     };
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);

//   const sendMessage = () => {
//     const text = message.trim();
//     if (!text) return;
//     setFeed((f) => [
//       ...f,
//       {
//         id: Date.now(), type: 'text', author: 'You', avatar: 'YO',
//         time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
//         content: text, likes: 0, liked: false, replies: 0,
//       },
//     ]);
//     setMessage('');
//   };

//   const toggleLike = (msgId) =>
//     setFeed((f) =>
//       f.map((m) => (m.id === msgId ? { ...m, liked: !m.liked, likes: m.likes + (m.liked ? -1 : 1) } : m))
//     );

//   // 1. Loading state
//   if (loading) {
//     return (
//       <div className="flex h-dvh items-center justify-center bg-zinc-50 dark:bg-[#09090b]">
//         <Loader2 className="h-7 w-7 animate-spin text-zinc-400" />
//       </div>
//     );
//   }

//   // 2. Error / Not found state
//   if (error || !normalized) {
//     return (
//       <div className="flex h-dvh flex-col items-center justify-center gap-3 bg-zinc-50 px-4 text-center dark:bg-[#09090b]">
//         <p className="text-base font-bold text-zinc-900 dark:text-zinc-100">
//           {error || 'Community not found'}
//         </p>
//         <button
//           onClick={() => navigate('/communities')}
//           className="rounded-full bg-zinc-900 px-5 py-2 text-xs font-bold text-white dark:bg-white dark:text-zinc-900"
//         >
//           Back to Communities
//         </button>
//       </div>
//     );
//   }

//   // 3. Public-only gate (blocks direct viewing if privacyType is private)
//   if (normalized.isPrivate) {
//     return (
//       <div className="flex h-dvh flex-col items-center justify-center gap-4 bg-zinc-50 px-4 text-center font-Quicksand dark:bg-[#09090b]">
//         <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
//           <Lock size={24} className="text-zinc-700 dark:text-zinc-300" />
//         </div>
//         <div className="max-w-sm">
//           <h2 className="text-xl font-bold text-zinc-900 dark:text-white">{normalized.name}</h2>
//           <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400">
//             This is a private community. Only approved members can view its chat and posts.
//           </p>
//         </div>
//         <button
//           onClick={() => navigate('/communities')}
//           className="rounded-full bg-zinc-900 px-5 py-2.5 text-xs font-bold text-white dark:bg-white dark:text-zinc-900"
//         >
//           Explore Public Communities
//         </button>
//       </div>
//     );
//   }

//   const online = normalized.membersList.filter((m) => m.status === 'online');

//   return (
//     <div className="relative flex h-dvh flex-col bg-zinc-50 font-Quicksand text-zinc-950 dark:bg-[#09090b] dark:text-zinc-100 overflow-hidden">
//       {/* --- GLASSY HEADER --- */}
//       <header className="absolute top-0 left-0 right-0 z-30 flex-none border-b border-zinc-200/50 bg-white/70 backdrop-blur-2xl dark:border-zinc-800/50 dark:bg-[#09090b]/70 transition-all">
//         <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
//           {/* Left: Logo + Community Info Dropdown */}
//           <div className="flex items-center gap-2.5">
//             <Logo />

//             <div className="relative" ref={infoMenuRef}>
//               <button
//                 type="button"
//                 onClick={() => setShowInfoMenu((s) => !s)}
//                 aria-expanded={showInfoMenu}
//                 aria-label="Community info"
//                 className={`flex items-center gap-2 rounded-full border p-1 pr-2.5 transition-all active:scale-95 ${
//                   showInfoMenu
//                     ? 'border-zinc-300 bg-zinc-100/90 shadow-sm dark:border-zinc-700 dark:bg-zinc-800/90'
//                     : 'border-zinc-200/70 bg-white/80 shadow-sm hover:bg-zinc-100/80 dark:border-zinc-800/70 dark:bg-zinc-900/80 dark:hover:bg-zinc-800/80'
//                 }`}
//               >
//                 <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-zinc-950 text-xs font-bold text-zinc-100 dark:bg-zinc-100 dark:text-zinc-950">
//                   {normalized.logoUrl ? (
//                     <img src={normalized.logoUrl} alt={normalized.name} className="h-full w-full object-cover" />
//                   ) : (
//                     normalized.initials
//                   )}
//                 </span>
//                 <span className="hidden max-w-[140px] truncate text-xs font-bold sm:inline">
//                   {normalized.name}
//                 </span>
//                 <ChevronDown
//                   size={15}
//                   className={`text-zinc-500 transition-transform duration-200 ${
//                     showInfoMenu ? 'rotate-180 text-zinc-950 dark:text-zinc-100' : ''
//                   }`}
//                 />
//               </button>

//               {/* Community Info Dropdown */}
//               <AnimatePresence>
//                 {showInfoMenu && (
//                   <motion.div
//                     initial={{ opacity: 0, y: 8, scale: 0.96 }}
//                     animate={{ opacity: 1, y: 0, scale: 1 }}
//                     exit={{ opacity: 0, y: 8, scale: 0.96 }}
//                     transition={{ duration: 0.18 }}
//                     className="absolute left-0 top-12 z-50 w-72 rounded-3xl border border-zinc-200/80 bg-white/95 p-4 shadow-2xl backdrop-blur-2xl dark:border-zinc-800/80 dark:bg-zinc-900/95"
//                   >
//                     <div className="flex items-center gap-3">
//                       <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-zinc-950 text-sm font-bold text-zinc-100 shadow-sm dark:bg-zinc-100 dark:text-zinc-950">
//                         {normalized.logoUrl ? (
//                           <img src={normalized.logoUrl} alt={normalized.name} className="h-full w-full object-cover" />
//                         ) : (
//                           normalized.initials
//                         )}
//                       </div>
//                       <div className="min-w-0 flex-1">
//                         <p className="truncate text-[15px] font-bold tracking-tight">{normalized.name}</p>
//                         <div className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-bold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
//                           {normalized.isPrivate ? <Lock size={10} /> : <Globe size={10} />}
//                           {normalized.privacy}
//                         </div>
//                       </div>
//                     </div>

//                     <div className="my-3.5 h-px bg-zinc-200/70 dark:bg-zinc-800/70" />

//                     <div className="flex items-center justify-between text-xs font-semibold">
//                       <div className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400">
//                         <Users size={14} className="text-zinc-400" />
//                         {normalized.membersList.length} {normalized.membersList.length === 1 ? 'member' : 'members'}
//                       </div>

//                       <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
//                         <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
//                         {online.length} online
//                       </div>
//                     </div>

//                     <div className="mt-3 flex items-center justify-between rounded-2xl bg-zinc-100/70 px-3 py-2 dark:bg-zinc-800/50">
//                       <div className="flex -space-x-2">
//                         {online.slice(0, 4).map((m) => (
//                           <div
//                             key={m.id}
//                             title={m.name}
//                             className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-zinc-200 text-[10px] font-bold text-zinc-700 dark:border-zinc-900 dark:bg-zinc-700 dark:text-zinc-200"
//                           >
//                             {m.avatarUrl ? (
//                               <img src={m.avatarUrl} alt={m.name} className="h-full w-full object-cover" />
//                             ) : (
//                               m.avatar
//                             )}
//                           </div>
//                         ))}
//                       </div>
//                       <button
//                         type="button"
//                         onClick={() => {
//                           setActiveTab('about');
//                           setShowInfoMenu(false);
//                         }}
//                         className="text-[12px] font-bold text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
//                       >
//                         View details →
//                       </button>
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </div>
//           </div>

//           {/* Center: Desktop tabs */}
//           <nav className="hidden rounded-2xl bg-zinc-100/80 border border-zinc-200/50 p-1 dark:bg-zinc-900/50 dark:border-zinc-800/50 sm:flex" aria-label="Sections">
//             {tabs.map(({ id: tabId, label, icon: Icon }) => (
//               <TabButton
//                 key={tabId}
//                 active={activeTab === tabId}
//                 onClick={() => setActiveTab(tabId)}
//                 icon={Icon}
//                 label={label}
//                 badge={tabId === 'members' ? requests.length : 0}
//               />
//             ))}
//           </nav>

//           {/* Right: Communities Hub Icon */}
//           <button
//             type="button"
//             onClick={() => (onCommunitiesClick ? onCommunitiesClick() : navigate('/communities'))}
//             aria-label="Communities"
//             title="Explore Communities"
//             className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-200/70 bg-white/80 text-zinc-700 shadow-sm transition-all hover:bg-zinc-100 hover:text-zinc-950 active:scale-95 dark:border-zinc-800/70 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
//           >
//             <HeartHandshake size={18} />
//           </button>
//         </div>

//         {/* Mobile tabs */}
//         <nav className="flex gap-2 px-4 py-1 sm:hidden border-t border-zinc-200/50 dark:border-zinc-800/50 bg-white/30 dark:bg-black/20" aria-label="Sections">
//           {tabs.map(({ id: tabId, label, icon: Icon }) => (
//             <TabButton
//               key={tabId}
//               full
//               active={activeTab === tabId}
//               onClick={() => setActiveTab(tabId)}
//               icon={Icon}
//               label={label}
//               badge={tabId === 'members' ? requests.length : 0}
//             />
//           ))}
//         </nav>
//       </header>

//       {/* --- CONTENT AREA --- */}
//       <main className="flex-1 overflow-y-auto hide-scrollbar pt-[112px] sm:pt-16">
//         <div className="mx-auto w-full max-w-7xl px-2 sm:px-6">
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={activeTab}
//               initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
//               animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
//               exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
//               transition={{ duration: 0.25, ease: 'easeOut' }}
//             >
//               {activeTab === 'chat' && <ChatView feed={feed} onLike={toggleLike} bottomRef={bottomRef} />}
//               {activeTab === 'members' && (
//                 <MembersView
//                   members={normalized.membersList}
//                   requests={requests}
//                   onResolve={(reqId) => setRequests((r) => r.filter((x) => x.id !== reqId))}
//                 />
//               )}
//               {activeTab === 'about' && <AboutView data={normalized} />}
//             </motion.div>
//           </AnimatePresence>
//         </div>
//       </main>

//       {/* --- FLOATING CHAT INPUT --- */}
//       <AnimatePresence>
//         {activeTab === 'chat' && (
//           <motion.div
//             initial={{ y: 100, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             exit={{ y: 100, opacity: 0 }}
//             transition={{ type: 'spring', stiffness: 300, damping: 30 }}
//             className="absolute bottom-2 left-0 right-0 z-40 px-2 sm:px-6 pointer-events-none flex justify-center"
//           >
//             <div className="w-full max-w-3xl pointer-events-auto">
//               <div className="relative flex items-center gap-1.5 rounded-[2rem] border border-zinc-200/80 bg-white/80 backdrop-blur-xl p-1 shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all focus-within:ring-2 ring-zinc-200/50 dark:border-zinc-800/80 dark:bg-zinc-900/80 dark:shadow-[0_8px_30px_rgb(0,0,0,0.4)] dark:ring-zinc-800/50">
//                 <AnimatePresence>
//                   {showAttach && (
//                     <motion.div
//                       initial={{ opacity: 0, y: 10, scale: 0.95 }}
//                       animate={{ opacity: 1, y: 0, scale: 1 }}
//                       exit={{ opacity: 0, y: 10, scale: 0.95 }}
//                       transition={{ duration: 0.2 }}
//                       className="absolute bottom-[4.5rem] left-0 z-50 w-64 rounded-3xl border border-zinc-200/80 bg-white/80 backdrop-blur-2xl p-2 shadow-2xl dark:border-zinc-800/80 dark:bg-zinc-900/80"
//                     >
//                       {[
//                         { icon: ImageIcon, label: 'Image or video' },
//                         { icon: FileText, label: 'Document or PDF' },
//                         { icon: Palette, label: 'Share artwork' },
//                         { icon: Map, label: 'Share travel log' },
//                       ].map(({ icon: Icon, label }) => (
//                         <button
//                           key={label}
//                           onClick={() => setShowAttach(false)}
//                           className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold transition-colors hover:bg-zinc-100/80 dark:hover:bg-zinc-800/80"
//                         >
//                           <Icon size={16} className="text-zinc-500" /> {label}
//                         </button>
//                       ))}
//                     </motion.div>
//                   )}
//                 </AnimatePresence>

//                 <button
//                   onClick={() => setShowAttach((s) => !s)}
//                   aria-label="Attach"
//                   className={`rounded-full p-3 transition-colors ${
//                     showAttach ? 'bg-zinc-950 text-zinc-100 dark:bg-zinc-100 dark:text-zinc-950' : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'
//                   }`}
//                 >
//                   <Paperclip size={18} />
//                 </button>

//                 <input
//                   value={message}
//                   onChange={(e) => setMessage(e.target.value)}
//                   onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
//                   placeholder={`Message ${normalized.name}...`}
//                   aria-label="Message"
//                   className="min-w-0 flex-1 bg-transparent px-2 text-[15px] outline-none placeholder:text-zinc-400 font-medium"
//                 />

//                 <button
//                   onClick={sendMessage}
//                   disabled={!message.trim()}
//                   aria-label="Send"
//                   className="rounded-full bg-zinc-950 p-2 text-zinc-100 transition-all hover:bg-zinc-800 active:scale-95 disabled:bg-zinc-200 disabled:text-zinc-400 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-300 dark:disabled:bg-zinc-800 dark:disabled:text-zinc-600"
//                 >
//                   <Send size={18} />
//                 </button>
//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

// // --- Sub-Views & Components ---

// const TabButton = ({ active, onClick, icon: Icon, label, badge, full }) => (
//   <button
//     onClick={onClick}
//     aria-current={active ? 'page' : undefined}
//     className={`relative flex items-center justify-center gap-2 px-4 py-2 text-[14px] font-bold transition-colors duration-300 ease-out ${full ? 'flex-1' : ''} ${
//       active
//         ? 'text-zinc-950 dark:text-zinc-100'
//         : 'text-zinc-500 hover:bg-zinc-100/50 hover:text-zinc-950 dark:hover:bg-zinc-800/50 dark:hover:text-zinc-100 rounded-xl'
//     }`}
//   >
//     <Icon size={16} /> {label}
//     {badge > 0 && (
//       <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white shadow-sm">
//         {badge}
//       </span>
//     )}
//     {active && (
//       <span className="absolute bottom-0 left-2 right-2 h-[3px] rounded-t-full bg-zinc-950 dark:bg-zinc-100" />
//     )}
//   </button>
// );

// const ChatView = ({ feed, onLike, bottomRef }) => (
//   <div className="mx-auto max-w-3xl py-6 pb-32">
//     <div className="flex justify-center mb-8">
//       <span className="px-3 py-1 rounded-full bg-zinc-200/50 dark:bg-zinc-800/50 text-xs font-bold text-zinc-500 backdrop-blur-sm">Today</span>
//     </div>
//     <ul className="space-y-3">
//       {feed.map((msg) => (
//         <li key={msg.id} className="flex gap-4 rounded-[1.5rem] p-3 transition-colors hover:bg-zinc-200/40 dark:hover:bg-zinc-900/40 group">
//           <Avatar text={msg.avatar} />
//           <div className="min-w-0 flex-1 pt-1">
//             <div className="flex items-baseline gap-2 mb-1">
//               <span className="text-[15px] font-bold tracking-tight">{msg.author}</span>
//               <span className="text-xs font-medium text-zinc-400">{msg.time}</span>
//             </div>
//             <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">{msg.content}</p>

//             {msg.type === 'art' && msg.attachment && (
//               <figure className="mt-3 max-w-sm overflow-hidden rounded-[1.2rem] border border-zinc-200/80 bg-white shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900 cursor-zoom-in hover:opacity-95 transition-opacity">
//                 <img src={msg.attachment.url} alt={msg.attachment.title} className="max-h-80 w-full object-cover" />
//                 <figcaption className="flex items-center gap-2 px-3 py-2.5 text-[13px] font-semibold text-zinc-600 dark:text-zinc-400">
//                   <Palette size={14} /> {msg.attachment.title}
//                 </figcaption>
//               </figure>
//             )}

//             {msg.type === 'log' && msg.attachment && (
//               <button className="mt-3 flex w-full max-w-sm items-center gap-4 rounded-[1.2rem] border border-zinc-200/80 bg-white p-3 text-left shadow-sm transition-all hover:border-zinc-400 hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-900 dark:hover:border-zinc-600">
//                 <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
//                   <MapPin size={18} />
//                 </span>
//                 <span className="min-w-0">
//                   <span className="block truncate text-[15px] font-bold">{msg.attachment.title}</span>
//                   <span className="flex items-center gap-1.5 truncate text-[13px] font-medium text-zinc-500 mt-0.5">
//                     <MapPin size={12} /> {msg.attachment.location}
//                   </span>
//                 </span>
//               </button>
//             )}

//             <div className="mt-3 flex items-center gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
//               <button
//                 onClick={() => onLike(msg.id)}
//                 aria-pressed={msg.liked}
//                 className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-bold transition-colors ${
//                   msg.liked ? 'bg-red-50 text-red-500 dark:bg-red-500/10' : 'bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 shadow-sm'
//                 }`}
//               >
//                 <Heart size={14} className={msg.liked ? 'fill-current' : ''} /> {msg.likes}
//               </button>
//               {msg.replies > 0 && (
//                 <button className="flex items-center gap-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 px-3 py-1.5 text-[13px] font-bold text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 shadow-sm">
//                   <Reply size={14} /> {msg.replies}
//                 </button>
//               )}
//             </div>
//           </div>
//         </li>
//       ))}
//     </ul>
//     <div ref={bottomRef} />
//   </div>
// );

// const MembersView = ({ members, requests, onResolve }) => {
//   const [view, setView] = useState('members');
//   const [query, setQuery] = useState('');
//   const list = members.filter((m) => m.name.toLowerCase().includes(query.toLowerCase()));

//   return (
//     <div className="py-6">
//       <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//         <div className="flex w-fit rounded-full bg-zinc-200/50 p-1 dark:bg-zinc-900/50 border border-zinc-200/50 dark:border-zinc-800/50 shadow-inner">
//           {[
//             { id: 'members', label: `Members · ${members.length}` },
//             { id: 'requests', label: 'Requests', badge: requests.length },
//           ].map((t) => (
//             <button
//               key={t.id}
//               onClick={() => setView(t.id)}
//               className={`flex items-center gap-2 rounded-full px-5 py-2 text-[13px] font-bold transition-all duration-300 ${
//                 view === t.id ? 'bg-white shadow-sm text-zinc-950 dark:bg-zinc-800 dark:text-white' : 'text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-100'
//               }`}
//             >
//               {t.label}
//               {t.badge > 0 && <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white shadow-sm">{t.badge}</span>}
//             </button>
//           ))}
//         </div>

//         {view === 'members' && (
//           <div className="relative sm:w-72">
//             <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
//             <input
//               value={query}
//               onChange={(e) => setQuery(e.target.value)}
//               placeholder="Find a member..."
//               aria-label="Find a member"
//               className="w-full rounded-full border border-zinc-200/80 bg-white/50 py-2.5 pl-10 pr-4 text-[14px] font-medium outline-none placeholder:text-zinc-400 shadow-sm focus:border-zinc-400 dark:border-zinc-800/80 dark:bg-zinc-900/50 dark:focus:border-zinc-600 backdrop-blur-sm transition-all"
//             />
//           </div>
//         )}
//       </div>

//       {view === 'members' && (
//         <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
//           {list.map((m) => (
//             <li key={m.id} className="flex items-center gap-4 rounded-3xl border border-zinc-200/80 bg-white p-4 shadow-sm transition-all hover:shadow-md hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-zinc-900 dark:hover:border-zinc-700">
//               <Avatar src={m.avatarUrl} text={m.avatar} size="h-12 w-12" online={m.status === 'online'} />
//               <div className="min-w-0 flex-1">
//                 <p className="flex items-center gap-1.5 truncate text-[15px] font-bold">
//                   {m.name}
//                   {m.role === 'admin' && <Shield size={14} className="shrink-0 text-zinc-400" aria-label="Admin" />}
//                 </p>
//                 {m.location && (
//                   <p className="flex items-center gap-1.5 truncate text-[13px] font-medium text-zinc-500 mt-0.5">
//                     <MapPin size={13} /> {m.location}
//                   </p>
//                 )}
//               </div>
//               <button aria-label={`Message ${m.name}`} className="rounded-full bg-zinc-100 p-2.5 text-zinc-600 transition-colors hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700">
//                 <MessageCircle size={18} />
//               </button>
//             </li>
//           ))}
//           {list.length === 0 && <p className="col-span-full py-16 text-center text-[15px] font-medium text-zinc-500">No members match “{query}”.</p>}
//         </ul>
//       )}

//       {view === 'requests' && (
//         <ul className="max-w-3xl space-y-3">
//           {requests.map((r) => (
//             <li key={r.id} className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-3xl border border-zinc-200/80 bg-white p-4 shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900">
//               <div className="flex items-center gap-4 flex-1 min-w-0">
//                 <Avatar text={r.avatar} size="h-12 w-12" />
//                 <div className="min-w-0 flex-1">
//                   <p className="text-[15px] font-bold">
//                     {r.name} <span className="ml-2 text-xs font-medium text-zinc-400">{r.time}</span>
//                   </p>
//                   <p className="truncate text-[14px] text-zinc-600 dark:text-zinc-400 mt-0.5">“{r.message}”</p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-2">
//                 <button onClick={() => onResolve(r.id)} aria-label={`Deny ${r.name}`} className="flex-1 sm:flex-none flex justify-center items-center gap-2 rounded-xl border border-zinc-200/80 px-4 py-2.5 text-[14px] font-bold text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-colors">
//                   <X size={16} /> <span className="sm:hidden">Deny</span>
//                 </button>
//                 <button onClick={() => onResolve(r.id)} aria-label={`Approve ${r.name}`} className="flex-1 sm:flex-none flex justify-center items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-[14px] font-bold text-zinc-100 hover:bg-zinc-800 shadow-md dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-300 transition-colors">
//                   <Check size={16} /> <span className="sm:hidden">Approve</span>
//                 </button>
//               </div>
//             </li>
//           ))}
//           {requests.length === 0 && (
//             <div className="rounded-[2rem] border-2 border-dashed border-zinc-200/80 py-16 text-center dark:border-zinc-800/80">
//               <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-900 mb-3 text-zinc-400">
//                 <Check size={24} />
//               </div>
//               <p className="text-[15px] font-bold">All caught up</p>
//               <p className="text-[14px] text-zinc-500 mt-1">No pending join requests.</p>
//             </div>
//           )}
//         </ul>
//       )}
//     </div>
//   );
// };

// const AboutView = ({ data }) => (
//   <div className="space-y-6 py-6 pb-12">
//     <div className="relative h-48 overflow-hidden rounded-[2rem] shadow-sm sm:h-64 border border-zinc-200/50 dark:border-zinc-800/50 bg-zinc-900">
//       {data.coverUrl && <img src={data.coverUrl} alt={data.name} className="h-full w-full object-cover" />}
//       <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/40 to-transparent" />
//       <div className="absolute bottom-6 left-6 right-6 text-zinc-100">
//         <h2 className="font-Quicksand text-3xl font-bold tracking-tight sm:text-4xl drop-shadow-md">{data.name}</h2>
//         <p className="mt-2 flex flex-wrap items-center gap-4 text-[14px] font-semibold opacity-90 drop-shadow-sm">
//           <span className="flex items-center gap-1.5"><Globe size={15} /> {data.privacy}</span>
//           <span className="flex items-center gap-1.5"><Users size={15} /> {data.membersList.length} {data.membersList.length === 1 ? 'member' : 'members'}</span>
//           {data.creator?.name && (
//             <span className="text-zinc-300">Created by {data.creator.name}</span>
//           )}
//         </p>
//       </div>
//     </div>

//     <div className="grid gap-6 md:grid-cols-5">
//       <section className="rounded-[2rem] border border-zinc-200/80 bg-white p-8 shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900 md:col-span-3">
//         <h3 className="mb-4 text-[13px] uppercase tracking-widest font-bold text-zinc-400">About the Community</h3>
//         <p className="text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300 font-medium">
//           {data.description || 'No description provided yet.'}
//         </p>

//         {data.tags.length > 0 && (
//           <div className="mt-6 flex flex-wrap gap-2">
//             {data.tags.map((tag, idx) => (
//               <span
//                 key={idx}
//                 className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-3 py-1 text-xs font-bold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
//               >
//                 <Hash size={12} /> {tag}
//               </span>
//             ))}
//           </div>
//         )}
//       </section>

//       <section className="rounded-[2rem] border border-zinc-200/80 bg-white p-8 shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900 md:col-span-2">
//         <h3 className="mb-5 flex items-center gap-2 text-[13px] uppercase tracking-widest font-bold text-zinc-400">
//           <Shield size={16} /> Guidelines
//         </h3>
//         {data.rules.length > 0 ? (
//           <ol className="space-y-4">
//             {data.rules.map((r, i) => (
//               <li key={i} className="flex gap-4 text-[14px] font-medium text-zinc-700 dark:text-zinc-300">
//                 <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-[13px] font-bold text-zinc-500 dark:bg-zinc-800 shadow-sm">
//                   {i + 1}
//                 </span>
//                 <span className="pt-1 leading-relaxed">{typeof r === 'string' ? r : r.title || r.rule}</span>
//               </li>
//             ))}
//           </ol>
//         ) : (
//           <p className="text-sm text-zinc-500">No community rules set yet.</p>
//         )}
//       </section>
//     </div>
//   </div>
// );



import React, { useState, useEffect, useRef, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  MessageCircle, Users, Info, Lock, Globe, Shield, MapPin, Paperclip, Send,
  Image as ImageIcon, FileText, Palette, Map, Heart, Reply, Check, X, Search,
  ChevronDown, HeartHandshake, Loader2, Hash,
  ChevronRight
} from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import Logo from '../../components/common/Logo';
import { getCommunitiesById } from '../../service/community.service';

const INITIAL_FEED = [
  {
    id: 1, type: 'art', author: 'Sarah Chen', avatar: 'SC', time: '2:30 PM',
    content: 'Just finished this piece in Kyoto. The neon lights reflecting on the wet pavement were incredible.',
    attachment: { title: 'Kyoto Streets at Night', url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&auto=format&fit=crop&q=80' },
    likes: 42, liked: false, replies: 5,
  },
  {
    id: 2, type: 'text', author: 'Mike Ross', avatar: 'MR', time: '3:15 PM',
    content: 'Does anyone have recommendations for good travel watercolor palettes? Mine keeps leaking in my backpack.',
    likes: 12, liked: false, replies: 8,
  },
];

const tabs = [
  { id: 'chat', label: 'Chat', icon: MessageCircle },
  { id: 'members', label: 'Members', icon: Users },
  { id: 'about', label: 'About', icon: Info },
];

const getInitials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('') || 'CM';

const Avatar = ({ src, text, size = 'h-10 w-10', online }) => (
  <div className="relative shrink-0">
    <div className={`${size} flex items-center justify-center overflow-hidden rounded-full bg-zinc-100 border border-zinc-200/60 shadow-sm text-xs font-bold text-zinc-700 dark:bg-zinc-900 dark:border-zinc-800/60 dark:text-zinc-300`}>
      {src ? (
        <img src={src} alt={text || 'Avatar'} className="h-full w-full object-cover" />
      ) : (
        text
      )}
    </div>
    {online !== undefined && (
      <span
        className={`absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-[2.5px] border-white dark:border-[#09090b] ${
          online ? 'bg-emerald-500' : 'bg-zinc-400'
        }`}
      />
    )}
  </div>
);

export default function CommunityDashboard({ onCommunitiesClick }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [community, setCommunity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [activeTab, setActiveTab] = useState('chat');
  const [feed, setFeed] = useState(INITIAL_FEED);
  const [requests, setRequests] = useState([]);
  const [message, setMessage] = useState('');
  const [showAttach, setShowAttach] = useState(false);
  const [showInfoMenu, setShowInfoMenu] = useState(false);

  const bottomRef = useRef(null);
  const infoMenuRef = useRef(null);

  useEffect(() => {
    const fetchCommunityByID = async () => {
      try {
        setLoading(true);
        setError('');
        const res = await getCommunitiesById(id);
        const data = res?.community || res?.data || res;
        setCommunity(data);

        const rawRequests = Array.isArray(data?.joinRequests) ? data.joinRequests : [];
        setRequests(
          rawRequests.map((r, idx) => {
            const u = r.user && typeof r.user === 'object' ? r.user : {};
            const reqName = u.name || u.username || r.name || 'User';
            return {
              id: r._id || r.id || idx,
              name: reqName,
              avatar: getInitials(reqName),
              avatarUrl: u.avatar?.url || u.avatar || '',
              message: r.message || 'Would like to join the community.',
              time: r.createdAt
                ? new Date(r.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })
                : 'Recently',
            };
          })
        );
      } catch (err) {
        console.error('Failed to fetch community:', err);
        setError(err?.message || 'Could not load community.');
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchCommunityByID();
  }, [id]);

  const normalized = useMemo(() => {
    if (!community) return null;

    const name = community.name || 'Untitled Community';
    const rawPrivacy = (community.privacyType || 'public').toLowerCase();
    const isRestrictedAccess = rawPrivacy === 'private' || rawPrivacy === 'restricted';
    const privacyLabel = rawPrivacy.charAt(0).toUpperCase() + rawPrivacy.slice(1);

    const logoUrl = typeof community.logo === 'object' ? community.logo?.url : community.logo;
    const coverUrl = typeof community.coverImage === 'object' ? community.coverImage?.url : community.coverImage;
    const initials = getInitials(name);
    const creatorId =
      typeof community.creator === 'object' ? community.creator?._id : community.creator;

    // Unwrap members: supports [{ user: { name, avatar }, role }] or direct user objects/IDs
    const rawMembers = Array.isArray(community.members) ? community.members : [];
    const formattedMembers = rawMembers.map((entry, idx) => {
      const userObj = entry?.user && typeof entry.user === 'object' ? entry.user : entry;
      if (typeof userObj === 'string') {
        return {
          id: userObj,
          name: `Member ${idx + 1}`,
          role: entry?.role || (userObj === creatorId ? 'admin' : 'member'),
          status: 'offline',
          avatar: 'MB',
          avatarUrl: '',
          location: '',
        };
      }
      const memberId = userObj?._id || userObj?.id || idx;
      const memberName = userObj?.name || userObj?.username || 'Member';
      return {
        id: memberId,
        name: memberName,
        role: entry?.role || (memberId === creatorId ? 'admin' : 'member'),
        status: userObj?.status || 'online',
        avatar: getInitials(memberName),
        avatarUrl: userObj?.avatar?.url || userObj?.avatar || '',
        location: userObj?.location || '',
      };
    });

    // Fallback for older documents before pre-save hook existed
    if (formattedMembers.length === 0 && community.creator) {
      const creatorName =
        typeof community.creator === 'object'
          ? community.creator.name || community.creator.username || 'Creator'
          : 'Community Admin';
      formattedMembers.push({
        id: creatorId,
        name: creatorName,
        role: 'admin',
        status: 'online',
        avatar: getInitials(creatorName),
        avatarUrl: community.creator?.avatar?.url || '',
        location: '',
      });
    }

    return {
      ...community,
      name,
      privacy: privacyLabel,
      isRestrictedAccess,
      logoUrl,
      coverUrl,
      initials,
      rules: Array.isArray(community.rules) ? community.rules.filter(Boolean) : [],
      tags: Array.isArray(community.tags) ? community.tags.filter(Boolean) : [],
      membersList: formattedMembers,
      memberCount: community.membersCount ?? formattedMembers.length,
    };
  }, [community]);

  useEffect(() => {
    if (activeTab === 'chat') {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [feed, activeTab]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (infoMenuRef.current && !infoMenuRef.current.contains(e.target)) {
        setShowInfoMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const sendMessage = () => {
    const text = message.trim();
    if (!text) return;
    setFeed((f) => [
      ...f,
      {
        id: Date.now(), type: 'text', author: 'You', avatar: 'YO',
        time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
        content: text, likes: 0, liked: false, replies: 0,
      },
    ]);
    setMessage('');
  };

  const toggleLike = (msgId) =>
    setFeed((f) =>
      f.map((m) => (m.id === msgId ? { ...m, liked: !m.liked, likes: m.likes + (m.liked ? -1 : 1) } : m))
    );

  if (loading) {
    return (
      <div className="flex h-dvh items-center justify-center bg-zinc-50 dark:bg-[#09090b]">
        <Loader2 className="h-7 w-7 animate-spin text-zinc-400" />
      </div>
    );
  }

  if (error || !normalized) {
    return (
      <div className="flex h-dvh flex-col items-center justify-center gap-3 bg-zinc-50 px-4 text-center dark:bg-[#09090b]">
        <p className="text-base font-bold text-zinc-900 dark:text-zinc-100">
          {error || 'Community not found'}
        </p>
        <button
          onClick={() => navigate('/communities')}
          className="rounded-full bg-zinc-900 px-5 py-2 text-xs font-bold text-white dark:bg-white dark:text-zinc-900"
        >
          Back to Communities
        </button>
      </div>
    );
  }

  if (normalized.isRestrictedAccess) {
    return (
      <div className="flex h-dvh flex-col items-center justify-center gap-4 bg-zinc-50 px-4 text-center font-Quicksand dark:bg-[#09090b]">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <Lock size={24} className="text-zinc-700 dark:text-zinc-300" />
        </div>
        <div className="max-w-sm">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white">{normalized.name}</h2>
          <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400">
            This is a {normalized.privacy.toLowerCase()} community. Only approved members can view its chat and posts.
          </p>
        </div>
        <button
          onClick={() => navigate('/communities')}
          className="rounded-full bg-zinc-900 px-5 py-2.5 text-xs font-bold text-white dark:bg-white dark:text-zinc-900"
        >
          Explore Public Communities
        </button>
      </div>
    );
  }

  const online = normalized.membersList.filter((m) => m.status === 'online');

  return (
    <div className="relative flex h-dvh flex-col bg-zinc-50 font-Quicksand text-zinc-950 dark:bg-[#09090b] dark:text-zinc-100 overflow-hidden">
      {/* --- GLASSY HEADER --- */}
      <header className="absolute top-0 left-0 right-0 z-30 flex-none border-b border-zinc-200/50 bg-white/70 backdrop-blur-2xl dark:border-zinc-800/50 dark:bg-[#09090b]/70 transition-all">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          {/* Left: Logo + Community Info Dropdown */}
          <div className="flex items-center gap-2.5">
            <Link to={'/'}>
              <Logo />
            </Link>

            <div className="relative" ref={infoMenuRef}>
              <button
                type="button"
                onClick={() => setShowInfoMenu((s) => !s)}
                aria-expanded={showInfoMenu}
                aria-label="Community info"
                className={`flex items-center gap-2 rounded-full border p-1 pr-2.5 transition-all active:scale-95 ${
                  showInfoMenu
                    ? 'border-zinc-300 bg-zinc-100/90 shadow-sm dark:border-zinc-700 dark:bg-zinc-800/90'
                    : 'border-zinc-200/70 bg-white/80 shadow-sm hover:bg-zinc-100/80 dark:border-zinc-800/70 dark:bg-zinc-900/80 dark:hover:bg-zinc-800/80'
                }`}
              >
                <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-zinc-950 text-xs font-bold text-zinc-100 dark:bg-zinc-100 dark:text-zinc-950">
                  {normalized.logoUrl ? (
                    <img src={normalized.logoUrl} alt={normalized.name} className="h-full w-full object-cover" />
                  ) : (
                    normalized.initials
                  )}
                </span>
                <span className="hidden max-w-[140px] truncate text-xs font-bold sm:inline">
                  {normalized.name}
                </span>
                <ChevronDown
                  size={15}
                  className={`text-zinc-500 transition-transform duration-200 ${
                    showInfoMenu ? 'rotate-180 text-zinc-950 dark:text-zinc-100' : ''
                  }`}
                />
              </button>

              {/* Community Info Dropdown */}
              <AnimatePresence>
                {showInfoMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-0 top-12 z-50 w-72 rounded-3xl border border-zinc-200/80 bg-white/95 p-4 shadow-2xl backdrop-blur-2xl dark:border-zinc-800/80 dark:bg-zinc-900/95"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-zinc-950 text-sm font-bold text-zinc-100 shadow-sm dark:bg-zinc-100 dark:text-zinc-950">
                        {normalized.logoUrl ? (
                          <img src={normalized.logoUrl} alt={normalized.name} className="h-full w-full object-cover" />
                        ) : (
                          normalized.initials
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[15px] font-bold tracking-tight">{normalized.name}</p>
                        <div className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-bold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                          {normalized.isRestrictedAccess ? <Lock size={10} /> : <Globe size={10} />}
                          {normalized.privacy}
                        </div>
                      </div>
                    </div>

                    <div className="my-3.5 h-px bg-zinc-200/70 dark:bg-zinc-800/70" />

                    <div className="flex items-center justify-between text-xs font-semibold">
                      <div className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400">
                        <Users size={14} className="text-zinc-400" />
                        {normalized.memberCount} {normalized.memberCount === 1 ? 'member' : 'members'}
                      </div>

                      <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                        <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                        {online.length} online
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between rounded-2xl bg-zinc-100/70 px-3 py-2 dark:bg-zinc-800/50">
                      <div className="flex -space-x-2">
                        {online.slice(0, 4).map((m) => (
                          <div
                            key={m.id}
                            title={m.name}
                            className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-zinc-200 text-[10px] font-bold text-zinc-700 dark:border-zinc-900 dark:bg-zinc-700 dark:text-zinc-200"
                          >
                            {m.avatarUrl ? (
                              <img src={m.avatarUrl} alt={m.name} className="h-full w-full object-cover" />
                            ) : (
                              m.avatar
                            )}
                          </div>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('about');
                          setShowInfoMenu(false);
                        }}
                        className="text-[12px] font-bold flex items-center gap-1 text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                      >
                        View details
                        <ChevronRight/>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Center: Desktop tabs */}
          <nav className="hidden rounded-2xl bg-zinc-100/80 border border-zinc-200/50 p-1 dark:bg-zinc-900/50 dark:border-zinc-800/50 sm:flex" aria-label="Sections">
            {tabs.map(({ id: tabId, label, icon: Icon }) => (
              <TabButton
                key={tabId}
                active={activeTab === tabId}
                onClick={() => setActiveTab(tabId)}
                icon={Icon}
                label={label}
                badge={tabId === 'members' ? requests.length : 0}
              />
            ))}
          </nav>
          <Link to={'/community'} className=' text-zinc-950 dark:text-zinc-100'>
          <HeartHandshake/>
          </Link>
          </div>

        {/* Mobile tabs */}
        <nav className="flex gap-2 px-4 py-1 sm:hidden border-t border-zinc-200/50 dark:border-zinc-800/50 bg-white/30 dark:bg-black/20" aria-label="Sections">
          {tabs.map(({ id: tabId, label, icon: Icon }) => (
            <TabButton
              key={tabId}
              full
              active={activeTab === tabId}
              onClick={() => setActiveTab(tabId)}
              icon={Icon}
              label={label}
              badge={tabId === 'members' ? requests.length : 0}
            />
          ))}
        </nav>
      </header>

      {/* --- CONTENT AREA --- */}
      <main className="flex-1 overflow-y-auto hide-scrollbar pt-[112px] sm:pt-16">
        <div className="mx-auto w-full max-w-7xl px-2 sm:px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              {activeTab === 'chat' && <ChatView feed={feed} onLike={toggleLike} bottomRef={bottomRef} />}
              {activeTab === 'members' && (
                <MembersView
                  members={normalized.membersList}
                  requests={requests}
                  onResolve={(reqId) => setRequests((r) => r.filter((x) => x.id !== reqId))}
                />
              )}
              {activeTab === 'about' && <AboutView data={normalized} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* --- FLOATING CHAT INPUT --- */}
      <AnimatePresence>
        {activeTab === 'chat' && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="absolute bottom-2 left-0 right-0 z-40 px-2 sm:px-6 pointer-events-none flex justify-center"
          >
            <div className="w-full max-w-3xl pointer-events-auto">
              <div className="relative flex items-center gap-1.5 rounded-[2rem] border border-zinc-200/80 bg-white/80 backdrop-blur-xl p-1 shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all focus-within:ring-2 ring-zinc-200/50 dark:border-zinc-800/80 dark:bg-zinc-900/80 dark:shadow-[0_8px_30px_rgb(0,0,0,0.4)] dark:ring-zinc-800/50">
                <AnimatePresence>
                  {showAttach && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute bottom-[4.5rem] left-0 z-50 w-64 rounded-3xl border border-zinc-200/80 bg-white/80 backdrop-blur-2xl p-2 shadow-2xl dark:border-zinc-800/80 dark:bg-zinc-900/80"
                    >
                      {[
                        { icon: ImageIcon, label: 'Image or video' },
                        { icon: FileText, label: 'Document or PDF' },
                        { icon: Palette, label: 'Share artwork' },
                        { icon: Map, label: 'Share travel log' },
                      ].map(({ icon: Icon, label }) => (
                        <button
                          key={label}
                          onClick={() => setShowAttach(false)}
                          className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold transition-colors hover:bg-zinc-100/80 dark:hover:bg-zinc-800/80"
                        >
                          <Icon size={16} className="text-zinc-500" /> {label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  onClick={() => setShowAttach((s) => !s)}
                  aria-label="Attach"
                  className={`rounded-full p-3 transition-colors ${
                    showAttach ? 'bg-zinc-950 text-zinc-100 dark:bg-zinc-100 dark:text-zinc-950' : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  <Paperclip size={18} />
                </button>

                <input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder={`Message ${normalized.name}...`}
                  aria-label="Message"
                  className="min-w-0 flex-1 bg-transparent px-2 text-[15px] outline-none placeholder:text-zinc-400 font-medium"
                />

                <button
                  onClick={sendMessage}
                  disabled={!message.trim()}
                  aria-label="Send"
                  className="rounded-full bg-zinc-950 p-2 text-zinc-100 transition-all hover:bg-zinc-800 active:scale-95 disabled:bg-zinc-200 disabled:text-zinc-400 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-300 dark:disabled:bg-zinc-800 dark:disabled:text-zinc-600"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Sub-Views & Components ---

const TabButton = ({ active, onClick, icon: Icon, label, badge, full }) => (
  <button
    onClick={onClick}
    aria-current={active ? 'page' : undefined}
    className={`relative flex items-center justify-center gap-2 px-4 py-2 text-[14px] font-bold transition-colors duration-300 ease-out ${full ? 'flex-1' : ''} ${
      active
        ? 'text-zinc-950 dark:text-zinc-100'
        : 'text-zinc-500 hover:bg-zinc-100/50 hover:text-zinc-950 dark:hover:bg-zinc-800/50 dark:hover:text-zinc-100 rounded-xl'
    }`}
  >
    <Icon size={16} /> {label}
    {badge > 0 && (
      <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white shadow-sm">
        {badge}
      </span>
    )}
    {active && (
      <span className="absolute bottom-0 left-2 right-2 h-[3px] rounded-t-full bg-zinc-950 dark:bg-zinc-100" />
    )}
  </button>
);

const ChatView = ({ feed, onLike, bottomRef }) => (
  <div className="mx-auto max-w-3xl py-6 pb-32">
    <div className="flex justify-center mb-8">
      <span className="px-3 py-1 rounded-full bg-zinc-200/50 dark:bg-zinc-800/50 text-xs font-bold text-zinc-500 backdrop-blur-sm">Today</span>
    </div>
    <ul className="space-y-3">
      {feed.map((msg) => (
        <li key={msg.id} className="flex gap-4 rounded-[1.5rem] p-3 transition-colors hover:bg-zinc-200/40 dark:hover:bg-zinc-900/40 group">
          <Avatar text={msg.avatar} />
          <div className="min-w-0 flex-1 pt-1">
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-[15px] font-bold tracking-tight">{msg.author}</span>
              <span className="text-xs font-medium text-zinc-400">{msg.time}</span>
            </div>
            <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">{msg.content}</p>

            {msg.type === 'art' && msg.attachment && (
              <figure className="mt-3 max-w-sm overflow-hidden rounded-[1.2rem] border border-zinc-200/80 bg-white shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900 cursor-zoom-in hover:opacity-95 transition-opacity">
                <img src={msg.attachment.url} alt={msg.attachment.title} className="max-h-80 w-full object-cover" />
                <figcaption className="flex items-center gap-2 px-3 py-2.5 text-[13px] font-semibold text-zinc-600 dark:text-zinc-400">
                  <Palette size={14} /> {msg.attachment.title}
                </figcaption>
              </figure>
            )}

            {msg.type === 'log' && msg.attachment && (
              <button className="mt-3 flex w-full max-w-sm items-center gap-4 rounded-[1.2rem] border border-zinc-200/80 bg-white p-3 text-left shadow-sm transition-all hover:border-zinc-400 hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-900 dark:hover:border-zinc-600">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                  <MapPin size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[15px] font-bold">{msg.attachment.title}</span>
                  <span className="flex items-center gap-1.5 truncate text-[13px] font-medium text-zinc-500 mt-0.5">
                    <MapPin size={12} /> {msg.attachment.location}
                  </span>
                </span>
              </button>
            )}

            <div className="mt-3 flex items-center gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => onLike(msg.id)}
                aria-pressed={msg.liked}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-bold transition-colors ${
                  msg.liked ? 'bg-red-50 text-red-500 dark:bg-red-500/10' : 'bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 shadow-sm'
                }`}
              >
                <Heart size={14} className={msg.liked ? 'fill-current' : ''} /> {msg.likes}
              </button>
              {msg.replies > 0 && (
                <button className="flex items-center gap-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 px-3 py-1.5 text-[13px] font-bold text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 shadow-sm">
                  <Reply size={14} /> {msg.replies}
                </button>
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
    <div ref={bottomRef} />
  </div>
);

const MembersView = ({ members, requests, onResolve }) => {
  const [view, setView] = useState('members');
  const [query, setQuery] = useState('');
  const list = members.filter((m) => m.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="py-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex w-fit rounded-full bg-zinc-200/50 p-1 dark:bg-zinc-900/50 border border-zinc-200/50 dark:border-zinc-800/50 shadow-inner">
          {[
            { id: 'members', label: `Members · ${members.length}` },
            { id: 'requests', label: 'Requests', badge: requests.length },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setView(t.id)}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-[13px] font-bold transition-all duration-300 ${
                view === t.id ? 'bg-white shadow-sm text-zinc-950 dark:bg-zinc-800 dark:text-white' : 'text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-100'
              }`}
            >
              {t.label}
              {t.badge > 0 && <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white shadow-sm">{t.badge}</span>}
            </button>
          ))}
        </div>

        {view === 'members' && (
          <div className="relative sm:w-72">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find a member..."
              aria-label="Find a member"
              className="w-full rounded-full border border-zinc-200/80 bg-white/50 py-2.5 pl-10 pr-4 text-[14px] font-medium outline-none placeholder:text-zinc-400 shadow-sm focus:border-zinc-400 dark:border-zinc-800/80 dark:bg-zinc-900/50 dark:focus:border-zinc-600 backdrop-blur-sm transition-all"
            />
          </div>
        )}
      </div>

      {view === 'members' && (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((m) => (
            <li key={m.id} className="flex items-center gap-4 rounded-3xl border border-zinc-200/80 bg-white p-4 shadow-sm transition-all hover:shadow-md hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-zinc-900 dark:hover:border-zinc-700">
              <Avatar src={m.avatarUrl} text={m.avatar} size="h-12 w-12" online={m.status === 'online'} />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 truncate text-[15px] font-bold">
                  {m.name}
                  {m.role === 'admin' && <Shield size={14} className="shrink-0 text-zinc-400" aria-label="Admin" />}
                </p>
                {m.location && (
                  <p className="flex items-center gap-1.5 truncate text-[13px] font-medium text-zinc-500 mt-0.5">
                    <MapPin size={13} /> {m.location}
                  </p>
                )}
              </div>
              <button aria-label={`Message ${m.name}`} className="rounded-full bg-zinc-100 p-2.5 text-zinc-600 transition-colors hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700">
                <MessageCircle size={18} />
              </button>
            </li>
          ))}
          {list.length === 0 && <p className="col-span-full py-16 text-center text-[15px] font-medium text-zinc-500">No members match “{query}”.</p>}
        </ul>
      )}

      {view === 'requests' && (
        <ul className="max-w-3xl space-y-3">
          {requests.map((r) => (
            <li key={r.id} className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-3xl border border-zinc-200/80 bg-white p-4 shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900">
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <Avatar src={r.avatarUrl} text={r.avatar} size="h-12 w-12" />
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-bold">
                    {r.name} <span className="ml-2 text-xs font-medium text-zinc-400">{r.time}</span>
                  </p>
                  <p className="truncate text-[14px] text-zinc-600 dark:text-zinc-400 mt-0.5">“{r.message}”</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => onResolve(r.id)} aria-label={`Deny ${r.name}`} className="flex-1 sm:flex-none flex justify-center items-center gap-2 rounded-xl border border-zinc-200/80 px-4 py-2.5 text-[14px] font-bold text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-colors">
                  <X size={16} /> <span className="sm:hidden">Deny</span>
                </button>
                <button onClick={() => onResolve(r.id)} aria-label={`Approve ${r.name}`} className="flex-1 sm:flex-none flex justify-center items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-[14px] font-bold text-zinc-100 hover:bg-zinc-800 shadow-md dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-300 transition-colors">
                  <Check size={16} /> <span className="sm:hidden">Approve</span>
                </button>
              </div>
            </li>
          ))}
          {requests.length === 0 && (
            <div className="rounded-[2rem] border-2 border-dashed border-zinc-200/80 py-16 text-center dark:border-zinc-800/80">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-900 mb-3 text-zinc-400">
                <Check size={24} />
              </div>
              <p className="text-[15px] font-bold">All caught up</p>
              <p className="text-[14px] text-zinc-500 mt-1">No pending join requests.</p>
            </div>
          )}
        </ul>
      )}
    </div>
  );
};

const AboutView = ({ data }) => (
  <div className="space-y-6 py-6 pb-12">
    <div className="relative h-48 overflow-hidden rounded-[2rem] shadow-sm sm:h-64 border border-zinc-200/50 dark:border-zinc-800/50 bg-zinc-900">
      {data.coverUrl && <img src={data.coverUrl} alt={data.name} className="h-full w-full object-cover" />}
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/40 to-transparent" />
      <div className="absolute bottom-6 left-6 right-6 text-zinc-100">
        <h2 className="font-Quicksand text-3xl font-bold tracking-tight sm:text-4xl drop-shadow-md">{data.name}</h2>
        <p className="mt-2 flex flex-wrap items-center gap-4 text-[14px] font-semibold opacity-90 drop-shadow-sm">
          <span className="flex items-center gap-1.5"><Globe size={15} /> {data.privacy}</span>
          <span className="flex items-center gap-1.5"><Users size={15} /> {data.memberCount} {data.memberCount === 1 ? 'member' : 'members'}</span>
          {data.creator?.name && (
            <span className="text-zinc-300">Created by {data.creator.name}</span>
          )}
        </p>
      </div>
    </div>

    <div className="grid gap-6 md:grid-cols-5">
      <section className="rounded-[2rem] border border-zinc-200/80 bg-white p-8 shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900 md:col-span-3">
        <h3 className="mb-4 text-[13px] uppercase tracking-widest font-bold text-zinc-400">About the Community</h3>
        <p className="text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300 font-medium">
          {data.description || 'No description provided yet.'}
        </p>

        {data.tags.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {data.tags.map((tag, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-3 py-1 text-xs font-bold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
              >
                <Hash size={12} /> {tag}
              </span>
            ))}
          </div>
        )}
      </section>

      <section className="rounded-[2rem] border border-zinc-200/80 bg-white p-8 shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900 md:col-span-2">
        <h3 className="mb-5 flex items-center gap-2 text-[13px] uppercase tracking-widest font-bold text-zinc-400">
          <Shield size={16} /> Guidelines
        </h3>
        {data.rules.length > 0 ? (
          <ol className="space-y-4">
            {data.rules.map((r, i) => (
              <li key={i} className="flex gap-4 text-[14px] font-medium text-zinc-700 dark:text-zinc-300">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-[13px] font-bold text-zinc-500 dark:bg-zinc-800 shadow-sm">
                  {i + 1}
                </span>
                <span className="pt-1 leading-relaxed">{typeof r === 'string' ? r : r.title || r.rule}</span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-sm text-zinc-500">No community rules set yet.</p>
        )}
      </section>
    </div>
  </div>
);