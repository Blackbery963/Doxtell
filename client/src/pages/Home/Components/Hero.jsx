// // // import React, { useState, useEffect, useMemo } from "react";
// // // import { motion } from "framer-motion";
// // // import { getProfileInfo } from "../../../service/profile.service";

// // // // --- STATIC DATA ---
// // // // Replaced Pexels API with high-quality static fallbacks
// // // const FALLBACK_IMAGES = [
// // //   "https://images.pexels.com/photos/38081889/pexels-photo-38081889.jpeg",
// // //   // "https://images.pexels.com/photos/20529231/pexels-photo-20529231.jpeg",
// // //   "https://images.pexels.com/photos/37600945/pexels-photo-37600945.jpeg",
// // //   // "https://images.pexels.com/photos/16398269/pexels-photo-16398269.jpeg",
// // //   "https://images.pexels.com/photos/30547616/pexels-photo-30547616.jpeg",
// // //   // "https://images.pexels.com/photos/31470977/pexels-photo-31470977.jpeg",
// // //   "https://images.pexels.com/photos/20557630/pexels-photo-20557630.jpeg",
// // //   // "https://images.pexels.com/photos/12113243/pexels-photo-12113243.jpeg",
// // //   "https://images.pexels.com/photos/2801312/pexels-photo-2801312.jpeg",
// // //   "https://images.pexels.com/photos/5802141/pexels-photo-5802141.jpeg",
// // //   // "https://images.pexels.com/photos/13518528/pexels-photo-13518528.jpeg",

// // // ];

// // // // --- MOCK STATE ---
// // // // Change these to test different UI states
// // // const IS_AUTHENTICATED = false; 
// // // const MOCK_USER_NAME = "Artist"; 

// // // // --- LOGIC: Dynamic Greetings ---
// // // const getGreeting = (name) => {
// // //   const hour = new Date().getHours();
// // //   let timeMsg = "Good morning";
// // //   if (hour >= 12 && hour < 17) timeMsg = "Good afternoon";
// // //   else if (hour >= 17) timeMsg = "Good evening";

// // //   const templates = [
// // //     `${timeMsg}, ${name}`,
// // //     `Welcome back, ${name}`,
// // //     `Ready to create, ${name}?`,
// // //     `Great to see you, ${name}`,
// // //     `${timeMsg}, let's design something new`,
// // //   ];

// // //   const randomIndex = Math.floor(Math.random() * templates.length);
// // //   return templates[randomIndex];
// // // };

// // // // --- COMPONENTS ---
// // // const InfiniteMarquee = ({ images, direction = "left", speed = 40 }) => {
// // //   const marqueeContent = useMemo(() => [...images, ...images, ...images, ...images], [images]);

// // //   return (
// // //     <div className="flex w-full overflow-hidden select-none pointer-events-none">
// // //       <motion.div
// // //         className="flex gap-4 min-w-full shrink-0" 
// // //         initial={{ x: direction === "left" ? "0%" : "-50%" }}
// // //         animate={{ x: direction === "left" ? "-50%" : "0%" }}
// // //         transition={{
// // //           duration: speed,
// // //           repeat: Infinity,
// // //           ease: "linear",
// // //         }}
// // //         style={{ willChange: "transform", backfaceVisibility: "hidden" }} 
// // //       >
// // //         {marqueeContent.map((src, i) => (
// // //           <div
// // //             key={i}
// // //             className="relative w-64 h-40 md:w-80 md:h-52 rounded-xl overflow-hidden shrink-0 shadow-lg"
// // //           >
// // //             <img
// // //               src={src}
// // //               alt=""
// // //               loading="lazy"
// // //               className="w-full h-full object-cover transform scale-105" 
// // //             />
// // //             <div className="absolute inset-0 bg-white/10 dark:bg-transparent" />
// // //           </div>
// // //         ))}
// // //       </motion.div>
// // //     </div>
// // //   );
// // // };

// // // const Hero = () => {
// // //   const [greetingText, setGreetingText] = useState("Where Creativity Thrives");
// // //   const [isGridReady, setIsGridReady] = useState(false);

// // // const [userName, setUserName] = useState("");
// // // const [isAuthenticated, setIsAuthenticated] = useState(false);


// // // useEffect(() => {
// // //   const getUserInfo = async () => {
// // //     try {
// // //       const data = await getProfileInfo();

// // //       if (data?.user?.username) {
// // //         setUserName(data.user.username);
// // //         setIsAuthenticated(true);
// // //       }

// // //     } catch (error) {
// // //       console.error("Failed to fetch user info", error);
// // //       setIsAuthenticated(false);
// // //     }
// // //   };

// // //   getUserInfo();
// // // }, []);

// // // useEffect(() => {
// // //   if (isAuthenticated && userName) {
// // //     const formattedName =
// // //       userName.charAt(0).toUpperCase() +
// // //       userName.slice(1);

// // //     setGreetingText(
// // //       getGreeting(formattedName)
// // //     );

// // //   } else {
// // //     setGreetingText(
// // //       "Where Creativity Thrives"
// // //     );
// // //   }

// // //   const timer = setTimeout(
// // //     () => setIsGridReady(true),
// // //     100
// // //   );

// // //   return () => clearTimeout(timer);

// // // }, [userName, isAuthenticated]);



// // //   // User Name & Greeting Logic
// // //   useEffect(() => {
// // //     if (IS_AUTHENTICATED && MOCK_USER_NAME) {
// // //       const formattedName = MOCK_USER_NAME.charAt(0).toUpperCase() + MOCK_USER_NAME.slice(1);
// // //       setGreetingText(getGreeting(formattedName));
// // //     } else {
// // //       setGreetingText("Where Creativity Thrives");
// // //     }
    
// // //     // Slight delay to trigger the fade-in animation for the grid
// // //     const timer = setTimeout(() => setIsGridReady(true), 100);
// // //     return () => clearTimeout(timer);
// // //   }, []);

// // //   return (
// // //     <div className="relative w-full min-h-[58vh] md:min-h-[70vh] flex flex-col items-center justify-center overflow-hidden bg-gray-50 dark:bg-black transition-colors duration-300">
      
