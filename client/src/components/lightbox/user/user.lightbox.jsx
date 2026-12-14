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
//   hasNext = true,
//   hasPrev = true,
// }) {
//   if (!user) return null;

//   const followingCount = Math.floor(user.followers * 0.12);

//   // Animation variants for swapping users smoothly inside the card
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
//       className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-zinc-950/60 backdrop-blur-xl"
//     >
//       {/* 
//         Layout Wrapper: Stacks the Card and Controls Dock vertically.
//         Aligns children to the right (items-end) so the controls sit at the bottom right.
//       */}
//       <motion.div
//         initial={{ opacity: 0, scale: 0.96, y: 18 }}
//         animate={{ opacity: 1, scale: 1, y: 0 }}
//         exit={{ opacity: 0, scale: 0.96, y: 18 }}
//         transition={{ type: 'spring', stiffness: 260, damping: 24 }}
//         className="w-full max-w-4xl flex flex-col items-end gap-4"
//       >
        
//         {/* -------------------------------------------------
//             Main Lightbox Card
//         -------------------------------------------------- */}
//         <div
//           onClick={(e) => e.stopPropagation()} // Prevent clicks inside the card from closing the modal
//           className="relative w-full h-[80vh] md:h-[600px] overflow-hidden rounded-[2rem] bg-zinc-950/75 backdrop-blur-3xl border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.5)] text-white"
//         >
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={user.id}
//               variants={contentVariants}
//               initial="initial"
//               animate="animate"
//               exit="exit"
//               className="absolute inset-0 flex flex-col md:flex-row overflow-y-auto md:overflow-hidden no-scrollbar"
//             >
              
//               {/* Ambient Background */}
//               <div className="absolute inset-0 pointer-events-none overflow-hidden">
//                 <img
//                   src={user.avatar}
//                   alt=""
//                   className="absolute -top-20 -left-20 w-[60%] h-[70%] object-cover opacity-[0.15] blur-3xl scale-125"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-black/40" />
//               </div>

//               {/* -------------------------------------------------
//                   Profile Image (Left Desktop / Top Mobile)
//               -------------------------------------------------- */}
//               <div className="relative w-full h-[40vh] min-h-[350px] md:h-full md:w-[45%] flex-shrink-0">
//                 <img
//                   src={user.avatar}
//                   alt={user.name}
//                   className="absolute inset-0 w-full h-full object-cover"
//                 />
                
//                 {/* Overlays for seamless blending */}
//                 <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-black/10" />
//                 <div className="hidden md:block absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-zinc-950 via-zinc-950/20 to-transparent" />
//                 <div className="md:hidden absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-zinc-950 to-transparent" />

//                 {/* Minimal Artist Tag
//                 <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 text-xs text-white/90">
//                   <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
//                   {user.specialty || 'Artist'}
//                 </div> */}
//               </div>

//               {/* -------------------------------------------------
//                   Profile Information (Right Desktop / Bottom Mobile)
//               -------------------------------------------------- */}
//               <div className="relative w-full md:w-[55%] flex flex-col p-6 sm:p-8 lg:p-10 pt-0 md:pt-10 overflow-y-auto no-scrollbar pb-10">
                
//                 {/* Identity */}
//                 <div className="mb-6 mt-2 md:mt-0">
//                   <div className="flex items-center gap-2 mb-1.5">
//                     <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
//                       {user.name}
//                     </h2>
//                     {user.isPopular && <BadgeCheck className="w-6 h-6 text-white/90" />}
//                   </div>
//                   <p className="text-sm md:text-base text-white/60 mb-3 font-medium">
//                     {user.role}
//                   </p>
//                   <div className="flex items-center gap-1.5 text-xs text-white/40">
//                     <MapPin className="w-3.5 h-3.5" />
//                     {user.location}
//                   </div>
//                 </div>

//                 {/* Bio */}
//                 <p className="text-sm sm:text-[15px] leading-relaxed text-white/70 font-light mb-8 max-w-lg">
//                   {user.bio}
//                 </p>

//                 {/* Stats */}
//                 <div className="flex items-center gap-8 mb-8">
//                   <div>
//                     <div className="text-2xl font-semibold tracking-tight text-white">
//                       {followingCount.toLocaleString()}
//                     </div>
//                     <div className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/40 font-semibold">
//                       Following
//                     </div>
//                   </div>
//                   <div className="w-px h-10 bg-white/10" />
//                   <div>
//                     <div className="text-2xl font-semibold tracking-tight text-white">
//                       {user.followers.toLocaleString()}
//                     </div>
//                     <div className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/40 font-semibold">
//                       Followers
//                     </div>
//                   </div>
//                 </div>

