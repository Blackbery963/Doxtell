// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { 
//   Search, ShoppingCart, X, ArrowRight, 
//   Heart, Share2, Bookmark, Eye, Send, ChevronLeft, ChevronRight, Trash2, Image as ImageIcon, Play
// } from 'lucide-react';
// import { toast, Toaster } from 'sonner';
// import Logo from '../../assets/Logo.jpeg';
// import { fetchStoreComponents } from '../../service/media.service';
// import { getProfileInfo } from '../../service/profile.service';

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
// `;

// // Dynamic bento grid sizes
// const getSpanClass = (index) => {
//   if (index % 7 === 0) return 'col-span-2 row-span-2';
//   if (index % 4 === 1) return 'row-span-2';
//   if (index % 6 === 3) return 'col-span-2 md:col-span-1'; 
//   return 'col-span-1 row-span-1';
// };

// export default function StorePage() {
//   const [isCartOpen, setIsCartOpen] = useState(false);
//   const [selectedArt, setSelectedArt] = useState(null);
//   const [cartItems, setCartItems] = useState([]);
//   const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
//   const [user, setUser] = useState(null);
  
//   // Real Data States
//   const [artworks, setArtworks] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Default fallback image if neither post nor user has an avatar
//   const defaultAvatar = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60";

//   // Fetching user profile info (Fixed: added empty dependency array [])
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
//   }, []); // <-- This empty array is crucial to prevent infinite loops

//   // Load cart from localStorage
//   useEffect(() => {
//     const savedCart = localStorage.getItem('painters-cart');
//     if (savedCart) {
//       try {
//         setCartItems(JSON.parse(savedCart));
//       } catch (e) {
//         console.error('Failed to parse cart:', e);
//       }
//     }
//   }, []);

//   // Save cart to localStorage
//   useEffect(() => {
//     localStorage.setItem('painters-cart', JSON.stringify(cartItems));
//   }, [cartItems]);

//   useEffect(() => {
//     if (window.innerWidth >= 1024) setIsCartOpen(true);
//   }, []);

//   // Fetch real data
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

//   // Hero slides data (Kept static as it's usually editorial/featured content)
//   const heroSlides = [
//     {
//       title: "Monochrome Mastery",
//       description: "Explore the latest collection of exclusive black, white, and zinc artworks.",
//       image: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&q=80&w=1200&grayscale"
//     },
//     {
//       title: "Charcoal Dreams",
//       description: "Deep shadows and stark contrasts captured in timeless pieces.",
//       image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&q=80&w=1200&grayscale"
//     },
//     {
//       title: "Digital Elegance",
//       description: "Where technology meets traditional artistry.",
//       image: "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?auto=format&fit=crop&q=80&w=1200&grayscale"
//     }
//   ];

//   const glassPanel = "bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-zinc-200/70 dark:border-zinc-700/60 shadow-sm";

//   // Cart Functions
//   const addToCart = (art) => {
//     const existingItem = cartItems.find(item => item.id === art.id);
//     if (existingItem) {
//       setCartItems(cartItems.map(item =>
//         item.id === art.id ? { ...item, quantity: item.quantity + 1 } : item
//       ));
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
//     if (newQuantity <= 0) {
//       removeFromCart(artId);
//     } else {
//       setCartItems(cartItems.map(item =>
//         item.id === artId ? { ...item, quantity: newQuantity } : item
//       ));
//     }
//   };

//   const total = cartItems.reduce((sum, item) => {
//     if (!item.price) return sum;
//     const priceNum = parseInt(item.price.replace(/[^0-9]/g, '')) || 0;
//     return sum + (priceNum * item.quantity);
//   }, 0);

//   const nextSlide = () => setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
//   const prevSlide = () => setCurrentHeroSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

//   return (
//     <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-sans overflow-x-hidden transition-colors duration-300">
//       <Toaster position="top-center" richColors theme="system"/>
//       <style>{animationStyles}</style>

//       {/* Navigation Bar */}
//       <nav className="fixed top-0 z-40 w-full backdrop-blur-xl bg-white/80 dark:bg-zinc-950/80 border-b border-zinc-200 dark:border-zinc-800 px-4 md:px-6 py-3 flex items-center justify-between">
//         <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
//           <Link to={'/'} className="flex items-center gap-3">
//             <div className="w-8 h-8 bg-zinc-900 dark:bg-zinc-100 rounded-lg overflow-hidden flex items-center justify-center">
//               <img src={Logo} alt="" />
//             </div>
//             <span className="font-extrabold text-lg tracking-tight hidden sm:block font-Eagle">
//               Painters' Diary
//             </span>
//           </Link>
          
