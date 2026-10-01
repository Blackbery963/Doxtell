// // // import React from 'react';
// // // import { motion } from 'framer-motion';
// // // import { X, MapPin, Users, MessageCircle, UserPlus, BadgeCheck } from 'lucide-react';

// // // export default function UserLightbox({ user, onClose, onFollow, isFollowing }) {
// // //   if (!user) return null;

// // //   const followingCount = Math.floor(user.followers * 0.12);

// // //   return (
// // //     <motion.div
// // //       initial={{ opacity: 0 }}
// // //       animate={{ opacity: 1 }}
// // //       exit={{ opacity: 0 }}
// // //       onClick={onClose}
// // //       className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-900/60 dark:bg-black/60 backdrop-blur-sm"
// // //     >
// // //       <motion.div
// // //         initial={{ scale: 0.95, opacity: 0, y: 20 }}
// // //         animate={{ scale: 1, opacity: 1, y: 0 }}
// // //         exit={{ scale: 0.95, opacity: 0, y: 20 }}
// // //         transition={{ type: 'spring', damping: 25, stiffness: 300 }}
// // //         onClick={(e) => e.stopPropagation()}
// // //         className="relative w-full max-w-3xl bg-white/90 dark:bg-zinc-900/90 backdrop-blur-2xl border border-white dark:border-zinc-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row"
// // //       >
// // //         {/* Close Button (Floating) */}
// // //         <button
// // //           onClick={onClose}
// // //           className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/50 dark:bg-zinc-900/50 hover:bg-white dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all backdrop-blur-md"
// // //         >
// // //           <X className="h-5 w-5" />
// // //         </button>

// // //         {/* Left/Top Side: Full Image */}
// // //         <div className="relative w-full md:w-2/5 h-72 md:h-auto flex-shrink-0">
// // //           <img
// // //             src={user.avatar}
// // //             alt={user.name}
// // //             className="absolute inset-0 w-full h-full object-cover"
// // //           />
// // //           {/* Mobile gradient blend */}
// // //           <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/90 dark:from-zinc-900/90 to-transparent md:hidden" />
// // //           {/* Desktop gradient blend */}
// // //           <div className="hidden md:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white/90 dark:from-zinc-900/90 to-transparent" />
// // //         </div>

// // //         {/* Right/Bottom Side: Content */}
// // //         <div className="w-full md:w-3/5 p-6 md:p-8 lg:p-10 flex flex-col relative z-10">
          
// // //           {/* Header Info */}
// // //           <div className="mb-6">
// // //             <div className="flex items-center gap-2 mb-1">
// // //               <h2 className="text-2xl sm:text-3xl font-semibold text-zinc-900 dark:text-white tracking-tight">
// // //                 {user.name}
// // //               </h2>
// // //               {user.isPopular && <BadgeCheck className="w-6 h-6 text-zinc-900 dark:text-white" />}
// // //             </div>
// // //             <p className="text-base text-zinc-500 dark:text-zinc-400 font-medium mb-3">
// // //               {user.role}
// // //             </p>
// // //             <div className="flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-500">
// // //               <MapPin className="h-4 w-4" />
// // //               {user.location}
// // //             </div>
// // //           </div>

// // //           {/* Bio */}
// // //           <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed font-light mb-8">
// // //             {user.bio}
// // //           </p>

// // //           {/* Stats & Interests Box */}
// // //           <div className="bg-zinc-100/50 dark:bg-zinc-800/30 rounded-2xl p-5 mb-8 border border-zinc-200/50 dark:border-zinc-700/50">
// // //             <div className="flex gap-8 mb-5 pb-5 border-b border-zinc-200 dark:border-zinc-700/50">
// // //               <div className="flex flex-col">
// // //                 <span className="text-2xl font-semibold text-zinc-900 dark:text-white tracking-tight">
// // //                   {followingCount.toLocaleString()}
// // //                 </span>
// // //                 <span className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wider font-medium mt-1">
// // //                   Following
// // //                 </span>
// // //               </div>
// // //               <div className="flex flex-col">
// // //                 <span className="text-2xl font-semibold text-zinc-900 dark:text-white tracking-tight">
// // //                   {user.followers.toLocaleString()}
// // //                 </span>
// // //                 <span className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wider font-medium mt-1">
// // //                   Followers
// // //                 </span>
// // //               </div>
// // //             </div>

