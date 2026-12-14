// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { 
//   Search, ShoppingCart, X, ArrowRight, 
//   ChevronLeft, ChevronRight, Trash2, Image as ImageIcon, Play, Copy,
//   Sparkles, Zap, Filter
// } from 'lucide-react';
// import { toast, Toaster } from 'sonner';
// import BrandLogo from '../../components/common/Logo';
// import { fetchStoreComponents } from '../../service/media.service';
// import { getProfileInfo } from '../../service/profile.service';
// import StoreLightbox from './Components/StoreLightbox';

// // ─── Smooth Animation Styles ───────────────────────────────────────────────
// const animationStyles = `
//   @supports (animation: smooth) {
//     * { scroll-behavior: smooth; }
//   }
//   .will-change-opacity { will-change: opacity; }
//   .will-change-transform { will-change: transform; }
//   .hero-image-layer { transition: opacity 1000ms cubic-bezier(0.4, 0, 0.2, 1) !important; }
//   .indicator-dot { transition: all 500ms cubic-bezier(0.4, 0, 0.2, 1) !important; }
//   .hero-content { animation: fadeIn 800ms cubic-bezier(0.4, 0, 0.2, 1) forwards; }
//   @keyframes fadeIn {
//     from { opacity: 0.95; }
//     to { opacity: 1; }
//   }
//   .no-scrollbar::-webkit-scrollbar { display: none; }
//   .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
// `;

// const getSpanClass = (index) => {
//   if (index % 7 === 0) return 'col-span-2 row-span-2';
//   if (index % 4 === 1) return 'row-span-2';
//   if (index % 6 === 3) return 'col-span-2 md:col-span-1'; 
//   return 'col-span-1 row-span-1';
// };

// const categories = ['All', 'Digital Art', 'Photography', 'UI Kits', '3D Models', 'Textures', 'Abstract'];

// export default function StorePage() {
//   const [isCartOpen, setIsCartOpen] = useState(false);
//   const [selectedArt, setSelectedArt] = useState(null);
//   const [cartItems, setCartItems] = useState([]);
//   const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
//   const [user, setUser] = useState(null);
//   const [activeCategory, setActiveCategory] = useState('All');
  
//   const [artworks, setArtworks] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const defaultAvatar = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60";

//   useEffect(() => {
//     const fetchUserData = async () => {
//       try {
//         const data = await getProfileInfo();
//         setUser(data);
//       } catch (error) {
//         console.error("Failed to fetch user information.", error);
//       }
//     };
//     fetchUserData();
//   }, []);

//   useEffect(() => {
//     const savedCart = localStorage.getItem('painters-cart');
//     if (savedCart) setCartItems(JSON.parse(savedCart));
//   }, []);

//   useEffect(() => {
//     localStorage.setItem('painters-cart', JSON.stringify(cartItems));
//   }, [cartItems]);

//   useEffect(() => {
//     if (window.innerWidth >= 1024) setIsCartOpen(true);
//   }, []);

//   useEffect(() => {
//     const fetchStoreItems = async () => {
//       try {
//         setLoading(true);
//         const data = await fetchStoreComponents();
//         setArtworks(data);
//         setError(null);
//       } catch (err) {
//         console.error("Failed to fetch store items:", err);
//         setError(err.message || "Failed to load store inventory.");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchStoreItems();
//   }, []);

//   const heroSlides = [
//     { title: "Monochrome Mastery", description: "Explore the latest collection of exclusive black, white, and zinc artworks.", image: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&q=80&w=1200&grayscale" },
//     { title: "Charcoal Dreams", description: "Deep shadows and stark contrasts captured in timeless pieces.", image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&q=80&w=1200&grayscale" },
//     { title: "Digital Elegance", description: "Where technology meets traditional artistry.", image: "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?auto=format&fit=crop&q=80&w=1200&grayscale" }
//   ];

//   const glassPanel = "bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-zinc-200/70 dark:border-zinc-700/60 shadow-sm";

//   const addToCart = (art) => {
//     const existingItem = cartItems.find(item => item.id === art.id);
//     if (existingItem) {
//       setCartItems(cartItems.map(item => item.id === art.id ? { ...item, quantity: item.quantity + 1 } : item));
//       toast.success("Quantity updated");
//     } else {
//       setCartItems([...cartItems, { ...art, quantity: 1 }]);
//       toast.success("Added to cart");
//     }
//   };

//   const removeFromCart = (artId) => {
//     setCartItems(cartItems.filter(item => item.id !== artId));
//     toast("Item removed from cart");
//   };

//   const updateQuantity = (artId, newQuantity) => {
//     if (newQuantity <= 0) removeFromCart(artId);
//     else setCartItems(cartItems.map(item => item.id === artId ? { ...item, quantity: newQuantity } : item));
//   };

