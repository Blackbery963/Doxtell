

// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
// import { 
//   DollarSign, Users, Eye, Heart, Search, Pencil, 
//   Share2, Trash2, Plus, X, Lightbulb, CheckCircle2, Circle,
//   MapPin, Link2, Tag, ShoppingBag, Image as ImageIcon, Video,
//   ImagePlus,
//   UserPen,
//   Loader2
// } from 'lucide-react';

// // Assuming you have these components in your project
// import Header from '../../components/common/Header';
// import { getProfileInfo } from '../../service/profile.service';

// // ==========================================
// // 1. MOCK DATA FOR POSTS & CHARTS
// // ==========================================
// const INITIAL_POSTS = [
//   { id: 1, title: 'Mountain Ride', caption: 'Trip to the hills', type: 'Artwork', tags: 'nature, hills', forSale: false, price: 0, stock: 0, views: 1200, likes: 450, date: 'Oct 12, 2026', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400' },
//   { id: 2, title: 'Holi Celebrations', caption: 'Colors everywhere!', type: 'Video', tags: 'festival, colors', forSale: false, price: 0, stock: 0, views: 3400, likes: 890, date: 'Mar 15, 2026', img: 'https://images.unsplash.com/photo-1515405295579-ba7b45403062?auto=format&fit=crop&q=80&w=400' },
//   { id: 3, title: 'Oil Preset Pack', caption: 'My custom digital oil brushes', type: 'Artwork', tags: 'brushes, digital', forSale: true, price: 15, stock: 99, views: 5600, likes: 1200, date: 'Jan 10, 2026', img: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=400' },
// ];

// const CHART_DATA = [
//   { name: 'Mon', revenue: 240, views: 400 },
//   { name: 'Tue', revenue: 139, views: 300 },
//   { name: 'Wed', revenue: 980, views: 200 },
//   { name: 'Thu', revenue: 390, views: 278 },
//   { name: 'Fri', revenue: 480, views: 189 },
//   { name: 'Sat', revenue: 380, views: 239 },
//   { name: 'Sun', revenue: 430, views: 349 },
// ];

// const TIPS = [
//   { title: 'Trending Tag', desc: 'Use #Monochrome in your next post to reach 15% more viewers.' },
//   { title: 'Best Time', desc: 'Post between 6 PM - 8 PM today for maximum engagement.' },
// ];

// // ==========================================
// // 2. SLIDE-UP MODAL COMPONENT (Bottom Sheet)
// // ==========================================
// function Modal({ title, isOpen, onClose, children }) {
//   if (!isOpen) return null;
//   return (
//     <>
//       <style>{`
//         @keyframes slideUp {
//           0% { transform: translateY(100%); opacity: 0.5; }
//           100% { transform: translateY(0); opacity: 1; }
//         }
//         .animate-slide-up {
//           animation: slideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
//         }
//       `}</style>
      
//       <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-center items-end sm:items-center p-0 sm:p-4">
//         <div className="animate-slide-up bg-white dark:bg-[#121212] w-full max-w-lg rounded-t-3xl sm:rounded-3xl p-6 md:p-8 border-t sm:border border-gray-200 dark:border-zinc-800 shadow-2xl max-h-[90vh] overflow-y-auto">
//           <div className="flex justify-between items-center mb-6">
//             <h3 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h3>
//             <button onClick={onClose} className="p-2 bg-gray-100 dark:bg-zinc-800 rounded-full text-gray-500 hover:text-gray-900 dark:hover:text-white transition">
//               <X size={18} />
//             </button>
//           </div>
//           {children}
//         </div>
//       </div>
//     </>
//   );
// }

// // ==========================================
// // 3. MAIN DASHBOARD COMPONENT
// // ==========================================
// export default function Dashboard() {
//   const [user, setUser] = useState(null); // Initially null to represent loading state
//   const [isLoading, setIsLoading] = useState(true);
  
//   const [posts, setPosts] = useState(INITIAL_POSTS);
//   const [search, setSearch] = useState('');
//   const [activeTab, setActiveTab] = useState('All'); 
  
//   const [editingPost, setEditingPost] = useState(null);
//   const [deletingPost, setDeletingPost] = useState(null);