// // //       {/* --- BACKGROUND ART GRID --- */}
// // //       <div 
// // //         className={`absolute inset-0 flex items-center justify-center transition-opacity duration-1000 ${isGridReady ? 'opacity-100' : 'opacity-0'}`}
// // //       >
// // //         <div
// // //           className="flex flex-col gap-6 items-center justify-center opacity-30 dark:opacity-50 blur-[0.5px]"
// // //           style={{
// // //             transform: "rotate(-12deg) scale(1.25)", 
// // //             width: "200vw", 
// // //             height: "200vh" 
// // //           }}
// // //         >
// // //           <InfiniteMarquee images={FALLBACK_IMAGES} speed={140} />
// // //           <InfiniteMarquee images={FALLBACK_IMAGES} direction="right" speed={160} />
// // //           <InfiniteMarquee images={FALLBACK_IMAGES} speed={120} />
// // //           <InfiniteMarquee images={FALLBACK_IMAGES} direction="right" speed={180} />
// // //           <InfiniteMarquee images={FALLBACK_IMAGES} speed={130} />
// // //         </div>
// // //       </div>

// // //       {/* --- VISIBILITY FIX: GRADIENTS --- */}
      
// // //       {/* Top fade */}
// // //       <div className="pointer-events-none absolute top-0 w-full h-32 bg-gradient-to-b from-gray-50 via-transparent to-transparent dark:from-black" />
      
// // //       {/* Bottom fade */}
// // //       <div className="pointer-events-none absolute bottom-0 w-full h-32 bg-gradient-to-t from-gray-50 via-transparent to-transparent dark:from-black" />

// // //       {/* Side fades (Subtle vignette) */}
// // //       <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-gray-50/80 via-transparent to-gray-50/80 dark:from-black/80 dark:via-transparent dark:to-black/80" />

// // //       {/* Text readability layer */}
// // //       <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
// // //          <div className="w-full max-w-4xl h-96 bg-gray-50/60 dark:bg-black/60 blur-3xl rounded-full" />
// // //       </div>

// // //       {/* --- MAIN CONTENT --- */}
// // //       <div className="relative z-20 w-full max-w-5xl mx-auto px-6 text-center ">
        
// // //         {/* Badge */}
// // //         <motion.div
// // //           initial={{ opacity: 0, y: 20 }}
// // //           animate={{ opacity: 1, y: 0 }}
// // //           transition={{ duration: 0.6 }}
// // //           className="inline-flex items-center gap-2 px-4 py-2 mb-4"
// // //         >
// // //           <div className="flex items-center gap-1">
// // //             <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
// // //             <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" style={{ animationDelay: '0.2s' }} />
// // //             <div className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" style={{ animationDelay: '0.4s' }} />
// // //           </div>
// // //           <span className="text-sm font-medium tracking-wider text-gray-600 dark:text-gray-400 uppercase">
// // //             {IS_AUTHENTICATED ? "Creator Studio" : "Creative Space"}
// // //           </span>
// // //         </motion.div>

// // //         {/* Heading */}
// // //         <motion.div
// // //           initial={{ opacity: 0, y: 30 }}
// // //           animate={{ opacity: 1, y: 0 }}
// // //           transition={{ duration: 0.8, delay: 0.1 }}
// // //         >
// // //           <h1 className="text-4xl md:text-6xl lg:text-7xl font-medium tracking-tight text-gray-900 dark:text-white mb-6 drop-shadow-sm font-Quicksand">
// // //             {greetingText}
// // //           </h1>
// // //           <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
// // //             {IS_AUTHENTICATED
// // //               ? "Your digital canvas awaits. Explore, collect, and design."
// // //               : "A minimalist space designed for creative minds to explore, share, and inspire."
// // //             }
// // //           </p>
// // //         </motion.div>

// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Hero;


// // // import React, { useState, useEffect, useMemo } from "react";
// // // import { motion, AnimatePresence } from "framer-motion";
// // // import { Link } from "react-router-dom";
// // // import { Bell, ShoppingCart, User, ArrowRight } from "lucide-react";
// // // import { getProfileInfo } from "../../../service/profile.service";

// // // // Replace with your actual logo path
// // // import logo from "../../../assets/Logo.jpeg";

// // // // ─── UTILITIES & CONFIG ────────────────────────────────────────────────
// // // const spring = {
// // //   entry: { type: "spring", stiffness: 300, damping: 24, mass: 0.8 },
// // // };

// // // // Premium Glassmorphism Shell (Ensures high contrast in Light Mode)
// // // const glassShell = `
// // //   bg-white/70 dark:bg-zinc-950/60 
// // //   backdrop-blur-xl saturate-150
// // //   border border-zinc-200/80 dark:border-white/[0.08] 
// // //   shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)]
// // // `;

// // // const FALLBACK_IMAGES = [
// // //   "https://images.pexels.com/photos/38081889/pexels-photo-38081889.jpeg",
// // //   "https://images.pexels.com/photos/37600945/pexels-photo-37600945.jpeg",
// // //   "https://images.pexels.com/photos/30547616/pexels-photo-30547616.jpeg",
// // //   "https://images.pexels.com/photos/20557630/pexels-photo-20557630.jpeg",
// // //   "https://images.pexels.com/photos/2801312/pexels-photo-2801312.jpeg",
// // //   "https://images.pexels.com/photos/5802141/pexels-photo-5802141.jpeg",
// // // ];

// // // // Dynamic Greeting Logic
// // // const getGreeting = (name) => {
// // //   const hour = new Date().getHours();
// // //   let timeMsg = "Good morning";
// // //   if (hour >= 12 && hour < 17) timeMsg = "Good afternoon";
// // //   else if (hour >= 17) timeMsg = "Good evening";

// // //   const templates = [
// // //     `${timeMsg}, ${name}`,
// // //     `Welcome back, ${name}`,
// // //     `Ready to create, ${name}?`,
// // //     `Great to see you, ${name}`,
// // //   ];
// // //   return templates[Math.floor(Math.random() * templates.length)];
// // // };

// // // // ─── SUB-COMPONENTS ────────────────────────────────────────────────────
// // // const IconBtn = ({ icon: Icon, badge = 0 }) => (
// // //   <motion.button
// // //     whileHover={{ scale: 1.08 }}
// // //     whileTap={{ scale: 0.92 }}
// // //     className="relative w-9 h-9 flex items-center justify-center rounded-xl transition-colors duration-200 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/[0.08] hover:text-zinc-900 dark:hover:text-zinc-100"
// // //   >
// // //     <Icon size={18} strokeWidth={2} />
// // //     {badge > 0 && (
// // //       <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-zinc-900 dark:bg-white border-2 border-white dark:border-zinc-900" />
// // //     )}
// // //   </motion.button>
// // // );