// // //             <div>
// // //               <h3 className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wider font-medium mb-3">
// // //                 Interests
// // //               </h3>
// // //               <div className="flex flex-wrap gap-2">
// // //                 {user.interests.map((tag, idx) => (
// // //                   <span
// // //                     key={idx}
// // //                     className="px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 shadow-sm"
// // //                   >
// // //                     {tag}
// // //                   </span>
// // //                 ))}
// // //               </div>
// // //             </div>
// // //           </div>

// // //           {/* Actions */}
// // //           <div className="mt-auto grid grid-cols-2 gap-3">
// // //             <button
// // //               onClick={() => onFollow(user.id)}
// // //               className={`py-3 px-4 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-sm ${
// // //                 isFollowing
// // //                   ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-700'
// // //                   : 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:opacity-90'
// // //               }`}
// // //             >
// // //               <UserPlus className="h-4 w-4" />
// // //               {isFollowing ? 'Following' : 'Follow'}
// // //             </button>
// // //             <button
// // //               className="py-3 px-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white text-sm font-semibold hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all flex items-center justify-center gap-2 shadow-sm"
// // //             >
// // //               <MessageCircle className="h-4 w-4" />
// // //               Message
// // //             </button>
// // //           </div>
// // //         </div>
// // //       </motion.div>
// // //     </motion.div>
// // //   );
// // // }



// import React from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   X,
//   MapPin,
//   MessageCircle,
//   UserPlus,
//   BadgeCheck,
//   ChevronLeft,
//   ChevronRight
// } from 'lucide-react';

// export default function UserLightbox({
//   user,
//   onClose,
//   onFollow,
//   isFollowing,
//   onNext,
//   onPrev,
//   hasNext = true, // Pass these from your parent component
//   hasPrev = true,
// }) {
//   if (!user) return null;

//   const followingCount = Math.floor(user.followers * 0.12);

//   // Animation variants for swapping users smoothly
//   const contentVariants = {
//     initial: { opacity: 0, scale: 0.98, filter: 'blur(4px)' },
//     animate: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: 0.3, ease: 'easeOut' } },
//     exit: { opacity: 0, scale: 0.98, filter: 'blur(4px)', transition: { duration: 0.2, ease: 'easeIn' } }
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       onClick={onClose}
//       className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/60 backdrop-blur-xl"
//     >

//       <motion.div
//         initial={{ opacity: 0, scale: 0.96, y: 18 }}
//         animate={{ opacity: 1, scale: 1, y: 0 }}
//         exit={{ opacity: 0, scale: 0.96, y: 18 }}
//         transition={{ type: 'spring', stiffness: 260, damping: 24 }}
//         onClick={(e) => e.stopPropagation()}
//         className="relative w-full max-w-4xl h-[85vh] md:h-[550px] overflow-hidden rounded-[2rem] bg-zinc-950/75 backdrop-blur-3xl border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.5)] text-white"
//       >
        
//         {/* -------------------------------------------------
//             Navigation & Controls (Fixed over content)
//         -------------------------------------------------- */}

//         {hasPrev && (
//           <button
//             onClick={onPrev}
//             className="absolute right-6 md:right-18 -bottom-6 -translate-y-1/2 z-40 w-8 h-8 rounded-full flex items-center justify-center bg-zinc-900/40 hover:bg-white/20 border border-white/10 text-white/70 hover:text-white backdrop-blur-xl transition-all duration-200 shadow-lg"
//           >
//             <ChevronLeft className="w-5 h-5 pr-0.5" />
//           </button>
//         )}