//   const [todos, setTodos] = useState([
//     { id: 1, text: "Update price for presets", done: false },
//     { id: 2, text: "Reply to DM from gallery", done: true },
//   ]);
//   const [newTask, setNewTask] = useState('');

//   // Fetching the actual user info
//   useEffect(() => {
//     const fetchUserInfo = async () => {
//       try {
//         const response = await getProfileInfo();
//         // Adjust this if your API returns the object directly or nested (e.g., response.data)
//         setUser(response.user); 
//       } catch (error) {
//         console.error("Failed to fetch profile info", error);
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     fetchUserInfo();
//   }, []);

//   const totalLikes = posts.reduce((sum, post) => sum + post.likes, 0);
//   const totalViews = posts.reduce((sum, post) => sum + post.views, 0);
  
//   const filteredPosts = posts.filter(post => {
//     const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase());
//     const matchesTab = activeTab === 'All' ? true : activeTab === 'Shop' ? post.forSale : post.type === activeTab;
//     return matchesSearch && matchesTab;
//   });

//   const handleSavePost = (e) => {
//     e.preventDefault();
//     setPosts(posts.map(p => p.id === editingPost.id ? editingPost : p));
//     setEditingPost(null);
//   };

//   const handleConfirmDelete = () => {
//     setPosts(posts.filter(p => p.id !== deletingPost.id));
//     setDeletingPost(null);
//   };

//   const handleAddTodo = (e) => {
//     e.preventDefault();
//     if (!newTask.trim()) return;
//     setTodos([...todos, { id: Date.now(), text: newTask, done: false }]);
//     setNewTask('');
//   };

//   const toggleTodo = (id) => {
//     setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
//   };

//   const getTabIcon = (tab) => {
//     switch(tab) {
//       case 'Artwork': return <ImageIcon size={14} />;
//       case 'Video': return <Video size={14} />;
//       case 'Shop': return <ShoppingBag size={14} />;
//       default: return null;
//     }
//   };

//   // --- LOADING UI ---
//   if (isLoading || !user) {
//     return (
//       <div className="min-h-screen bg-[#fafafa] dark:bg-[#050505] flex items-center justify-center">
//         <Loader2 className="w-10 h-10 animate-spin text-[#5C1A24]" />
//       </div>
//     );
//   }

//   // --- MAIN UI ---
//   return (
//     <div className="min-h-screen bg-[#fafafa] dark:bg-[#050505] text-gray-900 dark:text-zinc-100 font-sans selection:bg-[#5C1A24] selection:text-white">
//       <Header />
      
//       <main className="max-w-7xl mx-auto px-2 md:px-8 py-20 lg:grid lg:grid-cols-[340px_1fr] gap-6 items-start">
        
//         {/* --- LEFT SIDEBAR --- */}
//         <aside className="space-y-6 lg:sticky lg:top-20 mb-6 lg:mb-0">
          
//           <div className="bg-white dark:bg-[#121212] border border-gray-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm">
//             <div className="h-32 w-full relative">
//               <img 
//                 src={user?.coverImage || user.cover || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600"} 
//                 alt="Cover" 
//                 className="w-full h-full object-cover" 
//               />
//               <div className="absolute inset-0 bg-black/20" />
//             </div>
            
//             <div className="px-6 pb-6 relative">
//               <div className="absolute -top-24 left-6">
//                 <img 
//                   src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"} 
//                   alt="Profile" 
//                   className="w-24 h-24 rounded-full object-cover border-4 border-white dark:border-[#121212] bg-white" 
//                 />
//               </div>
              
//               <div className="mt-14">
//                 <h2 className="text-xl font-bold">{user?.username || "Anonymous"}</h2>
//                 <div className="flex items-center gap-2 mt-1">
//                   <p className="text-sm text-gray-500 dark:text-zinc-400">{user?.nickname || "username"}</p>
//                   <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-zinc-700" />
//                   <span className="text-[11px] uppercase tracking-wider font-bold text-[#5C1A24] dark:text-[#b06060]">{user.profession || "Creator"}</span>
//                 </div>
//                 <p className="mt-4 text-sm text-gray-700 dark:text-zinc-300 leading-relaxed">{user.bio || "No bio added yet."}</p>
                