//                 {/* Interests */}
//                 <div className="mb-10">
//                   <h3 className="mb-3 text-[10px] uppercase tracking-[0.18em] text-white/40 font-semibold">
//                     Interests
//                   </h3>
//                   <div className="flex flex-wrap gap-2">
//                     {user.interests.map((tag, idx) => (
//                       <span
//                         key={idx}
//                         className="px-3.5 py-1.5 rounded-lg bg-white/[0.05] border border-white/[0.08] text-xs font-medium text-white/70 backdrop-blur-md"
//                       >
//                         {tag}
//                       </span>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Actions */}
//                 <div className="mt-auto flex gap-3 w-full max-w-sm">
//                   <button
//                     onClick={() => onFollow(user.id)}
//                     className={`flex-1 h-12 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold transition-all ${
//                       isFollowing
//                         ? 'bg-white/10 hover:bg-white/15 border border-white/20 text-white'
//                         : 'bg-white hover:bg-zinc-200 text-zinc-950 shadow-lg'
//                     }`}
//                   >
//                     <UserPlus className="w-4 h-4" />
//                     {isFollowing ? 'Following' : 'Follow'}
//                   </button>

//                   <button className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/5 hover:bg-white/15 border border-white/10 text-white/80 hover:text-white transition-all">
//                     <MessageCircle className="w-5 h-5" />
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           </AnimatePresence>

//           {/* Bottom glass highlight inside the card */}
//           <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent z-50 pointer-events-none" />
//         </div>

//         {/* -------------------------------------------------
//             External Controls Dock (Bottom Right)
//         -------------------------------------------------- */}
//         <div 
//           onClick={(e) => e.stopPropagation()} 
//           className="flex items-center gap-1.5 p-1.5 rounded-full bg-zinc-900/60 backdrop-blur-3xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)] z-50"
//         >
//           <button
//             onClick={onPrev}
//             disabled={!hasPrev}
//             className="w-8 h-8 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
//             aria-label="Previous Creator"
//           >
//             <ChevronLeft className="w-5 h-5 pr-0.5" />
//           </button>
          
//           <button
//             onClick={onNext}
//             disabled={!hasNext}
//             className="w-8 h-8 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
//             aria-label="Next Creator"
//           >
//             <ChevronRight className="w-5 h-5 pl-0.5" />
//           </button>
          
//           {/* Vertical Divider */}
//           <div className="w-px h-6 bg-white/15 mx-1" />
          
//           <button
//             onClick={onClose}
//             className="w-8 h-8 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all"
//             aria-label="Close Lightbox"
//           >
//             <X className="w-4 h-4" />
//           </button>
//         </div>

//       </motion.div>

//       <style jsx>{`
//         .no-scrollbar::-webkit-scrollbar { display: none; }
//         .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
//       `}</style>
//     </motion.div>
//   );
// }


import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  MapPin,
  MessageCircle,
  UserPlus,
  Check,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Share2,
} from 'lucide-react';

const noScrollbar = '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden';