//         {hasNext && (
//           <button
//             onClick={onNext}
//             className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full flex items-center justify-center bg-zinc-900/40 hover:bg-white/20 border border-white/10 text-white/70 hover:text-white backdrop-blur-xl transition-all duration-200 shadow-lg"
//           >
//             <ChevronRight className="w-5 h-5 pl-0.5" />
//           </button>
//         )}
        
        
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 md:top-5 md:right-5 z-40 w-9 h-9 rounded-full flex items-center justify-center bg-zinc-900/40 hover:bg-white/20 border border-white/10 text-white/70 hover:text-white backdrop-blur-xl transition-all duration-200"
//         >
//           <X className="w-4 h-4" />
//         </button>


//         {/* -------------------------------------------------
//             Animated Content Wrapper (Swaps on User Change)
//         -------------------------------------------------- */}
        
//         <AnimatePresence mode="wait">
//           <motion.div
//             key={user.id}
//             variants={contentVariants}
//             initial="initial"
//             animate="animate"
//             exit="exit"
//             className="absolute inset-0 flex flex-col md:flex-row overflow-y-auto md:overflow-hidden no-scrollbar"
//           >
            
//             {/* Ambient Background (Tied to user image) */}
//             <div className="absolute inset-0 pointer-events-none overflow-hidden">
//               <img
//                 src={user.avatar}
//                 alt=""
//                 className="absolute -top-20 -left-20 w-[60%] h-[70%] object-cover opacity-[0.15] blur-3xl scale-125"
//               />
//               <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-black/40" />
//             </div>

//             {/* -------------------------------------------------
//                 Profile Image (Left Desktop / Top Mobile)
//             -------------------------------------------------- */}
//             <div className="relative w-full h-[45vh] min-h-[300px] md:h-full md:w-[45%] flex-shrink-0">
//               <img
//                 src={user.avatar}
//                 alt={user.name}
//                 className="absolute inset-0 w-full h-full object-cover"
//               />
              
//               {/* Overlays for seamless blending */}
//               <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-black/10" />
//               <div className="hidden md:block absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-zinc-950 via-zinc-950/20 to-transparent" />
//               <div className="md:hidden absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-zinc-950 to-transparent" />

//               {/* Minimal Artist Tag */}
//               <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 text-xs text-white/90">
//                 <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
//                 {user.specialty || 'Artist'}
//               </div>
//             </div>

//             {/* -------------------------------------------------
//                 Profile Information (Right Desktop / Bottom Mobile)
//             -------------------------------------------------- */}
//             <div className="relative w-full md:w-[55%] flex flex-col p-6 sm:p-8 lg:p-10 pt-0 md:pt-10 overflow-y-auto no-scrollbar pb-24 md:pb-10">
              
//               {/* Identity */}
//               <div className="mb-6 mt-2 md:mt-0">
//                 <div className="flex items-center gap-2 mb-1.5">
//                   <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
//                     {user.name}
//                   </h2>
//                   {user.isPopular && <BadgeCheck className="w-6 h-6 text-white/90" />}
//                 </div>
//                 <p className="text-sm md:text-base text-white/60 mb-3 font-medium">
//                   {user.role}
//                 </p>
//                 <div className="flex items-center gap-1.5 text-xs text-white/40">
//                   <MapPin className="w-3.5 h-3.5" />
//                   {user.location}
//                 </div>
//               </div>

//               {/* Bio */}
//               <p className="text-sm sm:text-[15px] leading-relaxed text-white/70 font-light mb-8 max-w-lg">
//                 {user.bio}
//               </p>

//               {/* Stats */}
//               <div className="flex items-center gap-8 mb-8">
//                 <div>
//                   <div className="text-2xl font-semibold tracking-tight text-white">
//                     {followingCount.toLocaleString()}
//                   </div>
//                   <div className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/40 font-semibold">
//                     Following
//                   </div>
//                 </div>
//                 <div className="w-px h-10 bg-white/10" />
//                 <div>
//                   <div className="text-2xl font-semibold tracking-tight text-white">
//                     {user.followers.toLocaleString()}
//                   </div>
//                   <div className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/40 font-semibold">
//                     Followers
//                   </div>
//                 </div>
//               </div>