//                 <div className="flex flex-wrap gap-3 mt-4 text-xs text-gray-500 dark:text-zinc-400">
//                   {user.location && (
//                     <div className="flex items-center gap-1"><MapPin size={14}/> {user.location}</div>
//                   )}
//                   {user.website && (
//                     <div className="flex items-center gap-1"><Link2 size={14}/> <a href={`https://${user.website.replace('https://', '')}`} target="_blank" rel="noreferrer" className="hover:text-[#5C1A24] transition">{user.website}</a></div>
//                   )}
//                 </div>
//               </div>

//               <div className="mt-6 grid grid-cols-3 divide-x divide-gray-200 dark:divide-zinc-800 text-center border-y border-gray-100 dark:border-zinc-800 py-2 bg-gray-50/50 dark:bg-zinc-900/30 rounded-xl">
//                 <div><div className="font-bold text-lg">{posts.length}</div><div className="text-[10px] uppercase tracking-wider text-gray-500">Posts</div></div>
//                 <div><div className="font-bold text-lg">{user.followers || 0}</div><div className="text-[10px] uppercase tracking-wider text-gray-500">Followers</div></div>
//                 <div><div className="font-bold text-lg">{user.following || 0}</div><div className="text-[10px] uppercase tracking-wider text-gray-500">Following</div></div>
//               </div>

//               <div className="mt-5">
//                 <div className="flex justify-between text-xs mb-1.5">
//                   <span className="font-semibold">Profile Complete</span>
//                   <span className="text-gray-500">{user.completion || 50}%</span>
//                 </div>
//                 <div className="h-1.5 w-full bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
//                   <div className="h-full bg-[#5C1A24] rounded-full transition-all duration-500" style={{ width: `${user.completion || 50}%` }} />
//                 </div>
//               </div>

//               <Link to="/profile/edit" className="mt-6 bg-zinc-900 dark:bg-white text-white dark:text-black text-sm font-semibold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-[#5C1A24] dark:hover:bg-[#b06060] dark:hover:text-white transition w-full">
//                 <UserPen size={16} /> Edit Profile
//               </Link>
//             </div>
//           </div>

//           <div className="bg-white dark:bg-[#121212] border border-gray-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm hidden lg:block">
//             <h3 className="font-bold flex items-center gap-2 mb-5 text-sm uppercase tracking-wider"><Lightbulb size={16} className="text-[#5C1A24]" /> Tips for you</h3>
//             <ul className="space-y-4">
//               {TIPS.map(tip => (
//                 <li key={tip.title} className="pl-3 border-l-2 border-[#5C1A24]/20">
//                   <p className="text-sm font-semibold">{tip.title}</p>
//                   <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1 leading-relaxed">{tip.desc}</p>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </aside>

//         {/* --- RIGHT CONTENT --- */}
//         <div className="space-y-6 min-w-0">
          
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//             <div className="bg-white dark:bg-[#121212] p-2 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group">
//               <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition"><DollarSign size={48}/></div>
//               <div className="flex items-center gap-2 text-gray-500 dark:text-zinc-400 mb-2"><span className="text-[10px] font-bold uppercase tracking-wider text-[#5C1A24] dark:text-[#b06060]">Revenue</span></div>
//               <div className="text-2xl font-bold">$12,450</div>
//             </div>
//             <div className="bg-white dark:bg-[#121212] p-2 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group">
//               <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition"><Eye size={48}/></div>
//               <div className="flex items-center gap-2 text-gray-500 dark:text-zinc-400 mb-2"><span className="text-[10px] font-bold uppercase tracking-wider text-[#5C1A24] dark:text-[#b06060]">Total Views</span></div>
//               <div className="text-2xl font-bold">{totalViews}</div>
//             </div>
//             <div className="bg-white dark:bg-[#121212] p-2 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group">
//               <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition"><Users size={48}/></div>
//               <div className="flex items-center gap-2 text-gray-500 dark:text-zinc-400 mb-2"><span className="text-[10px] font-bold uppercase tracking-wider text-[#5C1A24] dark:text-[#b06060]">Followers</span></div>
//               <div className="text-2xl font-bold">{user.followers || 0}</div>
//             </div>
//             <div className="bg-white dark:bg-[#121212] p-2 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group">
//               <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition"><Heart size={48}/></div>
//               <div className="flex items-center gap-2 text-gray-500 dark:text-zinc-400 mb-2"><span className="text-[10px] font-bold uppercase tracking-wider text-[#5C1A24] dark:text-[#b06060]">Total Likes</span></div>
//               <div className="text-2xl font-bold">{totalLikes}</div>
//             </div>
//           </div>