//   const total = cartItems.reduce((sum, item) => {
//     if (!item.price) return sum;
//     const priceNum = parseInt(item.price.replace(/[^0-9]/g, '')) || 0;
//     return sum + (priceNum * item.quantity);
//   }, 0);

//   const nextSlide = () => setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
//   const prevSlide = () => setCurrentHeroSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

//   useEffect(() => {
//     if (selectedArt) {
//       document.body.style.overflow = 'hidden';
//     } else {
//       document.body.style.overflow = 'unset';
//     }
//     return () => { document.body.style.overflow = 'unset'; };
//   }, [selectedArt]);

//   return (
//     <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-sans overflow-x-hidden transition-colors duration-300">
//       <Toaster position="top-center" richColors theme="system"/>
//       <style>{animationStyles}</style>

//       {/* Navigation Bar */}
//       <nav className="fixed top-0 z-40 w-full backdrop-blur-xl bg-white/80 dark:bg-zinc-950/80 border-b border-zinc-200 dark:border-zinc-800 px-4 md:px-6 py-3 flex items-center justify-between">
//         <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
//           <Link to={'/'} className="flex items-center gap-2">
//           <BrandLogo/>
//             <span className="font-extrabold text-lg tracking-tight hidden sm:block font-Eagle">
//               Doxtell
//             </span>
//           </Link>
//           <div className="flex items-center gap-4 md:gap-6">
//             <button className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
//               <Search size={20} strokeWidth={2} />
//             </button>
//             <button onClick={() => setIsCartOpen(!isCartOpen)} className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors relative">
//               <ShoppingCart size={20} strokeWidth={2} />
//               {cartItems.length > 0 && (
//                 <span className="absolute -top-1.5 -right-1.5 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
//                   {cartItems.length}
//                 </span>
//               )}
//             </button>
//           </div>
//         </div>
//       </nav>

//       {/* Cart Sidebar */}
//       <div className={`fixed inset-y-0 right-0 z-40 w-full sm:w-80 backdrop-blur-2xl bg-white/90 dark:bg-zinc-950/90 border-l border-zinc-200 dark:border-zinc-800 shadow-2xl transform transition-transform duration-300 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
//         <div className="h-full flex flex-col pt-16 md:pt-20 px-5 pb-5">
//           <div className="flex items-center justify-between mb-6">
//             <h2 className="text-base font-bold" style={{ fontFamily: "'Quicksand', sans-serif" }}>Your Cart</h2>
//             <button onClick={() => setIsCartOpen(false)} className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"><X size={20} /></button>
//           </div>
          
//           {cartItems.length === 0 ? (
//             <div className="flex-1 flex flex-col items-center justify-center text-center">
//               <div className="w-16 h-16 rounded-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center mb-4"><ShoppingCart size={32} className="text-zinc-400" /></div>
//               <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">Your cart is empty</h3>
//               <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">Add some artwork to get started</p>
//               <button onClick={() => setIsCartOpen(false)} className="px-5 py-2 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-semibold hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors">Continue Shopping</button>
//             </div>
//           ) : (
//             <>
//               <div className="flex-1 overflow-y-auto space-y-3 mb-4">
//                 {cartItems.map((item) => (
//                   <div key={item.id} className="flex gap-3 p-3 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg group">
//                     <img src={item.coverImage || item.image} alt={item.title} className="w-16 h-16 object-cover rounded-md flex-shrink-0" />
//                     <div className="flex-1 flex flex-col justify-between min-w-0">
//                       <div>
//                         <span className="text-sm font-semibold text-zinc-900 dark:text-white truncate block" style={{ fontFamily: "'Quicksand', sans-serif" }}>{item.title}</span>
//                         <span className="text-xs text-zinc-500 dark:text-zinc-400">{item.price}</span>
//                       </div>
//                       <div className="flex items-center gap-2 mt-2">
//                         <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 rounded-md bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 flex items-center justify-center text-xs font-bold hover:bg-zinc-300 dark:hover:bg-zinc-700">−</button>
//                         <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 w-6 text-center">{item.quantity}</span>
//                         <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 rounded-md bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 flex items-center justify-center text-xs font-bold hover:bg-zinc-300 dark:hover:bg-zinc-700">+</button>
//                       </div>
//                     </div>
//                     <button onClick={() => removeFromCart(item.id)} className="flex-shrink-0 p-2 text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors opacity-0 group-hover:opacity-100"><Trash2 size={16} /></button>
//                   </div>
//                 ))}
//               </div>
//               <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
//                 <div className="space-y-2 mb-4">
//                   <div className="flex justify-between text-sm"><span className="text-zinc-600 dark:text-zinc-400">Subtotal</span><span className="font-semibold text-zinc-900 dark:text-white">₹{total.toLocaleString()}</span></div>
//                   <div className="flex justify-between text-sm"><span className="text-zinc-600 dark:text-zinc-400">Shipping</span><span className="font-semibold text-zinc-900 dark:text-white">₹200</span></div>
//                   <div className="h-px bg-zinc-200 dark:bg-zinc-800 my-2" />
//                   <div className="flex justify-between"><span className="font-bold text-zinc-900 dark:text-white">Total</span><span className="font-bold text-zinc-900 dark:text-white">₹{(total + 200).toLocaleString()}</span></div>
//                 </div>
//                 <button className="w-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 py-3 rounded-lg text-sm font-bold shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2">Checkout <ArrowRight size={16} /></button>
//               </div>
//             </>
//           )}
//         </div>
//       </div>