//           <div className="flex items-center gap-4 md:gap-6">
//             <button className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
//               <Search size={20} strokeWidth={2} />
//             </button>
//             <button 
//               onClick={() => setIsCartOpen(!isCartOpen)}
//               className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors relative"
//             >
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
//       <div 
//         className={`fixed inset-y-0 right-0 z-40 w-full sm:w-80 backdrop-blur-2xl bg-white/90 dark:bg-zinc-950/90 border-l border-zinc-200 dark:border-zinc-800 shadow-2xl transform transition-transform duration-300 ease-in-out ${
//           isCartOpen ? 'translate-x-0' : 'translate-x-full'
//         }`}
//       >
//         <div className="h-full flex flex-col pt-16 md:pt-20 px-5 pb-5">
//           <div className="flex items-center justify-between mb-6">
//             <h2 className="text-base font-bold" style={{ fontFamily: "'Quicksand', sans-serif" }}>Your Cart</h2>
//             <button onClick={() => setIsCartOpen(false)} className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white">
//               <X size={20} />
//             </button>
//           </div>
          
//           {cartItems.length === 0 ? (
//             <div className="flex-1 flex flex-col items-center justify-center text-center">
//               <div className="w-16 h-16 rounded-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center mb-4">
//                 <ShoppingCart size={32} className="text-zinc-400" />
//               </div>
//               <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">Your cart is empty</h3>
//               <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">Add some artwork to get started</p>
//               <button 
//                 onClick={() => setIsCartOpen(false)}
//                 className="px-5 py-2 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-semibold hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
//               >
//                 Continue Shopping
//               </button>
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
//                     <button onClick={() => removeFromCart(item.id)} className="flex-shrink-0 p-2 text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors opacity-0 group-hover:opacity-100">
//                       <Trash2 size={16} />
//                     </button>
//                   </div>
//                 ))}
//               </div>

//               <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
//                 <div className="space-y-2 mb-4">
//                   <div className="flex justify-between text-sm">
//                     <span className="text-zinc-600 dark:text-zinc-400">Subtotal</span>
//                     <span className="font-semibold text-zinc-900 dark:text-white">₹{total.toLocaleString()}</span>
//                   </div>
//                   <div className="flex justify-between text-sm">
//                     <span className="text-zinc-600 dark:text-zinc-400">Shipping</span>
//                     <span className="font-semibold text-zinc-900 dark:text-white">₹200</span>
//                   </div>
//                   <div className="h-px bg-zinc-200 dark:bg-zinc-800 my-2" />
//                   <div className="flex justify-between">
//                     <span className="font-bold text-zinc-900 dark:text-white">Total</span>
//                     <span className="font-bold text-zinc-900 dark:text-white">₹{(total + 200).toLocaleString()}</span>
//                   </div>
//                 </div>
//                 <button className="w-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 py-3 rounded-lg text-sm font-bold shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2">
//                   Checkout <ArrowRight size={16} />
//                 </button>
//               </div>
//             </>
//           )}
//         </div>
//       </div>

//       {/* Main Content Area */}
//       <main className={`transition-all duration-300 ease-in-out ${isCartOpen ? 'lg:pr-80' : ''}`}>
//         <div className="max-w-7xl mx-auto px-1 sm:px-6 py-6 mt-12">
          
//           {/* Hero Slider Section */}
//           <div className="relative h-48 md:h-64 w-full bg-zinc-900 rounded-lg mb-8 overflow-hidden flex items-center shadow-lg group">
//             {heroSlides.map((slide, idx) => (
//               <div key={idx} className={`hero-image-layer absolute inset-0 will-change-opacity ${idx === currentHeroSlide ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
//                 <img src={slide.image} alt={slide.title} className="absolute inset-0 w-full h-full object-cover opacity-40 dark:opacity-30 mix-blend-overlay" />
//               </div>
//             ))}
//             <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/95 to-transparent dark:from-zinc-950/95 pointer-events-none"></div>
//             <div className="relative z-10 px-4 sm:px-6 md:px-10 max-w-lg w-full">
//               <div className="hero-content space-y-2 md:space-y-3 will-change-transform">
//                 <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white leading-tight" style={{ fontFamily: "'Quicksand', sans-serif" }} key={`title-${currentHeroSlide}`}>
//                   {heroSlides[currentHeroSlide].title}
//                 </h1>
//                 <p className="text-zinc-300 text-xs sm:text-sm md:text-base font-medium leading-relaxed" style={{ fontFamily: "'Playfair Display', serif" }} key={`desc-${currentHeroSlide}`}>
//                   {heroSlides[currentHeroSlide].description}
//                 </p>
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