//           <div className="bg-white dark:bg-[#121212] border border-gray-200 dark:border-zinc-800 rounded-3xl p-4 sm:p-6 shadow-sm">
//             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
//               <div>
//                 <h2 className="text-xl font-bold">My Portfolio</h2>
//                 <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">Manage artwork, videos, and shop items</p>
//               </div>
//               <Link to={"/upload"} className="bg-[#5C1A24] hover:bg-[#4a151d] text-white px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition w-full sm:w-auto justify-center">
//                 <Plus size={18} /> Upload
//               </Link>
//             </div>

//             <div className="flex flex-col lg:flex-row gap-4 mb-6">
//               <div className="flex p-1 bg-gray-100 dark:bg-zinc-800/50 rounded-xl overflow-x-auto no-scrollbar">
//                 {['All', 'Artwork', 'Video', 'Shop'].map(tab => (
//                   <button 
//                     key={tab}
//                     onClick={() => setActiveTab(tab)}
//                     className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg whitespace-nowrap transition ${activeTab === tab ? 'bg-white dark:bg-zinc-700 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}
//                   >
//                     {getTabIcon(tab)} {tab}
//                   </button>
//                 ))}
//               </div>
//               <div className="relative flex-1">
//                 <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-gray-400" />
//                 <input 
//                   type="text" placeholder="Search content..." value={search} onChange={(e) => setSearch(e.target.value)}
//                   className="w-full h-11 bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-[#5C1A24] transition"
//                 />
//               </div>
//             </div>

//             {filteredPosts.length === 0 ? (
//               <div className="py-12 text-center text-gray-500 dark:text-zinc-500 border-2 border-dashed border-gray-100 dark:border-zinc-800 rounded-2xl">
//                 <p>No content matches your filter.</p>
//               </div>
//             ) : (
//               <div className="grid md:grid-cols-2 gap-4">
//                 {filteredPosts.map(post => (
//                   <div key={post.id} className="border border-gray-100 dark:border-zinc-800 rounded-2xl p-3 hover:border-gray-300 dark:hover:border-zinc-600 transition bg-white dark:bg-[#121212] flex flex-col">
//                     <div className="flex gap-4">
//                       <div className="relative w-24 h-24 shrink-0">
//                         <img src={post.img} alt={post.title} className="w-full h-full rounded-xl object-cover bg-gray-100 dark:bg-zinc-800" />
//                         {post.forSale && (
//                           <span className="absolute -top-2 -right-2 bg-[#5C1A24] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">${post.price}</span>
//                         )}
//                       </div>
                      
//                       <div className="flex-1 min-w-0">
//                         <div className="flex items-center gap-2 mb-1">
//                           <span className="inline-block text-[10px] font-bold uppercase tracking-wide bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 px-2 py-0.5 rounded-full">{post.type}</span>
//                           {post.forSale && <span className="inline-block text-[10px] font-bold uppercase tracking-wide bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 px-2 py-0.5 rounded-full">Shop</span>}
//                         </div>
//                         <h3 className="font-bold text-sm truncate">{post.title}</h3>
//                         <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5 truncate">{post.caption}</p>
                        
//                         <div className="flex items-center gap-4 mt-3 text-xs text-gray-500 dark:text-zinc-400 font-medium">
//                           <span className="flex items-center gap-1"><Eye size={14}/> {post.views}</span>
//                           <span className="flex items-center gap-1"><Heart size={14}/> {post.likes}</span>
//                         </div>
//                       </div>
//                     </div>
                    