//       {/* Main Content Area */}
//       <main className={`transition-all duration-300 ease-in-out ${isCartOpen ? 'lg:pr-80' : ''}`}>
//         <div className="max-w-7xl mx-auto px-1 sm:px-6 py-6 mt-12">
          
//           {/* Hero Slider */}
//           <div className="relative h-48 md:h-64 w-full bg-zinc-900 rounded-lg overflow-hidden flex items-center shadow-lg group">
//             {heroSlides.map((slide, idx) => (
//               <div key={idx} className={`hero-image-layer absolute inset-0 will-change-opacity ${idx === currentHeroSlide ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
//                 <img src={slide.image} alt={slide.title} className="absolute inset-0 w-full h-full object-cover opacity-40 dark:opacity-30 mix-blend-overlay" />
//               </div>
//             ))}
//             <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/95 to-transparent dark:from-zinc-950/95 pointer-events-none"></div>
//             <div className="relative z-10 px-4 sm:px-6 md:px-10 max-w-lg w-full">
//               <div className="hero-content space-y-2 md:space-y-3 will-change-transform">
//                 <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white leading-tight" style={{ fontFamily: "'Quicksand', sans-serif" }} key={`title-${currentHeroSlide}`}>{heroSlides[currentHeroSlide].title}</h1>
//                 <p className="text-zinc-300 text-xs sm:text-sm md:text-base font-medium leading-relaxed" style={{ fontFamily: "'Playfair Display', serif" }} key={`desc-${currentHeroSlide}`}>{heroSlides[currentHeroSlide].description}</p>
//               </div>
//             </div>
//             <div className="absolute bottom-4 right-4 z-30 flex items-center gap-2">
//               <button onClick={prevSlide} className="p-1 rounded-full bg-white/20 hover:bg-white/40 active:scale-95 text-white backdrop-blur-md transition-all duration-200"><ChevronLeft size={18} strokeWidth={2.5} /></button>
//               <button onClick={nextSlide} className="p-1 rounded-full bg-white/20 hover:bg-white/40 active:scale-95 text-white backdrop-blur-md transition-all duration-200"><ChevronRight size={18} strokeWidth={2.5} /></button>
//             </div>
//             <div className="absolute bottom-3 sm:bottom-4 left-4 sm:left-6 z-30 flex items-center gap-1.5">
//               {heroSlides.map((_, idx) => (
//                 <button key={idx} onClick={() => setCurrentHeroSlide(idx)} className={`indicator-dot rounded-full will-change-transform ${idx === currentHeroSlide ? 'bg-white h-1.5 w-6 md:w-7' : 'bg-white/50 h-1.5 w-1.5 hover:bg-white/70'}`} />
//               ))}
//             </div>
//           </div>

//           {/* --- NEW IN-BETWEEN SECTION --- */}
//           <div className="mt-12 mb-8 px-2 md:px-0">
//             {/* Header Text & Trust Indicators */}
//             <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
//               {/* <div className="max-w-2xl space-y-2">
//                 <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white" style={{ fontFamily: "'Quicksand', sans-serif" }}>
//                   Curated Originals
//                 </h2>
//                 <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed">
//                   Explore our latest collection of premium digital assets, exclusive artwork, and high-quality design resources crafted by top creators.
//                 </p>
//               </div> */}
              
//               {/* <div className="hidden md:flex items-center gap-5 text-[13px] font-semibold text-zinc-500 dark:text-zinc-400 pb-1">
//                 <span className="flex items-center gap-1.5"><Sparkles size={16} className="text-zinc-900 dark:text-zinc-100" /> Premium Quality</span>
//                 <span className="flex items-center gap-1.5"><Zap size={16} className="text-zinc-900 dark:text-zinc-100" /> Instant Access</span>
//               </div> */}
//             </div>