//           {/* Error Message */}
//           {error && !loading && (
//              <div className="py-12 text-center text-red-500 bg-red-50 dark:bg-red-900/10 rounded-lg border border-red-100 dark:border-red-900/20">
//                {error}
//              </div>
//           )}

//           {/* Loading Skeleton */}
//           {loading && (
//             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3 auto-rows-[180px] md:auto-rows-[240px]">
//               {Array.from({ length: 8 }).map((_, i) => (
//                 <div key={i} className={`rounded-md bg-zinc-200 dark:bg-zinc-800/80 animate-pulse ${getSpanClass(i)}`} />
//               ))}
//             </div>
//           )}

//           {/* Real Data Bento Grid */}
//           {!loading && !error && (
//             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3 auto-rows-[180px] md:auto-rows-[240px]">
//               {artworks.map((art, index) => (
//                 <div key={art.id} className={`flex flex-col gap-2.5 ${getSpanClass(index)}`}>
                  
//                   {/* Image Block */}
//                   <div 
//                     onClick={() => setSelectedArt(art)}
//                     className="group relative flex-1 w-full bg-zinc-100 dark:bg-zinc-900 rounded-md overflow-hidden cursor-pointer border border-zinc-200 dark:border-zinc-800 shadow-sm hover:border-zinc-300 dark:hover:border-zinc-700 transition-all"
//                   >
//                     {art.isVideo && art.coverImage ? (
//                       <video src={`${art.coverImage}#t=0.1`} preload="metadata" muted playsInline className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
//                     ) : art.coverImage ? (
//                       <img src={art.coverImage} alt={art.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
//                     ) : (
//                       <div className="w-full h-full flex items-center justify-center text-zinc-300 dark:text-zinc-700">
//                         <ImageIcon size={28} />
//                       </div>
//                     )}
                    
//                     <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors duration-300"></div>
                    
//                     {/* Video Icon Overlay */}
//                     {art.isVideo && (
//                       <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
//                         <div className="bg-black/30 backdrop-blur-md border border-white/20 p-2.5 rounded-full text-white shadow-lg">
//                           <Play fill="currentColor" size={16} className="ml-0.5" />
//                         </div>
//                       </div>
//                     )}
                    
//                     {/* Artist Info - Uses real user fallback */}
//                     <div className={`absolute top-2.5 left-2.5 z-10 px-2 py-1.5 rounded-md flex items-center gap-2 ${glassPanel}`}>
//                       <img 
//                         src={art.author?.avatar || art.author?.profileImage || user?.profilePicture || user?.avatar || defaultAvatar} 
//                         className="w-5 h-5 rounded-full object-cover border border-zinc-200 dark:border-zinc-600" 
//                         alt="Artist" 
//                       />
//                       <span className="text-[11px] font-bold tracking-tight text-zinc-900 dark:text-zinc-100 pr-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
//                         {art.author?.name || art.author?.username || user?.username || user?.name || "Anonymous"}
//                       </span>
//                     </div>
//                   </div>

//                   {/* Details Section */}
//                   <div className="flex justify-between items-start px-1">
//                     <div className="min-w-0 pr-3">
//                       <h3 className="font-bold text-zinc-900 dark:text-zinc-100 text-[13px] md:text-sm truncate leading-tight" style={{ fontFamily: "'Quicksand', sans-serif" }}>
//                         {art.title || "Untitled"}
//                       </h3>
//                       <p className="text-zinc-500 dark:text-zinc-400 text-[11px] md:text-xs font-semibold mt-0.5 flex items-center gap-2">
//                         <span>Price: </span>{art.price}
//                       </p>
//                     </div>
//                     <button 
//                       onClick={(e) => { e.stopPropagation(); addToCart(art); }}
//                       className="w-8 h-8 shrink-0 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:scale-105 active:scale-95 rounded-md flex items-center justify-center transition-transform shadow-sm"
//                     >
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