//                     <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-gray-100 dark:border-zinc-800">
//                       <button onClick={() => setEditingPost(post)} className="flex justify-center items-center gap-1.5 py-2 text-xs font-semibold text-gray-600 dark:text-zinc-300 hover:text-[#5C1A24] hover:bg-[#5C1A24]/10 dark:hover:bg-[#5C1A24]/20 rounded-lg transition">
//                         <ImagePlus size={14} /> Edit
//                       </button>
//                       <button onClick={() => alert('Link Copied!')} className="flex justify-center items-center gap-1.5 py-2 text-xs font-semibold text-gray-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg transition">
//                         <Share2 size={14} /> Share
//                       </button>
//                       <button onClick={() => setDeletingPost(post)} className="flex justify-center items-center gap-1.5 py-2 text-xs font-semibold text-gray-600 dark:text-zinc-300 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition">
//                         <Trash2 size={14} /> Delete
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>

//           <div className="grid lg:grid-cols-2 gap-6">
//             <div className="bg-white dark:bg-[#121212] border border-gray-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm">
//               <h2 className="text-lg font-bold mb-6 text-gray-900 dark:text-white">Growth Analytics</h2>
//               <div className="h-56 w-full">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <AreaChart data={CHART_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
//                     <defs>
//                       <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
//                         <stop offset="5%" stopColor="#5C1A24" stopOpacity={0.3}/>
//                         <stop offset="95%" stopColor="#5C1A24" stopOpacity={0}/>
//                       </linearGradient>
//                     </defs>
//                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#3f3f46" opacity={0.2} />
//                     <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717a' }} dy={10} />
//                     <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717a' }} />
//                     <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #27272a', backgroundColor: '#18181b', color: '#fff' }} itemStyle={{ color: '#fff' }} />
//                     <Area type="monotone" dataKey="views" stroke="#5C1A24" strokeWidth={3} fill="url(#colorViews)" />
//                   </AreaChart>
//                 </ResponsiveContainer>
//               </div>
//             </div>

//             <div className="bg-white dark:bg-[#121212] border border-gray-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm flex flex-col">
//               <div className="flex justify-between items-center mb-5">
//                 <h3 className="font-bold text-lg">Tasks</h3>
//                 <span className="text-[10px] uppercase font-bold text-gray-500 dark:text-zinc-400 bg-gray-100 dark:bg-zinc-800 px-2.5 py-1 rounded-full">{todos.filter(t => !t.done).length} Pending</span>
//               </div>
//               <ul className="flex-1 overflow-y-auto space-y-2 mb-4">
//                 {todos.map((t) => (
//                   <li key={t.id} className="flex items-center gap-3 p-3 border border-gray-100 dark:border-zinc-800/60 rounded-xl hover:border-gray-200 dark:hover:border-zinc-700 transition cursor-pointer group" onClick={() => toggleTodo(t.id)}>
//                     {t.done ? <CheckCircle2 className="w-5 h-5 text-[#5C1A24] shrink-0" /> : <Circle className="w-5 h-5 text-gray-300 dark:text-zinc-600 group-hover:text-gray-400 transition shrink-0" />}
//                     <span className={`text-sm font-medium ${t.done ? 'line-through text-gray-400 dark:text-zinc-500' : 'text-gray-700 dark:text-zinc-200'}`}>{t.text}</span>
//                     <button onClick={(e) => { e.stopPropagation(); setTodos(todos.filter(x => x.id !== t.id)); }} className="ml-auto text-gray-300 hover:text-red-500 transition opacity-0 group-hover:opacity-100"><X size={16}/></button>
//                   </li>
//                 ))}
//               </ul>
//               <form onSubmit={handleAddTodo} className="flex gap-2 mt-auto pt-4 border-t border-gray-100 dark:border-zinc-800">
//                 <input value={newTask} onChange={(e) => setNewTask(e.target.value)} placeholder="Type a new task..." className="flex-1 h-11 px-4 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-transparent focus:border-[#5C1A24] text-sm focus:outline-none transition" />
//                 <button type="submit" className="h-11 w-11 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-black flex justify-center items-center hover:bg-[#5C1A24] dark:hover:bg-[#b06060] transition shrink-0"><Plus size={20}/></button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </main>