//             {/* Scrollable Category Filter Row */}
//             <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2">
//               <div className="flex items-center justify-center p-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-500 border border-transparent shrink-0">
//                 <Filter size={16} />
//               </div>
//               <div className="h-6 w-px bg-zinc-200 dark:bg-zinc-800 shrink-0 mx-1"></div>
//               {categories.map((category) => (
//                 <button 
//                   key={category}
//                   onClick={() => setActiveCategory(category)}
//                   className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-semibold transition-all shrink-0 border ${
//                     activeCategory === category 
//                       ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100 shadow-sm' 
//                       : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-300 dark:bg-zinc-950 dark:text-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-700'
//                   }`}
//                 >
//                   {category}
//                 </button>
//               ))}
//             </div>
//           </div>
//           {/* --- END NEW SECTION --- */}

//           {error && !loading && (
//              <div className="py-12 text-center text-red-500 bg-red-50 dark:bg-red-900/10 rounded-lg border border-red-100 dark:border-red-900/20 mt-4">
//                {error}
//              </div>
//           )}

//           {loading && (
//             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3 auto-rows-[180px] md:auto-rows-[240px]">
//               {Array.from({ length: 8 }).map((_, i) => (
//                 <div key={i} className={`rounded-md bg-zinc-200 dark:bg-zinc-800/80 animate-pulse ${getSpanClass(i)}`} />
//               ))}
//             </div>
//           )}

//           {!loading && !error && (
//             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3 auto-rows-[180px] md:auto-rows-[240px]">
//               {artworks.map((art, index) => (
//                 <div key={art.id} className={`flex flex-col gap-2.5 ${getSpanClass(index)}`}>
//                   <div 
//                     onClick={() => setSelectedArt(art)}
//                     className="group relative flex-1 w-full bg-zinc-100 dark:bg-zinc-900 rounded-md overflow-hidden cursor-pointer border border-zinc-200 dark:border-zinc-800 shadow-sm hover:border-zinc-300 dark:hover:border-zinc-700 transition-all"
//                   >
//                     {art.isVideo && art.coverImage ? (
//                       <video src={`${art.coverImage}#t=0.1`} preload="metadata" muted playsInline className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
//                     ) : art.coverImage ? (
//                       <img src={art.coverImage} alt={art.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
//                     ) : (
//                       <div className="w-full h-full flex items-center justify-center text-zinc-300 dark:text-zinc-700"><ImageIcon size={28} /></div>
//                     )}
                    
//                     <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors duration-300"></div>
                    
//                     {/* Multiple Items Indicator */}
//                     {art.mediaFiles?.length > 1 && (
//                       <div className="absolute top-2.5 right-2.5 bg-black/60 backdrop-blur-md text-white px-2 py-1 rounded-md text-[10px] font-bold shadow-sm z-10 flex items-center gap-1">
//                         <Copy size={10} /> {art.mediaFiles.length}
//                       </div>
//                     )}

//                     {art.isVideo && (
//                       <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
//                         <div className="bg-black/30 backdrop-blur-md border border-white/20 p-2.5 rounded-full text-white shadow-lg">
//                           <Play fill="currentColor" size={16} className="ml-0.5" />
//                         </div>
//                       </div>
//                     )}
                    
//                     <div className={`absolute top-2.5 left-2.5 z-10 px-2 py-1.5 rounded-md flex items-center gap-2 ${glassPanel}`}>
//                       <img src={art.author?.avatar || art.author?.profileImage || user?.profilePicture || user?.avatar || defaultAvatar} className="w-5 h-5 rounded-full object-cover border border-zinc-200 dark:border-zinc-600" alt="Artist" />
//                       <span className="text-[11px] font-bold tracking-tight text-zinc-900 dark:text-zinc-100 pr-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
//                         {art.author?.name || art.author?.username || user?.username || user?.name || "Anonymous"}
//                       </span>
//                     </div>
//                   </div>

//                   <div className="flex justify-between items-start px-1">
//                     <div className="min-w-0 pr-3">
//                       <h3 className="font-bold text-zinc-900 dark:text-zinc-100 text-[13px] md:text-sm truncate leading-tight" style={{ fontFamily: "'Quicksand', sans-serif" }}>
//                         {art.title || "Untitled"}
//                       </h3>
//                       <p className="text-zinc-500 dark:text-zinc-400 text-[11px] md:text-xs font-semibold mt-0.5 flex items-center gap-2">
//                         <span>Price: </span>{art.price}
//                       </p>
//                     </div>
//                     <button onClick={(e) => { e.stopPropagation(); addToCart(art); }} className="w-8 h-8 shrink-0 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:scale-105 active:scale-95 rounded-md flex items-center justify-center transition-transform shadow-sm">
//                       <ShoppingCart size={14} />
//                     </button>
//                   </div>
//                 </div>
//               ))}
              
//               {artworks.length === 0 && (
//                 <div className="col-span-full py-20 text-center text-zinc-500">
//                   No items currently for sale.
//                 </div>
//               )}
//             </div>
//           )}

//         </div>
//       </main>