//       {/* Lightbox Modal */}
//       {selectedArt && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-hidden">
//           <div className="absolute inset-0 bg-zinc-900/80 backdrop-blur-sm transition-opacity" onClick={() => setSelectedArt(null)}></div>
          
//           <div className="relative z-10 w-full max-w-5xl bg-white dark:bg-zinc-950 rounded-2xl shadow-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row h-[90vh] md:h-[80vh] max-h-[850px]">
//             <button onClick={() => setSelectedArt(null)} className="md:hidden absolute top-3 right-3 z-50 w-8 h-8 flex items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md hover:bg-black/60 transition-colors">
//               <X size={18} />
//             </button>

//             {/* Left: Image Viewer */}
//             <div className="relative w-full md:w-3/5 bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800 h-[45%] md:h-full overflow-hidden">
//                {selectedArt.isVideo && selectedArt.coverImage ? (
//                   <video src={selectedArt.coverImage} controls autoPlay className="w-full h-full object-contain" />
//                 ) : selectedArt.coverImage ? (
//                   <img src={selectedArt.coverImage} alt={selectedArt.title} className="w-full h-full object-cover md:object-contain" />
//                 ) : (
//                   <ImageIcon size={64} className="text-zinc-300" />
//                 )}
//             </div>

//             {/* Right: Details */}
//             <div className="w-full md:w-2/5 flex flex-col bg-white dark:bg-zinc-950 h-[55%] md:h-full">
//               <div className="flex items-center justify-between p-4 border-b border-zinc-100 dark:border-zinc-800/60 shrink-0">
//                 <div className="flex items-center gap-3">
//                   {/* Uses real user fallback */}
//                   <img src={selectedArt.author?.avatar || selectedArt.author?.profileImage || user?.profilePicture || user?.avatar || defaultAvatar} alt="Artist" className="w-9 h-9 rounded-full object-cover border border-zinc-200 dark:border-zinc-700" />
//                   <div className="flex flex-col leading-tight">
//                     <span className="text-[13.5px] font-bold text-zinc-900 dark:text-zinc-100" style={{ fontFamily: "'Quicksand', sans-serif" }}>
//                       {selectedArt.author?.name || selectedArt.author?.username || user?.username || user?.name || "Anonymous"}
//                     </span>
//                     <span className="text-[11px] italic text-zinc-500 font-Playfair">
//                       {selectedArt.tags?.[0] || 'Mixed Media'}
//                     </span>
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <button className="text-[12.5px] font-bold text-zinc-900 dark:text-white hover:text-zinc-600 dark:hover:text-zinc-400 transition-colors" style={{ fontFamily: "'Quicksand', sans-serif" }}>Follow</button>
//                   <span className="w-px h-3 bg-zinc-200 dark:bg-zinc-700" />
//                   <button onClick={() => setSelectedArt(null)} className="hidden md:flex text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
//                     <X size={20} strokeWidth={1.5} />
//                   </button>
//                 </div>
//               </div>

//               <div className="flex-1 overflow-y-auto p-5 no-scrollbar">
//                 <div className="flex items-start justify-between gap-3 mb-4">
//                   <div>
//                     <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 leading-snug tracking-tight" style={{ fontFamily: "'Quicksand', sans-serif" }}>
//                       {selectedArt.title || "Untitled"}
//                     </h2>
//                     <p className="text-lg font-bold text-zinc-500 dark:text-zinc-400 mt-0.5">{selectedArt.price}</p>
//                   </div>
//                   <div className="flex items-center gap-1">
//                     <button className="flex items-center gap-1.5 p-2 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors group">
//                       <Heart size={18} strokeWidth={1.5} className="text-zinc-400 group-hover:text-[#b06060]" />
//                     </button>
//                     <button className="p-2 rounded-lg text-zinc-400 hover:text-zinc-900 hover:bg-zinc-50 dark:hover:text-white dark:hover:bg-zinc-900 transition-colors">
//                       <Share2 size={18} strokeWidth={1.5} />
//                     </button>
//                     <button className="p-2 rounded-lg text-zinc-400 hover:text-zinc-900 hover:bg-zinc-50 dark:hover:text-white dark:hover:bg-zinc-900 transition-colors">
//                       <Bookmark size={18} strokeWidth={1.5} />
//                     </button>
//                   </div>
//                 </div>