//       {/* --- ADVANCED EDIT POST MODAL --- */}
//       <Modal title="Edit Content" isOpen={!!editingPost} onClose={() => setEditingPost(null)}>
//         {editingPost && (
//           <form onSubmit={handleSavePost} className="space-y-5">
//             <div>
//               <label className="block text-sm font-bold text-gray-700 dark:text-zinc-300 mb-1.5">Title</label>
//               <input type="text" value={editingPost.title} onChange={(e) => setEditingPost({...editingPost, title: e.target.value})} className="w-full h-11 px-3.5 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 focus:outline-none focus:border-[#5C1A24] text-sm transition" required />
//             </div>
            
//             <div>
//               <label className="block text-sm font-bold text-gray-700 dark:text-zinc-300 mb-1.5">Description</label>
//               <textarea value={editingPost.caption} onChange={(e) => setEditingPost({...editingPost, caption: e.target.value})} className="w-full p-3.5 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 focus:outline-none focus:border-[#5C1A24] text-sm h-24 resize-none transition" />
//             </div>

//             <div>
//               <label className="block text-sm font-bold text-gray-700 dark:text-zinc-300 mb-1.5 flex items-center gap-1"><Tag size={14}/> Tags (comma separated)</label>
//               <input type="text" value={editingPost.tags} onChange={(e) => setEditingPost({...editingPost, tags: e.target.value})} placeholder="e.g. nature, digital, tutorial" className="w-full h-11 px-3.5 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 focus:outline-none focus:border-[#5C1A24] text-sm transition" />
//             </div>

//             <div className="pt-2 border-t border-gray-100 dark:border-zinc-800">
//               <label className="flex items-center gap-3 cursor-pointer p-3 bg-gray-50 dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-700">
//                 <input 
//                   type="checkbox" 
//                   checked={editingPost.forSale} 
//                   onChange={(e) => setEditingPost({...editingPost, forSale: e.target.checked})}
//                   className="w-5 h-5 accent-[#5C1A24] rounded cursor-pointer"
//                 />
//                 <div>
//                   <div className="text-sm font-bold text-gray-900 dark:text-white">List for sale in Shop</div>
//                   <div className="text-xs text-gray-500 dark:text-zinc-400">Allow users to purchase this item</div>
//                 </div>
//               </label>
//             </div>

//             {editingPost.forSale && (
//               <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2">
//                 <div>
//                   <label className="block text-sm font-bold text-gray-700 dark:text-zinc-300 mb-1.5">Price ($)</label>
//                   <input type="number" min="0" value={editingPost.price} onChange={(e) => setEditingPost({...editingPost, price: Number(e.target.value)})} className="w-full h-11 px-3.5 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 focus:outline-none focus:border-[#5C1A24] text-sm transition" />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-gray-700 dark:text-zinc-300 mb-1.5">Stock Quantity</label>
//                   <input type="number" min="0" value={editingPost.stock} onChange={(e) => setEditingPost({...editingPost, stock: Number(e.target.value)})} className="w-full h-11 px-3.5 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 focus:outline-none focus:border-[#5C1A24] text-sm transition" />
//                 </div>
//               </div>
//             )}

//             <div className="flex gap-3 pt-4 border-t border-gray-100 dark:border-zinc-800">
//               <button type="button" onClick={() => setEditingPost(null)} className="flex-1 h-12 rounded-xl border border-gray-200 dark:border-zinc-700 font-bold text-sm text-gray-600 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-800 transition">Cancel</button>
//               <button type="submit" className="flex-1 h-12 rounded-xl bg-[#5C1A24] text-white font-bold text-sm hover:bg-[#4a151d] transition">Save Changes</button>
//             </div>
//           </form>
//         )}
//       </Modal>