// // // const InfiniteMarquee = ({ images, direction = "left", speed = 40 }) => {
// // //   const marqueeContent = useMemo(() => [...images, ...images, ...images, ...images], [images]);

// // //   return (
// // //     <div className="flex w-full overflow-hidden select-none pointer-events-none">
// // //       <motion.div
// // //         className="flex gap-4 sm:gap-6 min-w-full shrink-0"
// // //         initial={{ x: direction === "left" ? "0%" : "-50%" }}
// // //         animate={{ x: direction === "left" ? "-50%" : "0%" }}
// // //         transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
// // //         style={{ willChange: "transform", backfaceVisibility: "hidden" }}
// // //       >
// // //         {marqueeContent.map((src, i) => (
// // //           <div key={i} className="relative w-48 h-32 md:w-72 md:h-48 rounded-2xl overflow-hidden shrink-0 shadow-sm border border-zinc-200/50 dark:border-zinc-800/50">
// // //             <img src={src} alt="" loading="lazy" className="w-full h-full object-cover transform scale-[1.02]" />
// // //           </div>
// // //         ))}
// // //       </motion.div>
// // //     </div>
// // //   );
// // // };

// // // // ─── MAIN COMPONENT ────────────────────────────────────────────────────
// // // export default function PremiumHeroHeader() {
// // //   const [user, setUser] = useState(null);
// // //   const [isAuthenticated, setIsAuthenticated] = useState(false);
// // //   const [greetingText, setGreetingText] = useState("Where Creativity Thrives");
// // //   const [isReady, setIsReady] = useState(false);

// // //   // Unified Data Fetching
// // //   useEffect(() => {
// // //     const fetchUser = async () => {
// // //       try {
// // //         const data = await getProfileInfo();
// // //         if (data?.user?.username) {
// // //           setUser(data.user);
// // //           setIsAuthenticated(true);
// // //           const formattedName = data.user.username.charAt(0).toUpperCase() + data.user.username.slice(1);
// // //           setGreetingText(getGreeting(formattedName));
// // //         }
// // //       } catch (error) {
// // //         console.error("Failed to fetch user info", error);
// // //         setIsAuthenticated(false);
// // //         setGreetingText("Where Creativity Thrives");
// // //       } finally {
// // //         setTimeout(() => setIsReady(true), 150); // Slight delay for smooth mount
// // //       }
// // //     };
// // //     fetchUser();
// // //   }, []);

// // //   return (
// // //     <div className="relative w-full min-h-[75vh] lg:min-h-[85vh] flex flex-col items-center justify-center overflow-hidden bg-zinc-50 dark:bg-zinc-950 transition-colors duration-500 font-Quicksand">
      
// // //       {/* ─── FLOATING HEADER ────────────────────────────────────────── */}
// // //       <div className="absolute top-4 inset-x-0 z-[100] flex justify-center pointer-events-none">
// // //         <motion.div
// // //           initial={{ y: -40, opacity: 0 }}
// // //           animate={{ y: 0, opacity: 1 }}
// // //           transition={spring.entry}
// // //           className="pointer-events-auto w-[92%] sm:w-[96%] max-w-7xl"
// // //         >
// // //           <div className={`${glassShell} rounded-2xl h-14 flex items-center justify-between px-3 lg:px-5`}>
            
// // //             {/* Logo area */}
// // //             <Link to="/" className="flex items-center gap-3 group select-none">
// // //               <div className="relative w-8 h-8 rounded-xl overflow-hidden shrink-0 border border-zinc-200 dark:border-white/10 shadow-sm transition-transform duration-300 group-hover:scale-105 group-active:scale-95">
// // //                 <img src={logo} alt="Hearthen" className="w-full h-full object-cover" />
// // //               </div>
// // //               <h1 className="font-bold text-lg font-Lugrasimo tracking-tight text-zinc-900 dark:text-zinc-100 mt-0.5">
// // //                 Hearthen
// // //               </h1>
// // //             </Link>

// // //             {/* Actions area */}
// // //             <div className="flex items-center gap-1.5 sm:gap-2 text-zinc-900 dark:text-zinc-100">
// // //               {isAuthenticated ? (
// // //                 <>
// // //                   <Link to="/cart-dashboard"><IconBtn icon={ShoppingCart} badge={2} /></Link>
// // //                   <Link to="/notification"><IconBtn icon={Bell} badge={3} /></Link>
                  
// // //                   <div className="w-px h-5 bg-zinc-200 dark:bg-white/10 mx-1.5" />
                  
// // //                   <Link to="/profile">
// // //                     <motion.div
// // //                       whileHover={{ scale: 1.05 }}
// // //                       whileTap={{ scale: 0.95 }}
// // //                       className="relative w-8 h-8 rounded-full overflow-hidden block shrink-0 cursor-pointer border-[1.5px] border-zinc-300 dark:border-zinc-700 hover:border-zinc-900 dark:hover:border-zinc-100 transition-colors"
// // //                     >
// // //                       {user?.avatar ? (
// // //                         <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
// // //                       ) : (
// // //                         <div className="w-full h-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
// // //                           <User size={14} className="text-zinc-500" />
// // //                         </div>
// // //                       )}
// // //                     </motion.div>
// // //                   </Link>
// // //                 </>
// // //               ) : (
// // //                 <div className="flex items-center gap-2 pl-2">
// // //                   <Link to="/signin" className="px-3 py-1.5 text-xs sm:text-sm font-bold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors">
// // //                     Log In
// // //                   </Link>
// // //                   <Link to="/signup" className="px-4 py-2 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs sm:text-sm font-bold hover:bg-zinc-800 dark:hover:bg-white transition-transform active:scale-95 shadow-sm">
// // //                     Sign Up
// // //                   </Link>
// // //                 </div>
// // //               )}
// // //             </div>

// // //           </div>
// // //         </motion.div>
// // //       </div>