//       {selectedArt && (
//         <StoreLightbox 
//           item={selectedArt} 
//           onClose={() => setSelectedArt(null)}
//           user={user}
//           addToCart={addToCart}
//           defaultAvatar={defaultAvatar}
//         />
//       )}
//     </div>
//   );
// }






import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { toast, Toaster } from 'sonner';
import {
  Search, ShoppingBag, X, Plus, Minus, Check, Trash2,
  ArrowRight, Copy, Play, Image as ImageIcon, RefreshCw, SearchX,
  ShoppingCart,
} from 'lucide-react';

import BrandLogo from '../../components/common/Logo';
import { fetchStoreComponents } from '../../service/media.service';
import { getProfileInfo } from '../../service/profile.service';
import StoreLightbox, { getArtist, getStock, parsePrice, displayPrice } from './Components/StoreLightbox';

const CART_KEY = 'doxtell-cart';
const CART_PAGE = '/cart';
const DEFAULT_AVATAR = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60';
const HERO_IMAGE = 'https://images.pexels.com/photos/34937966/pexels-photo-34937966.jpeg';

const CATEGORIES = ['All', 'Digital Art', 'Photography', 'UI Kits', '3D Models', 'Textures', 'Abstract'];
const SORTS = [
  { id: 'newest', label: 'Newest' },
  { id: 'low', label: 'Price: low to high' },
  { id: 'high', label: 'Price: high to low' },
];
const RATIOS = [4 / 5, 1, 3 / 4, 5 / 4, 2 / 3, 4 / 3];

const buttonBase = 'rounded-full px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400';
const mutedButton = 'bg-white text-zinc-600 ring-1 ring-inset ring-zinc-200 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300 dark:ring-zinc-800 dark:hover:bg-zinc-800';

const ArtCard = memo(function ArtCard({ art, index, inCart, user, onOpen, onToggleCart }) {
  const artist = getArtist(art, user, DEFAULT_AVATAR);
  const stock = getStock(art);
  const soldOut = stock !== null && stock <= 0;
  const ratio = art.width && art.height ? art.width / art.height : RATIOS[index % RATIOS.length];
  const mediaCount = art.mediaFiles?.length || 0;

  return (
    <article className="group mb-4 break-inside-avoid">
      <div className="relative overflow-hidden rounded-[18px] bg-zinc-100 dark:bg-zinc-900" style={{ aspectRatio: ratio }}>
        {art.isVideo && art.coverImage ? (
          <video src={`${art.coverImage}#t=0.1`} preload="metadata" muted playsInline className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]" />
        ) : art.coverImage ? (
          <img src={art.coverImage} alt={art.title || 'Artwork'} loading="lazy" decoding="async" className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035] ${soldOut ? 'opacity-60 grayscale' : ''}`} />
        ) : (
          <div className="absolute inset-0 grid place-items-center text-zinc-300 dark:text-zinc-700"><ImageIcon size={28} /></div>
        )}

        <button type="button" onClick={() => onOpen(art)} aria-label={`View ${art.title || 'artwork'}`} className="absolute inset-0 z-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none" />

        <div className="pointer-events-none absolute left-3 top-3 z-10 flex gap-1.5">
          {soldOut && <span className="rounded-full bg-zinc-950/75 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur">Sold out</span>}
          {mediaCount > 1 && <div className="flex items-center gap-1 rounded-full bg-zinc-950/65 px-2 py-1 text-[10px] text-white backdrop-blur"><Copy size={10} />{mediaCount}</div>}
          {art.isVideo && <span className="grid h-6 w-6 place-items-center rounded-full bg-zinc-950/65 text-white backdrop-blur"><Play size={10} fill="currentColor" /></span>}
        </div>

        {!soldOut && (
          <button type="button" onClick={() => onToggleCart(art)} aria-pressed={inCart} aria-label={inCart ? 'Remove from cart' : 'Add to cart'} className={`absolute right-3 top-3 z-10 grid h-7 w-7 place-items-center rounded-full shadow-sm backdrop-blur transition-all ${inCart ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950' : 'bg-white/95 text-zinc-700 hover:bg-white dark:bg-zinc-950/90 dark:text-white sm:opacity-0 sm:group-hover:opacity-100'}`}>
            {inCart ? <Check size={16} /> : <ShoppingCart size={16} />}
          </button>
        )}

        <div className="pointer-events-none absolute bottom-3 left-3 z-10 hidden max-w-[80%] items-center gap-2 rounded-full bg-white/90 py-1 pl-1 pr-3 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 sm:flex dark:bg-zinc-950/85">
          <img src={artist.avatar} alt="" className="h-5 w-5 rounded-full object-cover" />
          <span className="truncate text-[11px] font-medium text-zinc-900 dark:text-white">{artist.name}</span>
        </div>
      </div>

      <div className="mt-2.5 flex items-start justify-between gap-3 px-0.5">
        <div className="min-w-0">
          <h3 className="truncate text-[13px] font-semibold leading-tight text-zinc-900 dark:text-zinc-100">{art.title || 'Untitled'}</h3>
          <p className="mt-1 truncate text-xs text-zinc-500 dark:text-zinc-400">{artist.name}</p>
        </div>
        <span className="shrink-0 text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">{displayPrice(art.price)}</span>
      </div>
    </article>
  );
});