//       {/* --- DELETE POST MODAL --- */}
//       <Modal title="Delete Content" isOpen={!!deletingPost} onClose={() => setDeletingPost(null)}>
//         {deletingPost && (
//           <div>
//             <p className="text-gray-600 dark:text-zinc-400 text-sm mb-6 leading-relaxed">
//               Are you sure you want to permanently delete <strong>"{deletingPost.title}"</strong>? This action cannot be reversed.
//             </p>
//             <div className="flex gap-3">
//               <button onClick={() => setDeletingPost(null)} className="flex-1 h-12 rounded-xl border border-gray-200 dark:border-zinc-700 font-bold text-sm text-gray-600 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-800 transition">Keep Post</button>
//               <button onClick={handleConfirmDelete} className="flex-1 h-12 rounded-xl bg-red-600 text-white font-bold text-sm hover:bg-red-700 transition">Yes, Delete</button>
//             </div>
//           </div>
//         )}
//       </Modal>

//     </div>
//   );
// }



import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

import Header from '../../components/common/Header';
import { getProfileInfo } from '../../service/profile.service';
import { fetchPostsService } from '../../service/media.service';

import DashboardProfile from './components/DashboardProfile';
import DashboardPortfolio from './components/DashboardPortfolio';
import { DashboardStats, DashboardChart } from './components/DashboardAnalytics';
import { DashboardTips, DashboardTasks } from './components/DashboardExtras';

// Post data stays here to calculate totals and pass into portfolio
const INITIAL_POSTS = [
  { id: 1, title: 'Mountain Ride', caption: 'Trip to the hills', type: 'Artwork', tags: 'nature, hills', forSale: false, price: 0, stock: 0, views: 1200, likes: 450, date: 'Oct 12, 2026', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400' },
  { id: 2, title: 'Holi Celebrations', caption: 'Colors everywhere!', type: 'Video', tags: 'festival, colors', forSale: false, price: 0, stock: 0, views: 3400, likes: 890, date: 'Mar 15, 2026', img: 'https://images.unsplash.com/photo-1515405295579-ba7b45403062?auto=format&fit=crop&q=80&w=400' },
  { id: 3, title: 'Oil Preset Pack', caption: 'My custom digital oil brushes', type: 'Artwork', tags: 'brushes, digital', forSale: true, price: 15, stock: 99, views: 5600, likes: 1200, date: 'Jan 10, 2026', img: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=400' },
];

export default function Dashboard() {
  const [user, setUser] = useState(null); 
  const [isLoading, setIsLoading] = useState(true);
  
  const [posts, setPosts] = useState(INITIAL_POSTS);

  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const response = await getProfileInfo();
        setUser(response.user); 
      } catch (error) {
        console.error("Failed to fetch profile info", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUserInfo();
  }, []);

  // for the actual posts
  useEffect(() => {
    const posts = async () => {
      try {
        setIsLoading(true)
        const fetchPosts = await fetchPostsService()
        setPosts(fetchPosts)
      } catch (error) {
        console.error("Failed to fetch posts.", error)
      } finally{
        setIsLoading(false)
      }
    }
    posts()
  }, [])



  const totalLikes = posts.reduce((sum, post) => sum + post.likes, 0);
  const totalViews = posts.reduce((sum, post) => sum + post.views, 0);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-[#fafafa] dark:bg-[#050505] flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-[#5C1A24]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen  bg-[#fafafa] dark:bg-[#050505] text-gray-900 dark:text-zinc-100 font-sans selection:bg-[#5C1A24] selection:text-white">
      <Header />
      
      <main className="max-w-7xl mx-auto px-2 md:px-8 py-20 lg:grid lg:grid-cols-[340px_1fr] gap-6 items-start">
        
        {/* LEFT SIDEBAR */}
        <aside className="space-y-6 lg:sticky lg:top-20 mb-6 lg:mb-0">
          <DashboardProfile user={user} postCount={posts.length} />
          <DashboardTips />
        </aside>

        {/* RIGHT CONTENT */}
        <div className="space-y-6 min-w-0">
          
          <DashboardStats 
            totalViews={totalViews} 
            totalLikes={totalLikes} 
            followers={user.followers} 
          />

          <DashboardPortfolio 
            key={posts._id || posts.id}
            posts={posts} 
            setPosts={setPosts} 
          />

          <div className="grid lg:grid-cols-2 gap-6">
            <DashboardChart />
            <DashboardTasks />
          </div>

        </div>
      </main>
    </div>
  );
}