export default function UserLightbox({
  user,
  onClose,
  onFollow,
  isFollowing,
  onNext,
  onPrev,
  onMessage,
  hasNext = true,
  hasPrev = true,
}) {
  const [copied, setCopied] = useState(false);

  // Reset copied state when switching users
  useEffect(() => {
    setCopied(false);
  }, [user?.id]);

  // Keyboard navigation + body scroll lock
  useEffect(() => {
    if (!user) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
      if (e.key === 'ArrowRight' && hasNext) onNext?.();
      if (e.key === 'ArrowLeft' && hasPrev) onPrev?.();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [user, onClose, onNext, onPrev, hasNext, hasPrev]);

  if (!user) return null;

  const followingCount = Math.floor(user.followers * 0.12);

  const handleShare = async () => {
    const profileUrl = `${window.location.origin}/profile/${user.id}`;
    const shareData = {
      title: `${user.name} — ${user.role}`,
      text: `Check out ${user.name} (${user.role}) on Doxtell`,
      url: profileUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(profileUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard is unavailable
      window.prompt('Copy profile link:', profileUrl);
    }
  };

  const contentVariants = {
    initial: { opacity: 0, scale: 0.985 },
    animate: { opacity: 1, scale: 1, transition: { duration: 0.22, ease: 'easeOut' } },
    exit: { opacity: 0, scale: 0.985, transition: { duration: 0.15, ease: 'easeIn' } },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/65 p-3 backdrop-blur-xl sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 14 }}
        transition={{ type: 'spring', stiffness: 300, damping: 26 }}
        className="flex w-full max-w-4xl flex-col items-end gap-3"
      >
        {/* -------------------------------------------------
            Main Lightbox Card
        -------------------------------------------------- */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative h-[82dvh] w-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-zinc-950/80 text-white shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-3xl md:h-[560px]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={user.id}
              variants={contentVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className={`absolute inset-0 flex flex-col overflow-y-auto md:flex-row md:overflow-hidden ${noScrollbar}`}
            >
              {/* Subtle Ambient Glow */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <img
                  src={user.avatar}
                  alt=""
                  className="absolute -left-20 -top-20 h-[65%] w-[55%] scale-125 object-cover opacity-[0.14] blur-3xl"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-black/40" />
              </div>

              {/* -------------------------------------------------
                  Profile Image (Left Desktop / Top Mobile)
              -------------------------------------------------- */}
              <div className="relative h-[34vh] min-h-[240px] w-full shrink-0 md:h-full md:w-[44%]">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="absolute inset-0 h-full w-full object-cover"
                />

                {/* Seamless Edge Blend */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-black/15" />
                <div className="hidden md:block absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-zinc-950 via-zinc-950/25 to-transparent" />
                <div className="md:hidden absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-zinc-950 to-transparent" />

                {/* Specialty Tag */}
                {user.specialty && (
                  <div className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-black/45 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md md:bottom-6 md:left-6">
                    {user.specialty}
                  </div>
                )}
              </div>

              {/* -------------------------------------------------
                  Profile Information (Right Desktop / Bottom Mobile)
              -------------------------------------------------- */}
              <div className={`relative flex w-full flex-col overflow-y-auto p-5 pb-7 pt-2 sm:p-8 md:w-[56%] md:pt-8 ${noScrollbar}`}>
                {/* Identity */}
                <div className="mb-4">
                  <div className="flex items-center gap-2">
                    <h2 className="truncate text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                      {user.name}
                    </h2>
                    {user.isPopular && (
                      <BadgeCheck className="h-5 w-5 shrink-0 text-white/90" />
                    )}
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-white/60">
                    {user.role}
                  </p>
                  <div className="mt-1.5 flex items-center gap-1.5 text-xs text-white/45">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>{user.location}</span>
                  </div>
                </div>

                {/* Bio */}
                <p className="mb-6 max-w-lg text-sm leading-relaxed text-white/75">
                  {user.bio}
                </p>

                {/* Stats */}
                <div className="mb-6 flex items-center gap-7">
                  <div>
                    <div className="text-xl font-semibold tracking-tight text-white">
                      {followingCount.toLocaleString()}
                    </div>
                    <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
                      Following
                    </div>
                  </div>
                  <div className="h-8 w-px bg-white/10" />
                  <div>
                    <div className="text-xl font-semibold tracking-tight text-white">
                      {user.followers.toLocaleString()}
                    </div>
                    <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
                      Followers
                    </div>
                  </div>
                </div>

                {/* Interests */}
                <div className="mb-7">
                  <h3 className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
                    Interests
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {user.interests.map((tag, idx) => (
                      <span
                        key={idx}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.05] px-3 py-1 text-xs font-medium text-white/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-auto flex w-full max-w-sm items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onFollow(user.id)}
                    className={`flex h-11 flex-1 items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-all ${
                      isFollowing
                        ? 'border border-white/20 bg-white/10 text-white hover:bg-white/15'
                        : 'bg-white text-zinc-950 shadow-md hover:bg-zinc-200'
                    }`}
                  >
                    {isFollowing ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <UserPlus className="h-4 w-4" />
                    )}
                    {isFollowing ? 'Following' : 'Follow'}
                  </button>

                  <button
                    type="button"
                    onClick={() => onMessage?.(user)}
                    aria-label={`Message ${user.name}`}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80 transition-all hover:bg-white/15 hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleShare}
                    aria-label={copied ? 'Link copied' : `Share ${user.name}`}
                    className={`flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl border transition-all ${
                      copied
                        ? 'border-emerald-400/30 bg-emerald-500/15 px-3 text-xs font-semibold text-emerald-300'
                        : 'w-11 border-white/10 bg-white/5 text-white/80 hover:bg-white/15 hover:text-white'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <Share2 className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Subtle bottom glass edge */}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-50 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>

        {/* -------------------------------------------------
            External Controls Dock (Bottom Right)
        -------------------------------------------------- */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="z-50 flex items-center gap-1 rounded-full border border-white/10 bg-zinc-900/70 p-1.5 shadow-[0_10px_40px_rgba(0,0,0,0.5)] backdrop-blur-3xl"
        >
          <button
            type="button"
            onClick={onPrev}
            disabled={!hasPrev}
            className="flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition-all hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent"
            aria-label="Previous Creator"
          >
            <ChevronLeft className="h-5 w-5 pr-0.5" />
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={!hasNext}
            className="flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition-all hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent"
            aria-label="Next Creator"
          >
            <ChevronRight className="h-5 w-5 pl-0.5" />
          </button>

          <div className="mx-1 h-5 w-px bg-white/15" />

          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition-all hover:bg-white/10 hover:text-white"
            aria-label="Close Lightbox"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}