//                 <p className="text-zinc-600 dark:text-zinc-400 text-[13.5px] leading-relaxed mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>
//                   {selectedArt.description || "No description provided."}
//                 </p>

//                 <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
//                   <div className="flex flex-wrap gap-1.5">
//                     {selectedArt.tags?.map((tag) => (
//                       <span key={tag} className="text-zinc-400 dark:text-zinc-500 text-[11px] font-bold tracking-wide" style={{ fontFamily: "'Quicksand', sans-serif" }}>
//                         #{tag}
//                       </span>
//                     ))}
//                   </div>
//                   <div className="flex items-center gap-1.5 text-zinc-400">
//                     <Eye size={14} strokeWidth={1.5} />
//                     <span className="text-xs font-bold" style={{ fontFamily: "'Quicksand', sans-serif" }}>
//                       {(selectedArt.viewsCount || 0).toLocaleString()}
//                     </span>
//                   </div>
//                 </div>
                
//                 <div className="flex items-center gap-2 mb-4">
//                   <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider" style={{ fontFamily: "'Quicksand', sans-serif" }}>Comments</span>
//                   <div className="flex-1 h-px bg-zinc-100 dark:bg-zinc-800/60"></div>
//                 </div>
//                 {/* Comments Placeholder */}
//                 <div className="text-sm text-zinc-400 italic">No comments yet.</div>
//               </div>

//               <div className="p-4 border-t border-zinc-100 dark:border-zinc-800/60 shrink-0 bg-white/50 dark:bg-zinc-950/50 backdrop-blur-md">
//                 <div className="flex flex-col gap-3">
//                   <div className="flex items-center gap-2.5 bg-zinc-50 dark:bg-zinc-900/50 px-3 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800">
//                     {/* The "You" comment avatar uses the logged in user's profile image */}
//                     <img 
//                       src={user?.profilePicture || user?.avatar || defaultAvatar} 
//                       className="w-6 h-6 rounded-full object-cover" 
//                       alt="You" 
//                     />
//                     <input type="text" placeholder="Leave a quiet thought…" className="flex-1 bg-transparent border-none outline-none text-[13px] italic text-zinc-600 dark:text-zinc-300 placeholder:text-zinc-400" style={{ fontFamily: "'Playfair Display', serif" }} />
//                     <button className="text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"><Send size={14} /></button>
//                   </div>
                  
//                   <button onClick={() => { addToCart(selectedArt); setSelectedArt(null); }} className="w-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 py-3 rounded-lg text-sm font-bold shadow-sm hover:shadow-md hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2">
//                     Add to Cart <ShoppingCart size={16} />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, ShoppingCart, X, ArrowRight, 
  ChevronLeft, ChevronRight, Trash2, Image as ImageIcon, Play, Copy
} from 'lucide-react';
import { toast, Toaster } from 'sonner';
import Logo from '../../assets/Logo.jpeg';
import { fetchStoreComponents } from '../../service/media.service';
import { getProfileInfo } from '../../service/profile.service';
import StoreLightbox from './Components/StoreLightbox';

// ─── Smooth Animation Styles ───────────────────────────────────────────────
const animationStyles = `
  @supports (animation: smooth) {
    * { scroll-behavior: smooth; }
  }
  .will-change-opacity { will-change: opacity; }
  .will-change-transform { will-change: transform; }
  .hero-image-layer { transition: opacity 1000ms cubic-bezier(0.4, 0, 0.2, 1) !important; }
  .indicator-dot { transition: all 500ms cubic-bezier(0.4, 0, 0.2, 1) !important; }
  .hero-content { animation: fadeIn 800ms cubic-bezier(0.4, 0, 0.2, 1) forwards; }
  @keyframes fadeIn {
    from { opacity: 0.95; }
    to { opacity: 1; }
  }
`;

const getSpanClass = (index) => {
  if (index % 7 === 0) return 'col-span-2 row-span-2';
  if (index % 4 === 1) return 'row-span-2';
  if (index % 6 === 3) return 'col-span-2 md:col-span-1'; 
  return 'col-span-1 row-span-1';
};