function CartDrawer({ isOpen, onClose, items, total, onRemove, onQuantity }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => event.key === 'Escape' && onClose();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[80]">
          <motion.button aria-label="Close cart" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 cursor-default bg-zinc-950/40 backdrop-blur-[2px]" />
          <motion.aside role="dialog" aria-modal="true" aria-label="Your cart" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 34, stiffness: 300 }} className="absolute inset-y-0 right-0 flex w-full flex-col bg-white shadow-2xl dark:bg-zinc-950 sm:w-[400px] sm:border-l sm:border-zinc-200 dark:sm:border-zinc-800">
            <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-4 dark:border-zinc-800">
              <h2 className="text-base font-semibold">Your cart <span className="ml-1.5 text-sm font-medium text-zinc-400">{items.length || ''}</span></h2>
              <button type="button" onClick={onClose} aria-label="Close cart" className="grid h-8 w-8 place-items-center rounded-full text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"><X size={18} /></button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-2 px-8 text-center">
                <ShoppingCart size={27} className="text-zinc-300 dark:text-zinc-600" />
                <p className="text-sm font-medium">Your cart is empty</p>
                <p className="text-xs text-zinc-500">Save the work you love, then contact its creator.</p>
                <button type="button" onClick={onClose} className="mt-3 rounded-full bg-zinc-900 px-4 py-2 text-xs font-semibold text-white dark:bg-white dark:text-zinc-900">Explore the collection</button>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-zinc-100 overflow-y-auto overscroll-contain px-5 dark:divide-zinc-800">
                  <AnimatePresence initial={false}>
                    {items.map((item) => {
                      const stock = getStock(item);
                      const artist = item.author?.name || item.author?.username;
                      return (
                        <motion.li key={item.id} layout="position" exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.16 }} className="flex gap-3 overflow-hidden py-3.5">
                          <img src={item.coverImage || item.image} alt="" className="h-16 w-16 shrink-0 rounded-xl bg-zinc-100 object-cover dark:bg-zinc-800" />
                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div>
                              <p className="truncate text-sm font-semibold">{item.title || 'Untitled'}</p>
                              <p className="truncate text-xs text-zinc-500">{artist ? `${artist} · ` : ''}{displayPrice(item.price)}</p>
                            </div>
                            {(stock === null || stock > 1) && (
                              <div className="mt-1.5 flex items-center gap-1">
                                <button type="button" onClick={() => onQuantity(item.id, item.quantity - 1)} aria-label="Decrease quantity" className="grid h-6 w-6 place-items-center rounded-full bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"><Minus size={12} /></button>
                                <span className="w-6 text-center text-xs font-semibold">{item.quantity}</span>
                                <button type="button" disabled={stock !== null && item.quantity >= stock} onClick={() => onQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity" className="grid h-6 w-6 place-items-center rounded-full bg-zinc-100 text-zinc-600 disabled:opacity-40 dark:bg-zinc-800 dark:text-zinc-300"><Plus size={12} /></button>
                              </div>
                            )}
                          </div>
                          <button type="button" onClick={() => onRemove(item.id)} aria-label={`Remove ${item.title || 'item'}`} className="grid h-8 w-8 shrink-0 place-items-center self-start rounded-full text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"><Trash2 size={15} /></button>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>
                <div className="border-t border-zinc-100 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 dark:border-zinc-800">
                  <div className="mb-1 flex items-center justify-between"><span className="text-sm text-zinc-500">Estimated total</span><span className="text-lg font-semibold">₹{total.toLocaleString('en-IN')}</span></div>
                  <p className="mb-4 text-xs leading-relaxed text-zinc-500">Payment and delivery are arranged directly with each creator. Nothing is charged here.</p>
                  <Link to={CART_PAGE} onClick={onClose} className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200">Review and contact creators <ArrowRight size={16} /></Link>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

export default function StorePage() {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);
  const [cartItems, setCartItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
    catch { return []; }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedArt, setSelectedArt] = useState(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('newest');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const searchRef = useRef(null);
  const cartRef = useRef(cartItems);
  cartRef.current = cartItems;

  const loadStore = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetchStoreComponents();
      const list = Array.isArray(response) ? response : response?.data ?? [];
      setArtworks(list.map((item) => ({ ...item, id: item.id || item._id })));
    } catch (err) {
      console.error('Failed to fetch store items:', err);
      setError(err.message || 'Failed to load the collection.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getProfileInfo().then(setUser).catch((err) => console.error('Failed to fetch user information:', err));
    loadStore();
  }, [loadStore]);

  useEffect(() => {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cartItems)); } catch { /* storage unavailable */ }
  }, [cartItems]);

  useEffect(() => {
    const onKeyDown = (event) => {
      const target = event.target;
      if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(target.tagName) && !target.isContentEditable) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const addToCart = useCallback((art) => {
    const stock = getStock(art);
    if (stock !== null && stock <= 0) return toast.error('This item is sold out');
    setCartItems((current) => {
      const existing = current.find((item) => item.id === art.id);
      if (!existing) return [...current, { ...art, quantity: 1 }];
      return current.map((item) => item.id === art.id ? { ...item, quantity: Math.min(item.quantity + 1, stock ?? Infinity) } : item);
    });
    toast.success('Added to cart', { action: { label: 'View cart', onClick: () => setCartOpen(true) } });
  }, []);

  const removeFromCart = useCallback((id) => {
    const removed = cartRef.current.find((item) => item.id === id);
    setCartItems((current) => current.filter((item) => item.id !== id));
    toast('Removed from cart', removed ? { action: { label: 'Undo', onClick: () => setCartItems((current) => [...current, removed]) } } : undefined);
  }, []);

  const updateQuantity = useCallback((id, quantity) => {
    if (quantity <= 0) return removeFromCart(id);
    setCartItems((current) => current.map((item) => {
      if (item.id !== id) return item;
      const stock = getStock(item);
      return { ...item, quantity: stock === null ? quantity : Math.min(quantity, stock) };
    }));
  }, [removeFromCart]);

  const toggleCart = useCallback((art) => {
    if (cartRef.current.some((item) => item.id === art.id)) removeFromCart(art.id);
    else addToCart(art);
  }, [addToCart, removeFromCart]);

  const cartIds = useMemo(() => new Set(cartItems.map((item) => item.id)), [cartItems]);
  const total = useMemo(() => cartItems.reduce((sum, item) => sum + parsePrice(item.price) * item.quantity, 0), [cartItems]);
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const cat = category.toLowerCase();
    return artworks.filter((art) => {
      const stock = getStock(art);
      if (onlyAvailable && stock !== null && stock <= 0) return false;
      if (category !== 'All' && String(art.category || '').toLowerCase() !== cat && !(art.tags || []).some((tag) => String(tag).toLowerCase() === cat)) return false;
      return !q || (art.title || '').toLowerCase().includes(q) ||
        (art.author?.name || art.author?.username || '').toLowerCase().includes(q) ||
        (art.tags || []).some((tag) => String(tag).toLowerCase().includes(q));
    }).sort(sort === 'low'
      ? (a, b) => parsePrice(a.price) - parsePrice(b.price)
      : sort === 'high'
        ? (a, b) => parsePrice(b.price) - parsePrice(a.price)
        : (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  }, [artworks, query, category, sort, onlyAvailable]);

  const isFiltering = Boolean(query.trim() || category !== 'All' || onlyAvailable);
  const resetFilters = () => { setQuery(''); setCategory('All'); setOnlyAvailable(false); };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#faf9f7] font-Quicksand text-zinc-900 selection:bg-zinc-200 dark:bg-zinc-950 dark:text-zinc-50">
        <Toaster position="top-center" richColors theme="system" />

        <nav className="sticky top-0 z-50 border-b border-zinc-200/70 bg-[#faf9f7]/90 backdrop-blur-md dark:border-zinc-900 dark:bg-zinc-950/90">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
            {/* Keep the mark and wordmark separate so the brand name remains visible. */}
            <Link to={'/'} className="flex items-center gap-2">
                <BrandLogo />
              <span className="text-[19px] font-Eagle font-semibold tracking-[-0.055em] text-zinc-950 dark:text-white">Doxtell</span>
            </Link >

            <button type="button" onClick={() => setCartOpen(true)} aria-label={`Open cart, ${cartItems.length} items`} className="relative grid h-10 w-10 place-items-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800">
              <ShoppingCart size={19} strokeWidth={1.7} />
              {cartItems.length > 0 && <span className="absolute right-0 top-0 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-zinc-900 px-1 text-[9px] font-semibold text-white dark:bg-white dark:text-zinc-900">{cartItems.length}</span>}
            </button>
          </div>
        </nav>

        <main className="mx-auto max-w-7xl px-2 pb-24 sm:px-6">
          {/* Editorial hero */}
          <header className="relative isolate mt-3 min-h-[270px] overflow-hidden rounded-[15px] bg-zinc-800 sm:mt-4 sm:min-h-[330px]">
            <img src={HERO_IMAGE} alt="" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
            <div className="relative flex min-h-[270px] max-w-2xl flex-col justify-end px-6 py-7 sm:min-h-[330px] sm:px-10 sm:py-10">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/70">The Doxtell collection</p>
              <h1 className="max-w-xl text-3xl font-medium leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl">A place for things<br className="hidden sm:block" /> worth creating.</h1>
              <p className="mt-3 max-w-md text-xs leading-relaxed text-white/75 sm:mt-4 sm:text-sm">Discover original work, thoughtful objects and digital creations from independent artists.</p>
              <div className="mt-5 flex items-center gap-2 text-[11px] text-white/70">
                <span className="h-px w-7 bg-white/60" />
                {loading ? 'Curating the collection' : `${artworks.length} works in the collection`}
              </div>
            </div>
          </header>

          {/* Search and filters */}
          <section className="mb-5 mt-8 flex flex-col gap-4 sm:mt-10">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">Explore</p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">Collected creativity</h2>
              </div>
              <div className="relative w-full sm:max-w-[320px]">
                <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input ref={searchRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search artists, works, ideas..." aria-label="Search the collection" className="h-11 w-full rounded-full border border-zinc-200 bg-white pl-10 pr-10 text-xs outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:focus:border-zinc-600" />
                {query ? <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"><X size={14} /></button> : <kbd className="absolute right-3.5 top-1/2 hidden -translate-y-1/2 text-[10px] text-zinc-400 sm:block">/</kbd>}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/80 pb-3 dark:border-zinc-800">
              <div className="flex max-w-full items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {CATEGORIES.map((item) => (
                  <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item} className={`${buttonBase} shrink-0 ${category === item ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900' : mutedButton}`}>{item}</button>
                ))}
              </div>
              {/* <div className="flex shrink-0 items-center gap-2">
                <button type="button" onClick={() => setOnlyAvailable((value) => !value)} aria-pressed={onlyAvailable} className={`${buttonBase} ${onlyAvailable ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900' : mutedButton}`}>{onlyAvailable && <Check size={12} className="mr-1 inline" />}Available</button>
                <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort collection" className="rounded-full border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-600 outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                  {SORTS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
                </select>
              </div> */}
            </div>
          </section>

          {!loading && !error && isFiltering && (
            <div className="mb-4 flex items-center justify-between text-xs text-zinc-500">
              <span>{results.length} {results.length === 1 ? 'result' : 'results'}</span>
              <button type="button" onClick={resetFilters} className="font-medium hover:text-zinc-900 dark:hover:text-white">Clear filters</button>
            </div>
          )}

          <section aria-live="polite">
            {loading ? (
              <div className="columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
                {Array.from({ length: 8 }).map((_, index) => <div key={index} style={{ aspectRatio: RATIOS[index % RATIOS.length] }} className="mb-4 break-inside-avoid animate-pulse rounded-[18px] bg-zinc-200/70 dark:bg-zinc-800/70" />)}
              </div>
            ) : error ? (
              <div className="flex flex-col items-center gap-3 py-20 text-center">
                <RefreshCw size={24} className="text-zinc-300 dark:text-zinc-600" />
                <p className="text-sm text-zinc-500">{error}</p>
                <button type="button" onClick={loadStore} className="rounded-full bg-zinc-900 px-4 py-2 text-xs font-semibold text-white dark:bg-white dark:text-zinc-900">Try again</button>
              </div>
            ) : results.length === 0 ? (
              <div className="flex flex-col items-center gap-2 py-20 text-center">
                <SearchX size={26} className="text-zinc-300 dark:text-zinc-600" />
                <p className="text-sm font-medium">{isFiltering ? 'No works found' : 'The collection is taking shape'}</p>
                <p className="max-w-xs text-xs text-zinc-500">{isFiltering ? 'Try a different search or clear your filters.' : 'New creations from the community will appear here.'}</p>
                {isFiltering && <button type="button" onClick={resetFilters} className="mt-2 text-xs font-semibold underline underline-offset-4">Clear filters</button>}
              </div>
            ) : (
              <div className="columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
                {results.map((art, index) => <ArtCard key={art.id} art={art} index={index} inCart={cartIds.has(art.id)} user={user} onOpen={setSelectedArt} onToggleCart={toggleCart} />)}
              </div>
            )}
          </section>
        </main>

        <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} items={cartItems} total={total} onRemove={removeFromCart} onQuantity={updateQuantity} />

        <AnimatePresence>
          {selectedArt && <StoreLightbox key={selectedArt.id} item={selectedArt} onClose={() => setSelectedArt(null)} user={user} defaultAvatar={DEFAULT_AVATAR} addToCart={addToCart} isInCart={cartIds.has(selectedArt.id)} onOpenCart={() => setCartOpen(true)} />}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