// // //       {/* ─── ANIMATED BACKGROUND GRID ───────────────────────────────── */}
// // //       <AnimatePresence>
// // //         {isReady && (
// // //           <motion.div 
// // //             initial={{ opacity: 0 }}
// // //             animate={{ opacity: 1 }}
// // //             transition={{ duration: 1.5, ease: "easeOut" }}
// // //             className="absolute inset-0 flex items-center justify-center"
// // //           >
// // //             <div
// // //               className="flex flex-col gap-4 sm:gap-6 items-center justify-center opacity-[0.25] dark:opacity-[0.15]"
// // //               style={{ transform: "rotate(-12deg) scale(1.3)", width: "200vw", height: "200vh" }}
// // //             >
// // //               <InfiniteMarquee images={FALLBACK_IMAGES} speed={140} />
// // //               <InfiniteMarquee images={FALLBACK_IMAGES} direction="right" speed={160} />
// // //               <InfiniteMarquee images={FALLBACK_IMAGES} speed={120} />
// // //               <InfiniteMarquee images={FALLBACK_IMAGES} direction="right" speed={180} />
// // //               <InfiniteMarquee images={FALLBACK_IMAGES} speed={130} />
// // //             </div>
// // //           </motion.div>
// // //         )}
// // //       </AnimatePresence>

// // //       {/* ─── VIGNETTES & GRADIENTS (For text readability) ───────────── */}
// // //       {/* Top gradient for Header visibility */}
// // //       <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-zinc-50 via-zinc-50/60 to-transparent dark:from-zinc-950 dark:via-zinc-950/60 pointer-events-none z-10" />
      
// // //       {/* Bottom gradient seamlessly blending into the next section */}
// // //       <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-zinc-50 via-zinc-50/80 to-transparent dark:from-zinc-950 dark:via-zinc-950/80 pointer-events-none z-10" />
      
// // //       {/* Radial center blur specifically for Hero Text */}
// // //       <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
// // //         <div className="w-[120%] sm:w-full max-w-3xl h-64 sm:h-96 bg-zinc-50/80 dark:bg-zinc-950/80 blur-[80px] sm:blur-[120px] rounded-full" />
// // //       </div>

// // //       {/* ─── HERO CONTENT ───────────────────────────────────────────── */}
// // //       <div className="relative z-20 w-full max-w-5xl mx-auto px-6 text-center mt-12">
        
// // //         {/* Status Pill */}
// // //         <motion.div
// // //           initial={{ opacity: 0, y: 15 }}
// // //           animate={{ opacity: 1, y: 0 }}
// // //           transition={{ duration: 0.6, delay: 0.2 }}
// // //           className="inline-flex items-center justify-center mb-6"
// // //         >
// // //           <div className={`${glassShell} rounded-full px-4 py-1.5 flex items-center gap-2.5`}>
// // //             <div className="flex items-center gap-1">
// // //               <div className="w-1.5 h-1.5 rounded-full bg-zinc-900 dark:bg-white animate-pulse" />
// // //               <div className="w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-zinc-500 animate-pulse" style={{ animationDelay: '0.2s' }} />
// // //               <div className="w-1.5 h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-700 animate-pulse" style={{ animationDelay: '0.4s' }} />
// // //             </div>
// // //             <span className="text-[11px] sm:text-xs font-bold tracking-widest text-zinc-600 dark:text-zinc-300 uppercase">
// // //               {isAuthenticated ? "Creator Studio" : "Hearthen Network"}
// // //             </span>
// // //           </div>
// // //         </motion.div>

// // //         {/* Main Typography */}
// // //         <motion.div
// // //           initial={{ opacity: 0, y: 20 }}
// // //           animate={{ opacity: 1, y: 0 }}
// // //           transition={{ duration: 0.8, delay: 0.3 }}
// // //         >
// // //           <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-zinc-900 dark:text-white mb-6 drop-shadow-sm">
// // //             {greetingText}
// // //           </h1>
// // //           <p className="text-base sm:text-lg md:text-xl text-zinc-600 dark:text-zinc-400 font-medium max-w-2xl mx-auto leading-relaxed">
// // //             {isAuthenticated
// // //               ? "Your digital canvas awaits. Explore curated assets, collect inspiration, and build the future."
// // //               : "A minimalist space designed for modern creators to explore, share, and inspire the digital world."
// // //             }
// // //           </p>
// // //         </motion.div>

// // //         {/* Optional Call to Action */}
// // //         <motion.div
// // //           initial={{ opacity: 0, y: 20 }}
// // //           animate={{ opacity: 1, y: 0 }}
// // //           transition={{ duration: 0.8, delay: 0.4 }}
// // //           className="mt-10 flex items-center justify-center gap-4"
// // //         >
// // //           <Link to="/explore" className="group flex items-center gap-2 px-6 py-3 rounded-2xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-bold hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(24,24,27,0.1)] dark:shadow-[0_0_20px_rgba(255,255,255,0.1)]">
// // //             Start Exploring
// // //             <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
// // //           </Link>
// // //         </motion.div>

// // //       </div>
// // //     </div>
// // //   );
// // // }



// // import React, { useEffect, useState } from "react";
// // import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
// // import { Link } from "react-router-dom";
// // import { Bell, ShoppingCart, User } from "lucide-react";

// // import { getProfileInfo } from "../../../service/profile.service";
// // import logo from "../../../assets/Logo.jpeg";