//               {/* Interests */}
//               <div className="mb-10">
//                 <h3 className="mb-3 text-[10px] uppercase tracking-[0.18em] text-white/40 font-semibold">
//                   Interests
//                 </h3>
//                 <div className="flex flex-wrap gap-2">
//                   {user.interests.map((tag, idx) => (
//                     <span
//                       key={idx}
//                       className="px-3.5 py-1.5 rounded-lg bg-white/[0.05] border border-white/[0.08] text-xs font-medium text-white/70 backdrop-blur-md"
//                     >
//                       {tag}
//                     </span>
//                   ))}
//                 </div>
//               </div>

//               {/* Actions */}
//               <div className="mt-auto flex gap-3 w-full max-w-sm">
//                 <button
//                   onClick={() => onFollow(user.id)}
//                   className={`flex-1 h-12 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold transition-all ${
//                     isFollowing
//                       ? 'bg-white/10 hover:bg-white/15 border border-white/20 text-white'
//                       : 'bg-white hover:bg-zinc-200 text-zinc-950 shadow-lg'
//                   }`}
//                 >
//                   <UserPlus className="w-4 h-4" />
//                   {isFollowing ? 'Following' : 'Follow'}
//                 </button>

//                 <button className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/5 hover:bg-white/15 border border-white/10 text-white/80 hover:text-white transition-all">
//                   <MessageCircle className="w-5 h-5" />
//                 </button>
//               </div>
//             </div>
//           </motion.div>
//         </AnimatePresence>

//         {/* Bottom glass highlight */}
//         <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent z-50 pointer-events-none" />
//       </motion.div>