export default function StorePage() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedArt, setSelectedArt] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [user, setUser] = useState(null);
  
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const defaultAvatar = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60";

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await getProfileInfo();
        setUser(data);
      } catch (error) {
        console.error("Failed to fetch user information.", error);
      }
    };
    fetchUserData();
  }, []);

  useEffect(() => {
    const savedCart = localStorage.getItem('painters-cart');
    if (savedCart) setCartItems(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    localStorage.setItem('painters-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    if (window.innerWidth >= 1024) setIsCartOpen(true);
  }, []);

  useEffect(() => {
    const fetchStoreItems = async () => {
      try {
        setLoading(true);
        const data = await fetchStoreComponents();
        setArtworks(data);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch store items:", err);
        setError(err.message || "Failed to load store inventory.");
      } finally {
        setLoading(false);
      }
    };
    fetchStoreItems();
  }, []);

  const heroSlides = [
    { title: "Monochrome Mastery", description: "Explore the latest collection of exclusive black, white, and zinc artworks.", image: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&q=80&w=1200&grayscale" },
    { title: "Charcoal Dreams", description: "Deep shadows and stark contrasts captured in timeless pieces.", image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&q=80&w=1200&grayscale" },
    { title: "Digital Elegance", description: "Where technology meets traditional artistry.", image: "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?auto=format&fit=crop&q=80&w=1200&grayscale" }
  ];

  const glassPanel = "bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-zinc-200/70 dark:border-zinc-700/60 shadow-sm";

  const addToCart = (art) => {
    const existingItem = cartItems.find(item => item.id === art.id);
    if (existingItem) {
      setCartItems(cartItems.map(item => item.id === art.id ? { ...item, quantity: item.quantity + 1 } : item));
      toast.success("Quantity updated");
    } else {
      setCartItems([...cartItems, { ...art, quantity: 1 }]);
      toast.success("Added to cart");
    }
  };

  const removeFromCart = (artId) => {
    setCartItems(cartItems.filter(item => item.id !== artId));
    toast("Item removed from cart");
  };

  const updateQuantity = (artId, newQuantity) => {
    if (newQuantity <= 0) removeFromCart(artId);
    else setCartItems(cartItems.map(item => item.id === artId ? { ...item, quantity: newQuantity } : item));
  };

  const total = cartItems.reduce((sum, item) => {
    if (!item.price) return sum;
    const priceNum = parseInt(item.price.replace(/[^0-9]/g, '')) || 0;
    return sum + (priceNum * item.quantity);
  }, 0);

  const nextSlide = () => setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentHeroSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  // If a user clicks an item, we hide the main body scroll to simulate the immersive full-screen experience
  useEffect(() => {
    if (selectedArt) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedArt]);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-sans overflow-x-hidden transition-colors duration-300">
      <Toaster position="top-center" richColors theme="system"/>
      <style>{animationStyles}</style>

      {/* Navigation Bar */}
      <nav className="fixed top-0 z-40 w-full backdrop-blur-xl bg-white/80 dark:bg-zinc-950/80 border-b border-zinc-200 dark:border-zinc-800 px-4 md:px-6 py-3 flex items-center justify-between">
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
          <Link to={'/'} className="flex items-center gap-3">
            <div className="w-8 h-8 bg-zinc-900 dark:bg-zinc-100 rounded-lg overflow-hidden flex items-center justify-center">
              <img src={Logo} alt="Logo" />
            </div>
            <span className="font-extrabold text-lg tracking-tight hidden sm:block font-Eagle">
              Painters' Diary
            </span>
          </Link>
          <div className="flex items-center gap-4 md:gap-6">
            <button className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
              <Search size={20} strokeWidth={2} />
            </button>
            <button onClick={() => setIsCartOpen(!isCartOpen)} className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors relative">
              <ShoppingCart size={20} strokeWidth={2} />
              {cartItems.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Cart Sidebar */}
      <div className={`fixed inset-y-0 right-0 z-40 w-full sm:w-80 backdrop-blur-2xl bg-white/90 dark:bg-zinc-950/90 border-l border-zinc-200 dark:border-zinc-800 shadow-2xl transform transition-transform duration-300 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="h-full flex flex-col pt-16 md:pt-20 px-5 pb-5">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-base font-bold" style={{ fontFamily: "'Quicksand', sans-serif" }}>Your Cart</h2>
            <button onClick={() => setIsCartOpen(false)} className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"><X size={20} /></button>
          </div>
          
          {cartItems.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center mb-4"><ShoppingCart size={32} className="text-zinc-400" /></div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">Your cart is empty</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">Add some artwork to get started</p>
              <button onClick={() => setIsCartOpen(false)} className="px-5 py-2 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-semibold hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors">Continue Shopping</button>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto space-y-3 mb-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-3 p-3 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg group">
                    <img src={item.coverImage || item.image} alt={item.title} className="w-16 h-16 object-cover rounded-md flex-shrink-0" />
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <span className="text-sm font-semibold text-zinc-900 dark:text-white truncate block" style={{ fontFamily: "'Quicksand', sans-serif" }}>{item.title}</span>
                        <span className="text-xs text-zinc-500 dark:text-zinc-400">{item.price}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 rounded-md bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 flex items-center justify-center text-xs font-bold hover:bg-zinc-300 dark:hover:bg-zinc-700">−</button>
                        <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 w-6 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 rounded-md bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 flex items-center justify-center text-xs font-bold hover:bg-zinc-300 dark:hover:bg-zinc-700">+</button>
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="flex-shrink-0 p-2 text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors opacity-0 group-hover:opacity-100"><Trash2 size={16} /></button>
                  </div>
                ))}
              </div>
              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm"><span className="text-zinc-600 dark:text-zinc-400">Subtotal</span><span className="font-semibold text-zinc-900 dark:text-white">₹{total.toLocaleString()}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-zinc-600 dark:text-zinc-400">Shipping</span><span className="font-semibold text-zinc-900 dark:text-white">₹200</span></div>
                  <div className="h-px bg-zinc-200 dark:bg-zinc-800 my-2" />
                  <div className="flex justify-between"><span className="font-bold text-zinc-900 dark:text-white">Total</span><span className="font-bold text-zinc-900 dark:text-white">₹{(total + 200).toLocaleString()}</span></div>
                </div>
                <button className="w-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 py-3 rounded-lg text-sm font-bold shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2">Checkout <ArrowRight size={16} /></button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <main className={`transition-all duration-300 ease-in-out ${isCartOpen ? 'lg:pr-80' : ''}`}>
        <div className="max-w-7xl mx-auto px-1 sm:px-6 py-6 mt-12">
          
          <div className="relative h-48 md:h-64 w-full bg-zinc-900 rounded-lg mb-8 overflow-hidden flex items-center shadow-lg group">
            {heroSlides.map((slide, idx) => (
              <div key={idx} className={`hero-image-layer absolute inset-0 will-change-opacity ${idx === currentHeroSlide ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
                <img src={slide.image} alt={slide.title} className="absolute inset-0 w-full h-full object-cover opacity-40 dark:opacity-30 mix-blend-overlay" />
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/95 to-transparent dark:from-zinc-950/95 pointer-events-none"></div>
            <div className="relative z-10 px-4 sm:px-6 md:px-10 max-w-lg w-full">
              <div className="hero-content space-y-2 md:space-y-3 will-change-transform">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white leading-tight" style={{ fontFamily: "'Quicksand', sans-serif" }} key={`title-${currentHeroSlide}`}>{heroSlides[currentHeroSlide].title}</h1>
                <p className="text-zinc-300 text-xs sm:text-sm md:text-base font-medium leading-relaxed" style={{ fontFamily: "'Playfair Display', serif" }} key={`desc-${currentHeroSlide}`}>{heroSlides[currentHeroSlide].description}</p>
              </div>
            </div>
            <div className="absolute bottom-4 right-4 z-30 flex items-center gap-2">
              <button onClick={prevSlide} className="p-1 rounded-full bg-white/20 hover:bg-white/40 active:scale-95 text-white backdrop-blur-md transition-all duration-200"><ChevronLeft size={18} strokeWidth={2.5} /></button>
              <button onClick={nextSlide} className="p-1 rounded-full bg-white/20 hover:bg-white/40 active:scale-95 text-white backdrop-blur-md transition-all duration-200"><ChevronRight size={18} strokeWidth={2.5} /></button>
            </div>
            <div className="absolute bottom-3 sm:bottom-4 left-4 sm:left-6 z-30 flex items-center gap-1.5">
              {heroSlides.map((_, idx) => (
                <button key={idx} onClick={() => setCurrentHeroSlide(idx)} className={`indicator-dot rounded-full will-change-transform ${idx === currentHeroSlide ? 'bg-white h-1.5 w-6 md:w-7' : 'bg-white/50 h-1.5 w-1.5 hover:bg-white/70'}`} />
              ))}
            </div>
          </div>

          {error && !loading && (
             <div className="py-12 text-center text-red-500 bg-red-50 dark:bg-red-900/10 rounded-lg border border-red-100 dark:border-red-900/20">
               {error}
             </div>
          )}

          {loading && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3 auto-rows-[180px] md:auto-rows-[240px]">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className={`rounded-md bg-zinc-200 dark:bg-zinc-800/80 animate-pulse ${getSpanClass(i)}`} />
              ))}
            </div>
          )}

          {!loading && !error && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3 auto-rows-[180px] md:auto-rows-[240px]">
              {artworks.map((art, index) => (
                <div key={art.id} className={`flex flex-col gap-2.5 ${getSpanClass(index)}`}>
                  <div 
                    onClick={() => setSelectedArt(art)}
                    className="group relative flex-1 w-full bg-zinc-100 dark:bg-zinc-900 rounded-md overflow-hidden cursor-pointer border border-zinc-200 dark:border-zinc-800 shadow-sm hover:border-zinc-300 dark:hover:border-zinc-700 transition-all"
                  >
                    {art.isVideo && art.coverImage ? (
                      <video src={`${art.coverImage}#t=0.1`} preload="metadata" muted playsInline className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                    ) : art.coverImage ? (
                      <img src={art.coverImage} alt={art.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-300 dark:text-zinc-700"><ImageIcon size={28} /></div>
                    )}
                    
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors duration-300"></div>
                    
                    {/* Multiple Items Indicator */}
                    {art.mediaFiles?.length > 1 && (
                      <div className="absolute top-2.5 right-2.5 bg-black/60 backdrop-blur-md text-white px-2 py-1 rounded-md text-[10px] font-bold shadow-sm z-10 flex items-center gap-1">
                        <Copy size={10} /> {art.mediaFiles.length}
                      </div>
                    )}

                    {art.isVideo && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                        <div className="bg-black/30 backdrop-blur-md border border-white/20 p-2.5 rounded-full text-white shadow-lg">
                          <Play fill="currentColor" size={16} className="ml-0.5" />
                        </div>
                      </div>
                    )}
                    
                    <div className={`absolute top-2.5 left-2.5 z-10 px-2 py-1.5 rounded-md flex items-center gap-2 ${glassPanel}`}>
                      <img src={art.author?.avatar || art.author?.profileImage || user?.profilePicture || user?.avatar || defaultAvatar} className="w-5 h-5 rounded-full object-cover border border-zinc-200 dark:border-zinc-600" alt="Artist" />
                      <span className="text-[11px] font-bold tracking-tight text-zinc-900 dark:text-zinc-100 pr-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                        {art.author?.name || art.author?.username || user?.username || user?.name || "Anonymous"}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-start px-1">
                    <div className="min-w-0 pr-3">
                      <h3 className="font-bold text-zinc-900 dark:text-zinc-100 text-[13px] md:text-sm truncate leading-tight" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                        {art.title || "Untitled"}
                      </h3>
                      <p className="text-zinc-500 dark:text-zinc-400 text-[11px] md:text-xs font-semibold mt-0.5 flex items-center gap-2">
                        <span>Price: </span>{art.price}
                      </p>
                    </div>
                    <button onClick={(e) => { e.stopPropagation(); addToCart(art); }} className="w-8 h-8 shrink-0 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:scale-105 active:scale-95 rounded-md flex items-center justify-center transition-transform shadow-sm">
                      <ShoppingCart size={14} />
                    </button>
                  </div>
                </div>
              ))}
              
              {artworks.length === 0 && (
                <div className="col-span-full py-20 text-center text-zinc-500">
                  No items currently for sale.
                </div>
              )}
            </div>
          )}

        </div>
      </main>

      {/* New Immersive Full Screen Lightbox */}
      {selectedArt && (
        <StoreLightbox 
          item={selectedArt} 
          onClose={() => setSelectedArt(null)}
          user={user}
          addToCart={addToCart}
          defaultAvatar={defaultAvatar}
        />
      )}
    </div>
  );
}