// // // ─────────────────────────────────────────────────────────────
// // // PAIRED HERO CONTENT
// // // Each object pairs 1 image directly with 1 personal greeting.
// // // ─────────────────────────────────────────────────────────────
// // const HERO_CONTENT = {
// //   morning: [
// //     { 
// //       image: "https://images.pexels.com/photos/9861280/pexels-photo-9861280.jpeg", 
// //       getGreeting: (name) => name ? `Rise and shine, ${name}!` : "Good morning!" 
// //     },
// //     { 
// //       image: "https://images.pexels.com/photos/18941295/pexels-photo-18941295.jpeg", 
// //       getGreeting: (name) => name ? `Good morning, ${name}. Ready to create?` : "Ready to create?" 
// //     },
// //     { 
// //       image: "https://images.pexels.com/photos/11730760/pexels-photo-11730760.jpeg", 
// //       getGreeting: (name) => name ? `Morning, ${name}! Let's make something beautiful.` : "Let's make something beautiful." 
// //     },
// //   ],
// //   afternoon: [
// //     { 
// //       image: "https://images.pexels.com/photos/18274650/pexels-photo-18274650.jpeg", 
// //       getGreeting: (name) => name ? `Good afternoon, ${name}.` : "Good afternoon." 
// //     },
// //     { 
// //       image: "https://images.pexels.com/photos/1034812/pexels-photo-1034812.jpeg", 
// //       getGreeting: (name) => name ? `Keep the momentum going, ${name}.` : "Keep the momentum going." 
// //     },
// //     { 
// //       image: "https://images.pexels.com/photos/1136462/pexels-photo-1136462.jpeg", 
// //       getGreeting: (name) => name ? `Afternoon, ${name}. Take a breather and explore.` : "Take a breather and explore." 
// //     },
// //   ],
// //   evening: [
// //     { 
// //       image: "https://images.pexels.com/photos/5407561/pexels-photo-5407561.jpeg", 
// //       getGreeting: (name) => name ? `Good evening, ${name}.` : "Good evening." 
// //     },
// //     { 
// //       image: "https://images.pexels.com/photos/2885320/pexels-photo-2885320.jpeg", 
// //       getGreeting: (name) => name ? `Winding down, ${name}?` : "Time to wind down." 
// //     },
// //     { 
// //       image: "https://images.pexels.com/photos/10047513/pexels-photo-10047513.jpeg", 
// //       getGreeting: (name) => name ? `Evening, ${name}. Time to reflect and get inspired.` : "Time to reflect and get inspired." 
// //     },
// //   ],
// //   night: [
// //     { 
// //       image: "https://images.pexels.com/photos/5338522/pexels-photo-5338522.jpeg", 
// //       getGreeting: (name) => name ? `Oh! One last before bed, ${name}.` : "One last look before bed." 
// //     },
// //     { 
// //       image: "https://images.pexels.com/photos/16254744/pexels-photo-16254744.jpeg", 
// //       getGreeting: (name) => name ? `Burning the midnight oil, ${name}?` : "Burning the midnight oil?" 
// //     },
// //     { 
// //       image: "https://images.pexels.com/photos/29801134/pexels-photo-29801134.jpeg", 
// //       getGreeting: (name) => name ? `Quiet hours, ${name}. The best time for ideas.` : "The best time for ideas." 
// //     }
// //   ]
// // };

// // // ─────────────────────────────────────────────────────────────
// // // SLOWER DYNAMIC SELECTION
// // // ─────────────────────────────────────────────────────────────
// // const getDynamicHeroData = () => {
// //   const hour = new Date().getHours();
  
// //   // Using the hour modulo 3 (hour % 3) to pick an index of 0, 1, or 2.
// //   // This makes the rotation "slower"—it changes when the hour changes, 
// //   // rather than jumping around on every single page refresh.
// //   const index = hour % 3;
  
// //   // 9 PM to 4:59 AM
// //   if (hour >= 21 || hour < 5) return HERO_CONTENT.night[index];
// //   // 5 AM to 11:59 AM
// //   if (hour < 12) return HERO_CONTENT.morning[index];
// //   // 12 PM to 4:59 PM
// //   if (hour < 17) return HERO_CONTENT.afternoon[index];
// //   // 5 PM to 8:59 PM
// //   return HERO_CONTENT.evening[index];
// // };


// // // ─────────────────────────────────────────────────────────────
// // // ICON BUTTON
// // // ─────────────────────────────────────────────────────────────

// // const HeaderIcon = ({ icon: Icon, badge = false, light = true }) => {
// //   return (
// //     <motion.div
// //       whileHover={{ scale: 1.05 }}
// //       whileTap={{ scale: 0.92 }}
// //       className={`relative w-10 h-10 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-colors duration-300 ${
// //         light ? "text-white hover:bg-white/10" : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-900/[0.06] dark:hover:bg-white/[0.08]"
// //       }`}
// //     >
// //       <Icon size={18} strokeWidth={1.8} />
// //       {badge && (
// //         <span
// //           className={`absolute top-[8px] right-[8px] sm:top-[7px] sm:right-[7px] w-[6px] h-[6px] rounded-full transition-colors duration-300 ${
// //             light ? "bg-white" : "bg-zinc-900 dark:bg-white"
// //           }`}
// //         />
// //       )}
// //     </motion.div>
// //   );
// // };

// // // ─────────────────────────────────────────────────────────────
// // // MAIN
// // // ─────────────────────────────────────────────────────────────

// // export default function PremiumHeroHeader() {
// //   const [user, setUser] = useState(null);
// //   const [isAuthenticated, setIsAuthenticated] = useState(false);
// //   const [isScrolled, setIsScrolled] = useState(false);
  
// //   // Calculate the image once when the component mounts.
// //   // Using lazy initialization `() => ...` ensures it only runs once per mount, 
// //   // preventing hydration mismatches or unnecessary re-calculations.
// //   // const [heroImage] = useState(() => getDynamicHeroImage());
// //   const [heroData] = useState (() => getDynamicHeroData())

// //   const { scrollY } = useScroll();
// //   const headerOpacity = useTransform(scrollY, [0, 80], [0, 1]);
// //   const imageParallax = useTransform(scrollY, [0, 500], [1, 1.06]);

// //   useMotionValueEvent(scrollY, "change", (latest) => {
// //     setIsScrolled(latest > 50);
// //   });

// //   // ─────────────────────────────────────────────────────────
// //   // USER
// //   // ─────────────────────────────────────────────────────────

// //   useEffect(() => {
// //     const fetchUser = async () => {
// //       try {
// //         const data = await getProfileInfo();
// //         if (data?.user?.username) {
// //           setUser(data.user);
// //           setIsAuthenticated(true);
// //         }
// //       } catch (error) {
// //         console.error("Failed to fetch user info", error);
// //         setIsAuthenticated(false);
// //       }
// //     };
// //     fetchUser();
// //   }, []);

// //   const username = user?.username
// //     ? user.username.charAt(0).toUpperCase() + user.username.slice(1)
// //     : null;

// //   // const greeting = username ? getGreeting(username) : "Where creativity comes alive";

// //   const greeting = heroData.getGreeting(username)

// //   return (
// //     <section className="relative w-full h-[460px] sm:h-[500px] lg:h-[520px] overflow-hidden bg-zinc-950 rounded-b-[1.75rem] sm:rounded-b-[2.25rem] font-Quicksand">
      
// //       {/* ═══════════════════════════════════════════════════
// //           IMAGE
// //       ═══════════════════════════════════════════════════ */}
// //       <motion.div style={{ scale: imageParallax }} className="absolute inset-0">
// //         <motion.img
// //           // Use the dynamic state image here
// //           src={heroData.image}
// //           alt="Hero background"
// //           initial={{ scale: 1.04, opacity: 0 }}
// //           animate={{ scale: 1, opacity: 1 }}
// //           transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
// //           className="absolute inset-0 w-full h-full object-cover"
// //         />