//       <style jsx>{`
//         .no-scrollbar::-webkit-scrollbar { display: none; }
//         .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
//       `}</style>
//     </motion.div>
//   );
// }

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  MapPin,
  MessageCircle,
  UserPlus,
  BadgeCheck,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function UserLightbox({
  user,
  onClose,
  onFollow,
  isFollowing,
  onNext,
  onPrev,
  hasNext = true,
  hasPrev = true,
}) {
  if (!user) return null;

  const followingCount = Math.floor(user.followers * 0.12);

  // Animation variants for swapping users smoothly inside the card
  const contentVariants = {
    initial: { opacity: 0, scale: 0.98, filter: 'blur(4px)' },
    animate: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: 0.3, ease: 'easeOut' } },
    exit: { opacity: 0, scale: 0.98, filter: 'blur(4px)', transition: { duration: 0.2, ease: 'easeIn' } }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/60 backdrop-blur-xl"
    >
      {/* 
        Layout Wrapper: Stacks the Card and Controls Dock vertically.
        Aligns children to the right (items-end) so the controls sit at the bottom right.
      */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 18 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="w-full max-w-4xl flex flex-col items-end gap-4"
      >
        
        {/* -------------------------------------------------
            Main Lightbox Card
        -------------------------------------------------- */}
        <div
          onClick={(e) => e.stopPropagation()} // Prevent clicks inside the card from closing the modal
          className="relative w-full h-[80vh] md:h-[600px] overflow-hidden rounded-[2rem] bg-zinc-950/75 backdrop-blur-3xl border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.5)] text-white"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={user.id}
              variants={contentVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="absolute inset-0 flex flex-col md:flex-row overflow-y-auto md:overflow-hidden no-scrollbar"
            >
              
              {/* Ambient Background */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <img
                  src={user.avatar}
                  alt=""
                  className="absolute -top-20 -left-20 w-[60%] h-[70%] object-cover opacity-[0.15] blur-3xl scale-125"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-black/40" />
              </div>

              {/* -------------------------------------------------
                  Profile Image (Left Desktop / Top Mobile)
              -------------------------------------------------- */}
              <div className="relative w-full h-[40vh] min-h-[350px] md:h-full md:w-[45%] flex-shrink-0">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Overlays for seamless blending */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-black/10" />
                <div className="hidden md:block absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-zinc-950 via-zinc-950/20 to-transparent" />
                <div className="md:hidden absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-zinc-950 to-transparent" />

                {/* Minimal Artist Tag
                <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 text-xs text-white/90">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                  {user.specialty || 'Artist'}
                </div> */}
              </div>

              {/* -------------------------------------------------
                  Profile Information (Right Desktop / Bottom Mobile)
              -------------------------------------------------- */}
              <div className="relative w-full md:w-[55%] flex flex-col p-6 sm:p-8 lg:p-10 pt-0 md:pt-10 overflow-y-auto no-scrollbar pb-10">
                
                {/* Identity */}
                <div className="mb-6 mt-2 md:mt-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                      {user.name}
                    </h2>
                    {user.isPopular && <BadgeCheck className="w-6 h-6 text-white/90" />}
                  </div>
                  <p className="text-sm md:text-base text-white/60 mb-3 font-medium">
                    {user.role}
                  </p>
                  <div className="flex items-center gap-1.5 text-xs text-white/40">
                    <MapPin className="w-3.5 h-3.5" />
                    {user.location}
                  </div>
                </div>

                {/* Bio */}
                <p className="text-sm sm:text-[15px] leading-relaxed text-white/70 font-light mb-8 max-w-lg">
                  {user.bio}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-8 mb-8">
                  <div>
                    <div className="text-2xl font-semibold tracking-tight text-white">
                      {followingCount.toLocaleString()}
                    </div>
                    <div className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/40 font-semibold">
                      Following
                    </div>
                  </div>
                  <div className="w-px h-10 bg-white/10" />
                  <div>
                    <div className="text-2xl font-semibold tracking-tight text-white">
                      {user.followers.toLocaleString()}
                    </div>
                    <div className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/40 font-semibold">
                      Followers
                    </div>
                  </div>
                </div>

                {/* Interests */}
                <div className="mb-10">
                  <h3 className="mb-3 text-[10px] uppercase tracking-[0.18em] text-white/40 font-semibold">
                    Interests
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {user.interests.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3.5 py-1.5 rounded-lg bg-white/[0.05] border border-white/[0.08] text-xs font-medium text-white/70 backdrop-blur-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-auto flex gap-3 w-full max-w-sm">
                  <button
                    onClick={() => onFollow(user.id)}
                    className={`flex-1 h-12 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold transition-all ${
                      isFollowing
                        ? 'bg-white/10 hover:bg-white/15 border border-white/20 text-white'
                        : 'bg-white hover:bg-zinc-200 text-zinc-950 shadow-lg'
                    }`}
                  >
                    <UserPlus className="w-4 h-4" />
                    {isFollowing ? 'Following' : 'Follow'}
                  </button>

                  <button className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/5 hover:bg-white/15 border border-white/10 text-white/80 hover:text-white transition-all">
                    <MessageCircle className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom glass highlight inside the card */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent z-50 pointer-events-none" />
        </div>

        {/* -------------------------------------------------
            External Controls Dock (Bottom Right)
        -------------------------------------------------- */}
        <div 
          onClick={(e) => e.stopPropagation()} 
          className="flex items-center gap-1.5 p-1.5 rounded-full bg-zinc-900/60 backdrop-blur-3xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)] z-50"
        >
          <button
            onClick={onPrev}
            disabled={!hasPrev}
            className="w-8 h-8 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
            aria-label="Previous Creator"
          >
            <ChevronLeft className="w-5 h-5 pr-0.5" />
          </button>
          
          <button
            onClick={onNext}
            disabled={!hasNext}
            className="w-8 h-8 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
            aria-label="Next Creator"
          >
            <ChevronRight className="w-5 h-5 pl-0.5" />
          </button>
          
          {/* Vertical Divider */}
          <div className="w-px h-6 bg-white/15 mx-1" />
          
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all"
            aria-label="Close Lightbox"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

      </motion.div>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </motion.div>
  );
}