// //         <div className="absolute inset-0 bg-black/30" />
// //         <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/45 to-transparent" />
// //         <div className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
// //       </motion.div>

// //       {/* ═══════════════════════════════════════════════════
// //           HEADER
// //       ═══════════════════════════════════════════════════ */}
// //       <header className="fixed top-0 inset-x-0 z-[100]">
// //         <motion.div
// //           style={{ opacity: headerOpacity }}
// //           className="absolute inset-0 h-16 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl backdrop-saturate-150 border-b border-zinc-200/60 dark:border-white/[0.06]"
// //         />

// //         <div className="pt-[env(safe-area-inset-top)]">
// //           <div className="relative max-w-full mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            
// //             <Link to="/" className="flex items-center gap-2.5 group select-none">
// //               <div className="w-8 h-8 rounded-[10px] overflow-hidden ring-1 ring-white/30 shadow-sm transition-transform duration-300 group-hover:scale-105">
// //                 <img src={logo} alt="Hearthen" className="w-full h-full object-cover" />
// //               </div>
// //               <span
// //                 className={`text-[18px] font-Lugrasimo font-semibold tracking-[-0.02em] transition-colors duration-300 ${
// //                   isScrolled ? "text-zinc-900 dark:text-white" : "text-white"
// //                 }`}
// //               >
// //                 Hearthen
// //               </span>
// //             </Link>

// //             {isAuthenticated ? (
// //               <div className="flex items-center gap-1">
// //                 <div className=" flex items-center justify-center gap-0.5">
// //                   <Link to="/notification">
// //                     <HeaderIcon icon={Bell} badge light={!isScrolled} />
// //                   </Link>

// //                   <Link to="/cart-dashboard">
// //                     <HeaderIcon icon={ShoppingCart} badge light={!isScrolled} />
// //                   </Link>
// //                 </div>

// //                 <Link to="/profile" className="mr-0">
// //                   <motion.div
// //                     whileHover={{ scale: 1.05 }}
// //                     whileTap={{ scale: 0.94 }}
// //                     className={`w-9 h-9 sm:w-8 sm:h-8 rounded-full overflow-hidden shadow-sm transition-all duration-300 ring-2 ${
// //                       isScrolled ? "ring-zinc-200 dark:ring-white/20" : "ring-white/70"
// //                     }`}
// //                   >
// //                     {user?.avatar ? (
// //                       <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
// //                     ) : (
// //                       <div className={`w-full h-full flex items-center justify-center backdrop-blur-md ${isScrolled ? "bg-zinc-900/5 dark:bg-white/10" : "bg-white/15"}`}>
// //                         <User size={14} className={isScrolled ? "text-zinc-500 dark:text-zinc-300" : "text-white"} />
// //                       </div>
// //                     )}
// //                   </motion.div>
// //                 </Link>
// //               </div>
// //             ) : (
// //               <div className="flex items-center gap-2">
// //                 <Link
// //                   to="/auth/login"
// //                   className={`px-2 text-sm font-medium transition-colors duration-300 ${
// //                     isScrolled ? "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white" : "text-white/85 hover:text-white"
// //                   }`}
// //                 >
// //                   Sign in
// //                 </Link>
// //                 <Link
// //                   to="/auth/signup"
// //                   className="px-4 py-2 rounded-full bg-white text-zinc-900 text-sm font-semibold shadow-sm hover:bg-zinc-100 transition-colors active:scale-95"
// //                 >
// //                   Join
// //                 </Link>
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </header>

// //       {/* ═══════════════════════════════════════════════════
// //           HERO CONTENT
// //       ═══════════════════════════════════════════════════ */}
// //       <div className="absolute inset-x-0 top-1/3 z-10">
// //         <motion.div
// //           initial={{ opacity: 0, y: 18 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
// //           className="max-w-2xl mx-auto px-5 sm:px-6 pb-10 sm:pb-12 text-center"
// //         >
// //           <p className="mb-3 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
// //             {isAuthenticated ? "Your creative space" : "The creative network"}
// //           </p>

// //           <h1 className="text-[2.5rem] sm:text-5xl lg:text-[3.5rem] leading-[1.04] font-semibold tracking-[-0.045em] text-white">
// //             {greeting}
// //           </h1>

// //           <p className="mt-4 max-w-lg mx-auto text-sm sm:text-[15px] leading-relaxed text-white/70">
// //             {isAuthenticated
// //               ? "Discover beautiful work, fresh ideas, and things worth creating."
// //               : "Discover beautiful work, meet creative minds, and share what inspires you."}
// //           </p>

// //           <motion.div
// //             animate={{ y: [0, 4, 0], opacity: [0.35, 0.7, 0.35] }}
// //             transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
// //             className="mt-6 flex justify-center"
// //           >
// //             <span className="w-[4px] h-[4px] rounded-full bg-white/70 shadow-[0_0_6px_rgba(255,255,255,0.5)]" />
// //           </motion.div>
// //         </motion.div>
// //       </div>
// //     </section>
// //   );
// // }


import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { Link } from "react-router-dom";
import { Bell, ShoppingCart, User } from "lucide-react";

import { getProfileInfo } from "../../../service/profile.service";
import BrandLogo from "../../../components/common/BrandLogo";

// ─────────────────────────────────────────────────────────────
// PAIRED HERO CONTENT
// ─────────────────────────────────────────────────────────────
const HERO_CONTENT = {
  morning: [
    { image: "https://images.pexels.com/photos/9861280/pexels-photo-9861280.jpeg", getGreeting: (name) => name ? `Rise and shine, ${name}!` : "Good morning!" },
    { image: "https://images.pexels.com/photos/18941295/pexels-photo-18941295.jpeg", getGreeting: (name) => name ? `Good morning, ${name}. Ready to create?` : "Ready to create?" },
    { image: "https://images.pexels.com/photos/11730760/pexels-photo-11730760.jpeg", getGreeting: (name) => name ? `Morning, ${name}! Let's make something beautiful.` : "Let's make something beautiful." },
  ],
  afternoon: [
    { image: "https://images.pexels.com/photos/18274650/pexels-photo-18274650.jpeg", getGreeting: (name) => name ? `Good afternoon, ${name}.` : "Good afternoon." },
    { image: "https://images.pexels.com/photos/1034812/pexels-photo-1034812.jpeg", getGreeting: (name) => name ? `Keep the momentum going, ${name}.` : "Keep the momentum going." },
    { image: "https://images.pexels.com/photos/1136462/pexels-photo-1136462.jpeg", getGreeting: (name) => name ? `Afternoon, ${name}. Take a breather and explore.` : "Take a breather and explore." },
  ],
  evening: [
    { image: "https://images.pexels.com/photos/5407561/pexels-photo-5407561.jpeg", getGreeting: (name) => name ? `Good evening, ${name}.` : "Good evening." },
    { image: "https://images.pexels.com/photos/2885320/pexels-photo-2885320.jpeg", getGreeting: (name) => name ? `Winding down, ${name}?` : "Time to wind down." },
    { image: "https://images.pexels.com/photos/10047513/pexels-photo-10047513.jpeg", getGreeting: (name) => name ? `Evening, ${name}. Time to reflect and get inspired.` : "Time to reflect and get inspired." },
  ],
  night: [
    { image: "https://images.pexels.com/photos/5338522/pexels-photo-5338522.jpeg", getGreeting: (name) => name ? `Oh! One last before bed, ${name}.` : "One last look before bed." },
    { image: "https://images.pexels.com/photos/16254744/pexels-photo-16254744.jpeg", getGreeting: (name) => name ? `Burning the midnight oil, ${name}?` : "Burning the midnight oil?" },
    { image: "https://images.pexels.com/photos/29801134/pexels-photo-29801134.jpeg", getGreeting: (name) => name ? `Quiet hours, ${name}. The best time for ideas.` : "The best time for ideas." },
  ],
};

const getDynamicHeroData = () => {
  const hour = new Date().getHours();
  const index = hour % 3;
  if (hour >= 21 || hour < 5) return HERO_CONTENT.night[index];
  if (hour < 12) return HERO_CONTENT.morning[index];
  if (hour < 17) return HERO_CONTENT.afternoon[index];
  return HERO_CONTENT.evening[index];
};

// ─────────────────────────────────────────────────────────────
// ICON BUTTON
// ─────────────────────────────────────────────────────────────
const HeaderIcon = ({ icon: Icon, badge = false, light = true }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.92 }}
      className={`relative w-10 h-10 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-colors duration-300 ${
        light ? "text-white hover:bg-white/10" : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-900/[0.06] dark:hover:bg-white/[0.08]"
      }`}
    >
      <Icon size={18} strokeWidth={1.8} />
      {badge && (
        <span
          className={`absolute top-[8px] right-[8px] sm:top-[7px] sm:right-[7px] w-[6px] h-[6px] rounded-full transition-colors duration-300 ${
            light ? "bg-white" : "bg-zinc-900 dark:bg-white"
          }`}
        />
      )}
    </motion.div>
  );
};

// ─────────────────────────────────────────────────────────────
// MAIN
// ─────────────────────────────────────────────────────────────
export default function PremiumHeroHeader() {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [heroData] = useState(() => getDynamicHeroData());

  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 80], [0, 1]);
  const imageParallax = useTransform(scrollY, [0, 500], [1, 1.06]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await getProfileInfo();
        if (data?.user?.username) {
          setUser(data.user);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error("Failed to fetch user info", error);
        setIsAuthenticated(false);
      }
    };
    fetchUser();
  }, []);

  const username = user?.username
    ? user.username.charAt(0).toUpperCase() + user.username.slice(1)
    : null;

  const greeting = heroData.getGreeting(username);

  return (
    <section className="relative w-full h-[460px] sm:h-[500px] lg:h-[520px] overflow-hidden bg-zinc-950 rounded-b-[1.75rem] sm:rounded-b-[2.25rem] font-Quicksand">

      {/* ═══════════════════════════════════════════════════
          IMAGE
      ═══════════════════════════════════════════════════ */}
      <motion.div style={{ scale: imageParallax }} className="absolute inset-0">
        <motion.img
          src={heroData.image}
          alt="Hero background"
          initial={{ scale: 1.04, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
      </motion.div>

      {/* ═══════════════════════════════════════════════════
          HEADER
      ═══════════════════════════════════════════════════ */}
      <header
        className="fixed inset-x-0 z-[100] transition-[top] duration-300 ease-out"
        style={{ top: "var(--hearthen-top-offset, env(safe-area-inset-top))" }}
      >
        <motion.div
          style={{ opacity: headerOpacity }}
          className="absolute inset-0 h-16 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl backdrop-saturate-150 border-b border-zinc-200/60 dark:border-white/[0.06]"
        />

        <div className="relative max-w-full mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* <Link to="/" className="flex items-center gap-2.5 group select-none">
            
            INLINE SVG LOGO
            <div className="w-8 h-8 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 1030 1024"
                className={`w-full h-full transition-colors duration-300 ${
                  isScrolled ? "text-zinc-900 dark:text-white" : "text-white"
                }`}
              >
                <path 
                  d="M625.59 418.94C609.77 402.85 593.95 386.76 578.13 370.67C582.47 364.42 589.07 359.44 594.42 354.03C615.81 332.39 640.38 312.82 644.7 280.7C652.12 225.57 603.65 178.48 548.76 187.61C538.7 189.29 528.93 193.03 520.2 198.28C509.2 204.91 499.53 214.27 492.7 225.15C488.11 232.47 484.73 240.4 482.46 248.72C480.63 255.41 479.66 262.52 479.71 269.45C479.99 310.42 507.37 330.05 533.45 356.43C549.76 372.92 566.03 389.47 582.62 405.67C588.63 411.54 594.43 417.61 600.4 423.52C603.87 426.95 608.11 430.3 610.76 434.4C594.77 450.33 578.79 466.27 562.8 482.21C557.12 478.86 552.52 472.29 547.87 467.6C538.54 458.2 529.25 448.72 519.78 439.46C504.31 424.32 489.22 408.78 473.95 393.44C451.21 370.61 431.56 349.23 421.19 317.91C394.32 236.74 439.77 152.22 520.62 127.45C539.75 121.59 560.83 119.99 580.65 122.49C668.62 133.58 728.46 218.07 707.66 305.06C698.97 341.38 680.37 365 654.39 390.55C647.45 397.37 640.81 404.47 633.89 411.31C631.24 413.93 628.8 417.11 625.59 418.94ZM483.8 434.4C467.64 450.41 451.49 466.42 435.34 482.44C425.33 472.89 415.67 462.87 405.91 453.06C386.4 433.45 369.88 417.01 340.68 414.36C275.88 408.48 229.97 480.52 261.75 537.24C284.2 577.31 333.72 593.29 374.26 569.67C387.8 561.78 398.34 549.15 409.43 538.3C428.52 519.6 447.52 500.78 466.38 481.84C473.4 474.8 480.4 467.75 487.49 460.78C491.29 457.05 494.82 452.89 499.07 449.71C515.13 465.85 531.2 481.99 547.26 498.13C523.12 523.84 497.19 548.07 472.23 573C450.47 594.73 429.39 617.72 401.26 631.31C341.87 660.01 272.67 647.17 227.24 599.85C212.09 584.07 199.86 564.76 193.42 543.77C184.73 515.4 183.59 485.77 191.39 457C209.49 390.3 275.18 345.27 343.49 348.88C373.07 350.45 402.15 361.09 425.93 378.66C436.69 386.61 445.65 396.36 455.3 405.52C464.9 414.62 475.64 424 483.8 434.4ZM641.23 560.92C657.26 544.84 673.29 528.76 689.32 512.69C696.74 516.8 702.94 525.43 709.05 531.37C730.48 552.21 747.62 574.19 778.93 579.63C788.61 581.31 798.7 581.14 808.3 579.01C864.52 566.51 892.03 500.83 860.6 451.98C854.74 442.87 847.34 435.32 838.63 428.93C813.32 410.37 777.75 409.53 750.87 425.17C736.37 433.61 724.72 447.71 713.06 459.54C694.94 477.92 676.53 496.17 657.98 514.11C650.67 521.17 643.54 528.43 636.36 535.61C632.92 539.05 629.63 543.19 625.59 545.86C609.81 529.64 594.04 513.41 578.26 497.19C604.06 470.27 630.86 444.13 657.5 418.03C676.41 399.51 694.16 379.6 717.74 366.79C800.62 321.76 905.19 363.9 932.93 453.74C940.57 478.51 941.68 505.44 935.93 530.73C920.4 599.09 855 649.49 784.92 646.46C754.97 645.16 726.67 634.88 702.01 618.07C688.49 608.85 677.08 596.67 665.48 585.24C657.44 577.3 648.39 569.65 641.23 560.92ZM562.8 513.17C570.35 519.15 577.01 526.97 583.78 533.86C595.38 545.67 607.09 557.41 618.84 569.08C628.4 578.57 637.87 588.16 647.44 597.65C667.56 617.63 687.06 637.11 698.72 663.49C727.04 727.6 707.79 803.92 650.55 845.01C637.56 854.34 623.41 862.5 608.03 867.25C585.42 874.23 561.87 875.97 538.47 872.32C461.22 860.25 406.22 786.05 414.18 709C419.02 662.12 441.76 633.57 473.74 601.68C482.11 593.34 490.12 584.2 499.07 576.51C515.19 592.56 531.3 608.61 547.42 624.65C542.8 631.27 535.64 637.11 529.81 642.75C509.09 662.81 486.49 682.1 481.11 711.93C479.31 721.89 479.32 732.14 481.39 742.05C493.09 798.24 556.35 826.14 605.72 796.44C643.88 773.48 656.87 721.92 633.41 683.85C624.49 669.37 610.99 657.99 599.06 646.03C580.65 627.58 562.52 608.83 543.95 590.55C537.5 584.19 531.19 577.7 524.76 571.32C521.42 568.01 517.51 564.83 514.88 560.92C530.85 545 546.83 529.09 562.8 513.17Z" 
                  fill="currentColor" 
                  fillRule="evenodd" 
                  stroke="currentColor" 
                  strokeWidth="0.25" 
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <span
              className={`text-[18px] font-bold font-Eagle tracking-wider transition-colors duration-300 ${
                isScrolled ? "text-zinc-900 dark:text-white" : "text-white"
              }`}
            >
              Doxtell
            </span>
          </Link> */}
          <BrandLogo/>

          {isAuthenticated ? (
            <div className="flex items-center gap-1">
              <div className="flex items-center justify-center gap-0.5">
                <Link to="/notification">
                  <HeaderIcon icon={Bell} badge light={!isScrolled} />
                </Link>
                <Link to="/cart">
                  <HeaderIcon icon={ShoppingCart} badge light={!isScrolled} />
                </Link>
              </div>

              <Link to="/profile" className="mr-0">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  className={`w-9 h-9 sm:w-8 sm:h-8 rounded-full overflow-hidden shadow-sm transition-all duration-300 ring-2 ${
                    isScrolled ? "ring-zinc-200 dark:ring-white/20" : "ring-white/70"
                  }`}
                >
                  {user?.avatar ? (
                    <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <div className={`w-full h-full flex items-center justify-center backdrop-blur-md ${isScrolled ? "bg-zinc-900/5 dark:bg-white/10" : "bg-white/15"}`}>
                      <User size={14} className={isScrolled ? "text-zinc-500 dark:text-zinc-300" : "text-white"} />
                    </div>
                  )}
                </motion.div>
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/auth/login"
                className={`px-2 text-sm font-medium transition-colors duration-300 ${
                  isScrolled ? "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white" : "text-white/85 hover:text-white"
                }`}
              >
                Sign in
              </Link>
              <Link
                to="/auth/signup"
                className="px-4 py-2 rounded-full bg-white text-zinc-900 text-sm font-semibold shadow-sm hover:bg-zinc-100 transition-colors active:scale-95"
              >
                Join
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* ═══════════════════════════════════════════════════
          HERO CONTENT
      ═══════════════════════════════════════════════════ */}
      <div className="absolute inset-x-0 top-1/3 z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mx-auto px-5 sm:px-6 pb-10 sm:pb-12 text-center"
        >
          <p className="mb-3 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
            {isAuthenticated ? "Your creative space" : "The creative network"}
          </p>

          <h1 className="text-[2.5rem] sm:text-5xl lg:text-[3.5rem] leading-[1.04] font-semibold tracking-[-0.045em] text-white">
            {greeting}
          </h1>

          <p className="mt-4 max-w-lg mx-auto text-sm sm:text-[15px] leading-relaxed text-white/70">
            {isAuthenticated
              ? "Discover beautiful work, fresh ideas, and things worth creating."
              : "Discover beautiful work, meet creative minds, and share what inspires you."}
          </p>

          <motion.div
            animate={{ y: [0, 4, 0], opacity: [0.35, 0.7, 0.35] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="mt-6 flex justify-center"
          >
            <span className="w-[4px] h-[4px] rounded-full bg-white/70 shadow-[0_0_6px_rgba(255,255,255,0.5)]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}