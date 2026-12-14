// // // import { useState, useEffect, useRef } from "react";
// // // import { Heart, Share2, MoreVertical, Send, Eye, Bookmark, ChevronLeft, ChevronRight, Loader2, Flag, EyeOff, Link2, UserPlus, MessageCircle } from "lucide-react";
// // // import { toast } from "sonner";
// // // import { getProfileInfo } from "../../service/profile.service";

// // // const FeedCard = ({ post, isLoading = false, onShareClick, onLikeClick, onCommentClick }) => {
// // //   const [isLiked, setIsLiked] = useState(post?.liked || false);
// // //   const [likeCount, setLikeCount] = useState(post?.likes || 0);
// // //   const [isSaved, setIsSaved] = useState(post?.saved || false);
// // //   const [currentIdx, setCurrentIdx] = useState(0);
// // //   const [loadedImages, setLoadedImages] = useState({}); 

// // //   const [user, setUser] = useState(null);
  
// // //   const [isMenuOpen, setIsMenuOpen] = useState(false);
// // //   const menuRef = useRef(null);

// // //   const images = post?.mediaFiles?.map(media => media.url) || [];
// // //   const hasMultipleImages =  images.length > 1;

// // //   useEffect(() => {
// // //     const handleClickOutside = (event) => {
// // //       if (menuRef.current && !menuRef.current.contains(event.target)) {
// // //         setIsMenuOpen(false);
// // //       }
// // //     };
// // //     document.addEventListener("mousedown", handleClickOutside);
// // //     return () => document.removeEventListener("mousedown", handleClickOutside);
// // //   }, []);

// // //   const handleLike = () => {
// // //     setIsLiked((prev) => {
// // //       const newState = !prev;
// // //       if (newState) toast.success("Added to favorites");
// // //       else toast("Removed from favorites");
// // //       return newState;
// // //     });
// // //     setLikeCount((prev) => (isLiked ? prev - 1 : prev + 1));
// // //   };

// // //   const handleSave = () => {
// // //     setIsSaved((prev) => {
// // //       const newState = !prev;
// // //       if (newState) toast.success("Saved to bookmarks");
// // //       else toast("Removed from bookmarks");
// // //       return newState;
// // //     });
// // //   };

// // //   const handlePrevImage = (e) => {
// // //     e.stopPropagation();
// // //     if (currentIdx > 0) setCurrentIdx((prev) => prev - 1);
// // //   };

// // //   const handleNextImage = (e) => {
// // //     e.stopPropagation();
// // //     if (currentIdx < images.length - 1) setCurrentIdx((prev) => prev + 1);
// // //   };

// // //   const handleCopyLink = () => {
// // //     setIsMenuOpen(false);
// // //     navigator.clipboard.writeText(`${window.location.origin}/media/${post?._id || post?.id}`);
// // //     toast.success("Link copied to clipboard");
// // //   };

// // //   const handleMenuAction = (actionName) => {
// // //     setIsMenuOpen(false);
// // //     toast(actionName);
// // //   };

// // //   useEffect(() => {
// // //     const fetchUser = async () => {
// // //       try {
// // //         const userData = await getProfileInfo();
// // //         if (userData?.user?.username) {
// // //           setUser(userData.user);
// // //         }
// // //       } catch (error) {
// // //         console.error("Failed to fetch user", error);
// // //       }
// // //     };
// // //     fetchUser();
// // //   }, []); 

// // //   // Reverted to your exact original glassPanel properties
// // //   const glassPanel =
// // //     "bg-white/80 dark:bg-zinc-900/70 backdrop-blur-md border border-zinc-200/70 dark:border-zinc-700/40 shadow-[0_1px_3px_rgba(0,0,0,0.06)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.3)]";

// // //   if (isLoading) {
// // //     return (
// // //       <div className="w-full max-w-lg mx-auto mb-10 flex flex-col gap-1.5">
// // //         <div className={`flex items-center px-4 rounded-xl gap-3 ${glassPanel}`} style={{ height: 58 }}>
// // //           <div className="w-9 h-9 rounded-full bg-zinc-200 dark:bg-zinc-800 animate-pulse shrink-0" />
// // //           <div className="flex flex-col gap-1.5 flex-1">
// // //             <div className="h-3.5 w-24 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
// // //             <div className="h-2.5 w-16 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
// // //           </div>
// // //         </div>
// // //         <div className="w-full rounded-lg bg-zinc-200 dark:bg-zinc-800 animate-pulse border border-zinc-100/80 dark:border-zinc-800/60" style={{ aspectRatio: "4/3" }} />
// // //       </div>
// // //     );
// // //   }

// // //   const displayAvatar = post?.avatar || user?.profileImage || user?.avatar;
// // //   const displayArtist = post?.artist || user?.username || "Unknown Artist";
// // //   const displayMedium = post?.profession || user?.profession || "Digital Art";
// // //   const commentAvatar = user?.profileImage || user?.avatar || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=60&q=80";

// // //   return (
// // //     <div className="w-full max-w-lg mx-auto mb-4 flex flex-col gap-1.5 transition-all duration-300 hover:-translate-y-0.5">

// // //       {/* HEADER - Reverted to original compact paddings */}
// // //       <div className={`flex items-center justify-between px-4 rounded-xl ${glassPanel} relative z-30`} style={{ height: 58 }}>
// // //         <div className="flex items-center gap-3">
// // //           <img 
// // //             src={displayAvatar} 
// // //             alt={displayArtist} 
// // //             className="w-9 h-9 rounded-full object-cover border border-zinc-200/80 dark:border-zinc-700/50 flex-shrink-0 cursor-pointer" 
// // //             onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"; }} 
// // //           />
// // //           <div className="flex flex-col gap-0.5 leading-none">
// // //             {/* Kept text visibility improvements but original sizes */}
// // //             <span className="text-[14px] text-start font-bold tracking-tight text-zinc-900 dark:text-zinc-50 font-Quicksand hover:underline cursor-pointer">
// // //               {displayArtist}
// // //             </span>
// // //             <span className="text-[11.5px] italic text-zinc-500 dark:text-zinc-400 text-start mt-0.5 font-Playfair">
// // //               {displayMedium}
// // //             </span>
// // //           </div>
// // //         </div>
        
// // //         <div className="flex items-center gap-3 relative" ref={menuRef}>
// // //           <button className="text-[12.5px] font-bold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors font-Quicksand">
// // //             Follow
// // //           </button>
// // //           <span className="inline-block w-px h-[14px] bg-zinc-200/80 dark:bg-zinc-700/50" />
          
// // //           <button 
// // //             onClick={() => setIsMenuOpen(!isMenuOpen)}
// // //             className={`p-1 rounded-md transition-colors ${isMenuOpen ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100" : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/50"}`}
// // //           >
// // //             <MoreVertical size={18} strokeWidth={2} />
// // //           </button>

// // //           {isMenuOpen && (
// // //             <div className="absolute right-0 top-full mt-2 w-48 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-700/60 shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.5)] rounded-xl py-1.5 z-50 transform origin-top-right transition-all">
// // //               <button onClick={() => handleMenuAction("You will see more posts like this")} className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 transition-colors font-Quicksand text-left">
// // //                 <UserPlus size={16} strokeWidth={2} className="text-zinc-500 dark:text-zinc-400" />
// // //                 Interested
// // //               </button>
// // //               <button onClick={() => handleMenuAction("Post hidden. We'll show you less of this.")} className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 transition-colors font-Quicksand text-left">
// // //                 <EyeOff size={16} strokeWidth={2} className="text-zinc-500 dark:text-zinc-400" />
// // //                 Not Interested
// // //               </button>
// // //               <button onClick={handleCopyLink} className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 transition-colors font-Quicksand text-left">
// // //                 <Link2 size={16} strokeWidth={2} className="text-zinc-500 dark:text-zinc-400" />
// // //                 Copy Link
// // //               </button>
// // //               <div className="h-px bg-zinc-200/80 dark:bg-zinc-700/60 my-1.5 mx-3" />
// // //               <button onClick={() => handleMenuAction("Thank you for reporting. Our team will review this.")} className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors font-Quicksand text-left">
// // //                 <Flag size={16} strokeWidth={2} />
// // //                 Report Post
// // //               </button>
// // //             </div>
// // //           )}
// // //         </div>
// // //       </div>

// // //       {/* ADAPTIVE IMAGE CAROUSEL - No fixed background, no letterboxing */}
// // //       {images.length > 0 && (
// // //         <div className="relative w-full overflow-hidden rounded-lg border border-zinc-100/80 dark:border-zinc-800/60 group z-10 flex items-start">
          
// // //           {!loadedImages[currentIdx] && (
// // //             <div className="absolute inset-0 flex items-center justify-center z-10 bg-zinc-100/50 dark:bg-zinc-900/50 backdrop-blur-sm min-h-[200px]">
// // //               <Loader2 className="animate-spin text-zinc-400 dark:text-zinc-500" size={24} />
// // //             </div>
// // //           )}

// // //           <div className="flex w-full transition-transform duration-500 ease-out items-start" style={{ transform: `translateX(-${currentIdx * 100}%)` }}>
// // //             {images.map((imgSrc, idx) => (
// // //               <img
// // //                 key={idx}
// // //                 src={imgSrc}
// // //                 alt={`${post?.title || 'Post'} Image ${idx + 1}`}
// // //                 onLoad={() => setLoadedImages(prev => ({ ...prev, [idx]: true }))}
// // //                 onError={() => setLoadedImages(prev => ({ ...prev, [idx]: true }))} 
// // //                 loading={idx === 0 ? "eager" : "lazy"}
// // //                 // Using w-full and h-auto allows the image's native aspect ratio to dictate the height perfectly
// // //                 className="w-full h-auto object-cover shrink-0 block"
// // //               />
// // //             ))}
// // //           </div>

// // //           {hasMultipleImages && (
// // //             <div className="absolute bottom-0 left-0 right-0 p-3 pt-12 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-end justify-between z-20">
// // //               <div className="flex-1" />
// // //               <div className="flex-1 flex justify-center items-center gap-1.5 pb-1">
// // //                 {images.map((_, index) => (
// // //                   <div key={index} className={`h-1.5 rounded-full transition-all duration-300 shadow-sm ${index === currentIdx ? "w-4 bg-white" : "w-1.5 bg-white/50"}`} />
// // //                 ))}
// // //               </div>
// // //               <div className="flex-1 flex justify-end items-center gap-2">
// // //                 <button onClick={handlePrevImage} disabled={currentIdx === 0} className="p-1.5 rounded-full bg-black/40 backdrop-blur-md text-white transition-all hover:bg-black/60 disabled:opacity-30 disabled:cursor-not-allowed">
// // //                   <ChevronLeft size={16} strokeWidth={2.5} />
// // //                 </button>
// // //                 <button onClick={handleNextImage} disabled={currentIdx === images.length - 1} className="p-1.5 rounded-full bg-black/40 backdrop-blur-md text-white transition-all hover:bg-black/60 disabled:opacity-30 disabled:cursor-not-allowed">
// // //                   <ChevronRight size={16} strokeWidth={2.5} />
// // //                 </button>
// // //               </div>
// // //             </div>
// // //           )}
// // //         </div>
// // //       )}

// // //       {/* METADATA - Reverted to exact original spacing constraints but bolder elements */}
// // //       <div className={`flex flex-col rounded-xl ${glassPanel} relative z-20`} style={{ padding: "14px 16px 16px", gap: 10 }}>
// // //         <div className="flex items-start justify-between gap-3">
// // //           <h2 className="flex-1 text-zinc-900 dark:text-zinc-50 leading-snug text-start" style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 16.5, fontWeight: 700, letterSpacing: "-0.01em" }}>
// // //             {post?.title || "Untitled"}
// // //           </h2>
// // //           <div className="flex items-center shrink-0 mt-0.5 -mr-1 gap-2"> 
            
// // //             <div className="flex items-center gap-1.5 group">
// // //               <button onClick={handleLike} className="transition-all active:scale-95 cursor-pointer flex items-center justify-center p-1 rounded-md hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60">
// // //                 <Heart size={18} strokeWidth={2} className={isLiked ? "text-[#b06060]" : "text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors"} style={{ fill: isLiked ? "#b06060" : "none" }} />
// // //               </button>
// // //               <button onClick={onLikeClick} className={`text-[12.5px] tabular-nums hover:underline cursor-pointer ${isLiked ? "text-[#b06060]" : "text-zinc-500 dark:text-zinc-300"}`} style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 700 }}>
// // //                 {likeCount.toLocaleString()}
// // //               </button>
// // //             </div>

// // //             <button onClick={onShareClick} className="p-1.5 cursor-pointer rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 transition-colors">
// // //               <Share2 size={18} strokeWidth={2} />
// // //             </button>
// // //             <button onClick={handleSave} className="p-1.5 cursor-pointer rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 transition-colors active:scale-95">
// // //               <Bookmark size={18} strokeWidth={2} className={isSaved ? "text-zinc-800 dark:text-zinc-200" : ""} style={{ fill: isSaved ? "currentColor" : "none" }} />
// // //             </button>
// // //           </div>
// // //         </div>

// // //         <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-start" style={{ fontFamily: "'Playfair Display', serif", fontSize: 13.5, lineHeight: 1.75 }}>
// // //           {post?.description || "Details coming soon!"}
// // //         </p>

// // //         <div className="flex flex-wrap items-center justify-between gap-2">
// // //           <div className="flex flex-wrap gap-2">
// // //             {post?.tags?.map((tag) => (
// // //               <span key={tag} className="text-zinc-600 dark:text-zinc-300 bg-zinc-100/50 dark:bg-zinc-800/50 px-1.5 py-0.5 rounded" style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 11.5, fontWeight: 600, letterSpacing: "0.02em" }}>
// // //                 #{tag}
// // //               </span>
// // //             ))}
// // //           </div>
// // //           <div className="flex items-center gap-1.5">
// // //             <Eye size={15} strokeWidth={2} className="text-zinc-400 dark:text-zinc-500" />
// // //             <span className="text-[12px] tabular-nums text-zinc-500 dark:text-zinc-400" style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 700 }}>
// // //               {post?.views?.toLocaleString()}
// // //             </span>
// // //           </div>
// // //         </div>

// // //         <div className="h-px bg-zinc-200/60 dark:bg-zinc-700/40 my-0.5" />

// // //         {/* PREMIUM COMMENT BUTTON COMPACT */}
// // //         <div 
// // //           onClick={onCommentClick} 
// // //           className="flex items-center justify-between cursor-pointer bg-zinc-50/50 dark:bg-zinc-800/30 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 transition-colors rounded-full px-3 py-1.5 group"
// // //         >
// // //           <div className="flex items-center gap-2.5">
// // //             <img 
// // //               src={commentAvatar} 
// // //               alt={user?.username || "You"} 
// // //               className="w-6 h-6 rounded-full object-cover border border-zinc-200/80 dark:border-zinc-700/50 flex-shrink-0" 
// // //             />
// // //             <span className="text-[13px] italic text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-colors font-Playfair">
// // //               Leave a quiet thought...
// // //             </span>
// // //           </div>
// // //           <MessageCircle className="text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors mr-1" size={16} strokeWidth={2} />
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default FeedCard;



// import { useState, useEffect, useRef, useCallback } from "react";
// import ReactPlayer from "react-player";
// import {
//   Heart,
//   Share2,
//   MoreVertical,
//   Eye,
//   Bookmark,
//   ChevronLeft,
//   ChevronRight,
//   Loader2,
//   Flag,
//   EyeOff,
//   Link2,
//   UserPlus,
//   MessageCircle,
//   ChevronDown,
//   ChevronUp,
//   Play,
//   Pause,
//   Volume2,
//   VolumeX,
//   Settings,
// } from "lucide-react";
// import { toast } from "sonner";
// import { getProfileInfo } from "../../service/profile.service";

// const isVideoMedia = (media) => {
//   if (!media) return false;
//   const url = typeof media === "string" ? media : media.url || "";
//   const type =
//     typeof media === "object"
//       ? media.type || media.mediaType || media.resource_type || ""
//       : "";
//   return (
//     type.toLowerCase().startsWith("video") ||
//     /\.(mp4|webm|ogg|mov|m3u8)(\?.*)?$/i.test(url)
//   );
// };

// const formatDuration = (seconds) => {
//   if (!seconds || Number.isNaN(seconds)) return "0:00";
//   const mins = Math.floor(seconds / 60);
//   const secs = Math.floor(seconds % 60);
//   return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
// };

// const CustomVideoPlayer = ({ src, isActive, onReady }) => {
//   const containerRef = useRef(null);
//   const playerRef = useRef(null);
//   const hideTimerRef = useRef(null);
//   const lastPointerTypeRef = useRef("mouse");
//   const manuallyPausedRef = useRef(false);

//   const [isInView, setIsInView] = useState(false);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [isMuted, setIsMuted] = useState(true);
//   const [currentTime, setCurrentTime] = useState(0);
//   const [duration, setDuration] = useState(0);
//   const [showControls, setShowControls] = useState(false);
//   const [showQualityMenu, setShowQualityMenu] = useState(false);

//   const clearHideTimer = useCallback(() => {
//     if (hideTimerRef.current) {
//       clearTimeout(hideTimerRef.current);
//       hideTimerRef.current = null;
//     }
//   }, []);

//   const revealControlsTemporarily = useCallback(() => {
//     setShowControls(true);
//     clearHideTimer();
//     hideTimerRef.current = setTimeout(() => {
//       setShowControls(false);
//       setShowQualityMenu(false);
//     }, 2500);
//   }, [clearHideTimer]);

//   // Reset manual pause flag if the video source changes
//   useEffect(() => {
//     manuallyPausedRef.current = false;
//     setCurrentTime(0);
//   }, [src]);

//   // Detect when at least 60% of the video is visible in the viewport
//   useEffect(() => {
//     const node = containerRef.current;
//     if (!node) return;

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         setIsInView(entry.isIntersecting);
//       },
//       { threshold: 0.6 }
//     );

//     observer.observe(node);
//     return () => observer.disconnect();
//   }, []);

//   // Autoplay muted when in viewport & active slide ONLY if not manually paused
//   useEffect(() => {
//     if (isInView && isActive) {
//       if (!manuallyPausedRef.current) {
//         setIsPlaying(true);
//       }
//     } else {
//       setIsPlaying(false);
//       setShowControls(false);
//       setShowQualityMenu(false);
//       clearHideTimer();
//     }
//   }, [isInView, isActive, clearHideTimer]);

//   useEffect(() => {
//     return () => clearHideTimer();
//   }, [clearHideTimer]);

//   const handlePointerMove = (e) => {
//     lastPointerTypeRef.current = e.pointerType;
//     if (e.pointerType === "mouse") {
//       revealControlsTemporarily();
//     }
//   };

//   const handlePointerDown = (e) => {
//     lastPointerTypeRef.current = e.pointerType;
//   };

//   const handlePointerLeave = (e) => {
//     if (e.pointerType === "mouse") {
//       clearHideTimer();
//       setShowControls(false);
//       setShowQualityMenu(false);
//     }
//   };

//   const handleContainerClick = (e) => {
//     e.stopPropagation();

//     if (lastPointerTypeRef.current === "touch") {
//       if (!showControls) {
//         revealControlsTemporarily();
//       } else {
//         clearHideTimer();
//         setShowControls(false);
//         setShowQualityMenu(false);
//       }
//       return;
//     }

//     setIsPlaying((prev) => {
//       const next = !prev;
//       manuallyPausedRef.current = !next;
//       return next;
//     });
//     revealControlsTemporarily();
//   };

//   const togglePlay = (e) => {
//     e.stopPropagation();
//     setIsPlaying((prev) => {
//       const next = !prev;
//       manuallyPausedRef.current = !next;
//       return next;
//     });
//     revealControlsTemporarily();
//   };

//   const toggleMute = (e) => {
//     e.stopPropagation();
//     setIsMuted((prev) => !prev);
//     revealControlsTemporarily();
//   };

//   const handleSeek = (e) => {
//     e.stopPropagation();
//     if (!duration || !playerRef.current) return;
//     const rect = e.currentTarget.getBoundingClientRect();
//     const clickRatio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
//     const newTime = clickRatio * duration;
//     playerRef.current.currentTime = newTime;
//     setCurrentTime(newTime);
//     revealControlsTemporarily();
//   };

//   const progressPercent = duration ? (currentTime / duration) * 100 : 0;

//   return (
//     <div
//       ref={containerRef}
//       onPointerDown={handlePointerDown}
//       onPointerMove={handlePointerMove}
//       onPointerLeave={handlePointerLeave}
//       onClick={handleContainerClick}
//       className="relative w-full max-h-130 bg-zinc-950 flex items-center justify-center shrink-0 overflow-hidden cursor-pointer select-none"
//     >
//       <ReactPlayer
//         ref={playerRef}
//         src={src}
//         playing={isPlaying}
//         muted={isMuted}
//         loop
//         controls={false}
//         playsInline
//         width="100%"
//         height="100%"
//         style={{ maxHeight: "32.5rem" }}
//         onLoadedData={onReady}
//         onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
//         onDurationChange={(e) => setDuration(e.currentTarget.duration)}
//         className="w-full max-h-130 [&_video]:max-h-130 [&_video]:w-full [&_video]:object-contain"
//       />

//       {/* Center Play / Pause Button */}
//       <button
//         type="button"
//         onClick={togglePlay}
//         aria-label={isPlaying ? "Pause video" : "Play video"}
//         className={`absolute inset-0 m-auto w-13 h-13 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all duration-300 hover:scale-105 hover:bg-black/65 z-20 cursor-pointer ${
//           showControls ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
//         }`}
//       >
//         {isPlaying ? (
//           <Pause size={22} className="fill-white" />
//         ) : (
//           <Play size={22} className="fill-white ml-0.5" />
//         )}
//       </button>

//       {/* Quality Popover */}
//       {showQualityMenu && showControls && (
//         <div
//           onClick={(e) => e.stopPropagation()}
//           onPointerMove={(e) => e.stopPropagation()}
//           className="absolute bottom-13 right-3 w-52 rounded-xl bg-zinc-900/95 backdrop-blur-xl border border-white/15 p-2.5 text-white shadow-xl z-30 font-Quicksand"
//         >
//           <div className="text-[11px] uppercase tracking-wider text-zinc-400 font-bold px-2 pb-1.5 border-b border-white/10">
//             Playback Quality
//           </div>
//           <div className="flex items-center justify-between px-2 py-1.5 mt-1 rounded-lg bg-white/10 text-[12.5px] font-semibold">
//             <span>Auto (Original)</span>
//             <span className="w-2 h-2 rounded-full bg-emerald-400" />
//           </div>
//           <div className="flex items-center justify-between px-2 py-1.5 mt-0.5 text-[12px] text-zinc-400">
//             <span>1080p / 720p</span>
//             <span className="text-[10.5px] font-bold px-1.5 py-0.5 rounded bg-white/10 text-zinc-300">
//               Coming soon
//             </span>
//           </div>
//         </div>
//       )}

//       {/* Custom Glassmorphic Bottom Control Bar */}
//       <div
//         onClick={(e) => e.stopPropagation()}
//         onPointerMove={() => {
//           if (lastPointerTypeRef.current === "mouse") revealControlsTemporarily();
//         }}
//         className={`absolute bottom-0 left-0 right-0 px-3.5 pt-8 pb-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col gap-2 z-20 transition-opacity duration-300 ${
//           showControls ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
//         }`}
//       >
//         {/* Interactive Timeline Scrubber */}
//         <div
//           onClick={handleSeek}
//           className="w-full h-1.5 bg-white/25 rounded-full cursor-pointer relative group/bar hover:h-2 transition-all"
//         >
//           <div
//             className="h-full bg-white rounded-full relative"
//             style={{ width: `${progressPercent}%` }}
//           >
//             <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white shadow opacity-0 group-hover/bar:opacity-100 transition-opacity" />
//           </div>
//         </div>

//         {/* Bottom Controls Row */}
//         <div className="flex items-center justify-between text-white">
//           <div className="flex items-center gap-2.5">
//             <button
//               type="button"
//               onClick={togglePlay}
//               aria-label={isPlaying ? "Pause" : "Play"}
//               className="p-1 rounded-md hover:bg-white/15 transition-colors cursor-pointer"
//             >
//               {isPlaying ? <Pause size={16} /> : <Play size={16} className="fill-white" />}
//             </button>

//             <button
//               type="button"
//               onClick={toggleMute}
//               aria-label={isMuted ? "Unmute" : "Mute"}
//               className="p-1 rounded-md hover:bg-white/15 transition-colors cursor-pointer"
//             >
//               {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
//             </button>

//             <span className="text-[11.5px] tabular-nums font-Quicksand font-semibold text-white/90">
//               {formatDuration(currentTime)} / {formatDuration(duration)}
//             </span>
//           </div>

//           {/* Quality Button */}
//           <button
//             type="button"
//             onClick={(e) => {
//               e.stopPropagation();
//               setShowQualityMenu((prev) => !prev);
//               revealControlsTemporarily();
//             }}
//             className="flex items-center gap-1 px-2 py-1 rounded-md bg-white/10 hover:bg-white/20 text-[11px] font-Quicksand font-bold tracking-wide transition-colors cursor-pointer"
//           >
//             <Settings size={13} />
//             <span>HD</span>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// const FeedCard = ({ post, isLoading = false, onShareClick, onLikeClick, onCommentClick }) => {
//   const [isLiked, setIsLiked] = useState(post?.liked || false);
//   const [likeCount, setLikeCount] = useState(post?.likes || 0);
//   const [isSaved, setIsSaved] = useState(post?.saved || false);
//   const [currentIdx, setCurrentIdx] = useState(0);
//   const [loadedMedia, setLoadedMedia] = useState({});
//   const [isExpanded, setIsExpanded] = useState(false);

//   const [user, setUser] = useState(null);

//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const menuRef = useRef(null);

//   const mediaItems = (post?.mediaFiles || []).map((media) => ({
//     url: typeof media === "string" ? media : media.url,
//     isVideo: isVideoMedia(media),
//   }));
//   const hasMultipleMedia = mediaItems.length > 1;
//   const activeItemIsVideo = mediaItems[currentIdx]?.isVideo;

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (menuRef.current && !menuRef.current.contains(event.target)) {
//         setIsMenuOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const handleLike = () => {
//     setIsLiked((prev) => {
//       const newState = !prev;
//       if (newState) toast.success("Added to favorites");
//       else toast("Removed from favorites");
//       return newState;
//     });
//     setLikeCount((prev) => (isLiked ? prev - 1 : prev + 1));
//   };

//   const handleSave = () => {
//     setIsSaved((prev) => {
//       const newState = !prev;
//       if (newState) toast.success("Saved to bookmarks");
//       else toast("Removed from bookmarks");
//       return newState;
//     });
//   };

//   const handlePrevMedia = (e) => {
//     e.stopPropagation();
//     if (currentIdx > 0) setCurrentIdx((prev) => prev - 1);
//   };

//   const handleNextMedia = (e) => {
//     e.stopPropagation();
//     if (currentIdx < mediaItems.length - 1) setCurrentIdx((prev) => prev + 1);
//   };

//   const handleCopyLink = () => {
//     setIsMenuOpen(false);
//     navigator.clipboard.writeText(`${window.location.origin}/media/${post?._id || post?.id}`);
//     toast.success("Link copied to clipboard");
//   };

//   const handleMenuAction = (actionName) => {
//     setIsMenuOpen(false);
//     toast(actionName);
//   };

//   useEffect(() => {
//     const fetchUser = async () => {
//       try {
//         const userData = await getProfileInfo();
//         if (userData?.user?.username) {
//           setUser(userData.user);
//         }
//       } catch (error) {
//         console.error("Failed to fetch user", error);
//       }
//     };
//     fetchUser();
//   }, []);

//   const glassPanel =
//     "bg-white/80 dark:bg-zinc-900/70 backdrop-blur-md border border-zinc-200/70 dark:border-zinc-700/40 shadow-[0_1px_3px_rgba(0,0,0,0.06)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.3)]";

//   if (isLoading) {
//     return (
//       <div className="w-full max-w-lg mx-auto mb-10 flex flex-col gap-1.5">
//         <div className={`flex items-center px-4 rounded-xl gap-3 ${glassPanel}`} style={{ height: 58 }}>
//           <div className="w-9 h-9 rounded-full bg-zinc-200 dark:bg-zinc-800 animate-pulse shrink-0" />
//           <div className="flex flex-col gap-1.5 flex-1">
//             <div className="h-3.5 w-24 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
//             <div className="h-2.5 w-16 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
//           </div>
//         </div>
//         <div
//           className="w-full rounded-lg bg-zinc-200 dark:bg-zinc-800 animate-pulse border border-zinc-100/80 dark:border-zinc-800/60"
//           style={{ aspectRatio: "4/3" }}
//         />
//       </div>
//     );
//   }

//   const displayAvatar = post?.avatar || user?.profileImage || user?.avatar;
//   const displayArtist = post?.artist || user?.username || "Unknown Artist";
//   const displayMedium = post?.profession || user?.profession || "Digital Art";
//   const commentAvatar =
//     user?.profileImage ||
//     user?.avatar ||
//     "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=60&q=80";

//   const titleText = post?.title || "Untitled";
//   const descText = post?.description || "Details coming soon!";
//   const DESC_LIMIT = 100;
//   const TITLE_LIMIT = 25;
//   const hasOverflow = descText.length > DESC_LIMIT || titleText.length > TITLE_LIMIT;

//   return (
//     <div className="w-full max-w-lg mx-auto mb-4 flex flex-col gap-1.5 transition-all duration-300 hover:-translate-y-0.5">
//       {/* HEADER */}
//       <div className={`flex items-center justify-between px-4 rounded-xl ${glassPanel} relative z-30`} style={{ height: 58 }}>
//         <div className="flex items-center gap-3">
//           <img
//             src={displayAvatar}
//             alt={displayArtist}
//             className="w-9 h-9 rounded-full object-cover border border-zinc-200/80 dark:border-zinc-700/50 flex-shrink-0 cursor-pointer"
//             onError={(e) => {
//               e.target.src =
//                 "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80";
//             }}
//           />
//           <div className="flex flex-col gap-0.5 leading-none">
//             <span className="text-[14px] text-start font-bold tracking-tight text-zinc-900 dark:text-zinc-50 font-Quicksand hover:underline cursor-pointer">
//               {displayArtist}
//             </span>
//             <span className="text-[11.5px] italic text-zinc-500 dark:text-zinc-400 text-start mt-0.5 font-Playfair">
//               {displayMedium}
//             </span>
//           </div>
//         </div>

//         <div className="flex items-center gap-3 relative" ref={menuRef}>
//           <button className="text-[12.5px] font-bold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors font-Quicksand">
//             Follow
//           </button>
//           <span className="inline-block w-px h-[14px] bg-zinc-200/80 dark:bg-zinc-700/50" />

//           <button
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//             className={`p-1 rounded-md transition-colors ${
//               isMenuOpen
//                 ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
//                 : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/50"
//             }`}
//           >
//             <MoreVertical size={18} strokeWidth={2} />
//           </button>

//           {isMenuOpen && (
//             <div className="absolute right-0 top-full mt-2 w-48 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-700/60 shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.5)] rounded-xl py-1.5 z-50 transform origin-top-right transition-all">
//               <button
//                 onClick={() => handleMenuAction("You will see more posts like this")}
//                 className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 transition-colors font-Quicksand text-left"
//               >
//                 <UserPlus size={16} strokeWidth={2} className="text-zinc-500 dark:text-zinc-400" />
//                 Interested
//               </button>
//               <button
//                 onClick={() => handleMenuAction("Post hidden. We'll show you less of this.")}
//                 className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 transition-colors font-Quicksand text-left"
//               >
//                 <EyeOff size={16} strokeWidth={2} className="text-zinc-500 dark:text-zinc-400" />
//                 Not Interested
//               </button>
//               <button
//                 onClick={handleCopyLink}
//                 className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 transition-colors font-Quicksand text-left"
//               >
//                 <Link2 size={16} strokeWidth={2} className="text-zinc-500 dark:text-zinc-400" />
//                 Copy Link
//               </button>
//               <div className="h-px bg-zinc-200/80 dark:bg-zinc-700/60 my-1.5 mx-3" />
//               <button
//                 onClick={() => handleMenuAction("Thank you for reporting. Our team will review this.")}
//                 className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors font-Quicksand text-left"
//               >
//                 <Flag size={16} strokeWidth={2} />
//                 Report Post
//               </button>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* ADAPTIVE IMAGE & VIDEO CAROUSEL */}
//       {mediaItems.length > 0 && (
//         <div className="relative w-full overflow-hidden rounded-lg border border-zinc-100/80 dark:border-zinc-800/60 group z-10 flex items-center">
//           {!loadedMedia[currentIdx] && (
//             <div className="absolute inset-0 flex items-center justify-center z-10 bg-zinc-100/50 dark:bg-zinc-900/50 backdrop-blur-sm min-h-[200px]">
//               <Loader2 className="animate-spin text-zinc-400 dark:text-zinc-500" size={24} />
//             </div>
//           )}

//           <div
//             className="flex w-full transition-transform duration-500 ease-out items-center"
//             style={{ transform: `translateX(-${currentIdx * 100}%)` }}
//           >
//             {mediaItems.map((item, idx) =>
//               item.isVideo ? (
//                 <CustomVideoPlayer
//                   key={idx}
//                   src={item.url}
//                   isActive={idx === currentIdx}
//                   onReady={() => setLoadedMedia((prev) => ({ ...prev, [idx]: true }))}
//                 />
//               ) : (
//                 <img
//                   key={idx}
//                   src={item.url}
//                   alt={`${titleText} Media ${idx + 1}`}
//                   onLoad={() => setLoadedMedia((prev) => ({ ...prev, [idx]: true }))}
//                   onError={() => setLoadedMedia((prev) => ({ ...prev, [idx]: true }))}
//                   loading={idx === 0 ? "eager" : "lazy"}
//                   className="w-full h-auto max-h-130 object-cover shrink-0 block"
//                 />
//               )
//             )}
//           </div>

//           {hasMultipleMedia && (
//             <>
//               <div
//                 className={`absolute left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-md z-20 transition-all ${
//                   activeItemIsVideo ? "top-3" : "bottom-3.5"
//                 }`}
//               >
//                 {mediaItems.map((_, index) => (
//                   <div
//                     key={index}
//                     className={`h-1.5 rounded-full transition-all duration-300 shadow-sm ${
//                       index === currentIdx ? "w-4 bg-white" : "w-1.5 bg-white/50"
//                     }`}
//                   />
//                 ))}
//               </div>

//               {currentIdx > 0 && (
//                 <button
//                   onClick={handlePrevMedia}
//                   aria-label="Previous slide"
//                   className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/45 backdrop-blur-md text-white transition-all hover:bg-black/65 z-20 cursor-pointer"
//                 >
//                   <ChevronLeft size={16} strokeWidth={2.5} />
//                 </button>
//               )}

//               {currentIdx < mediaItems.length - 1 && (
//                 <button
//                   onClick={handleNextMedia}
//                   aria-label="Next slide"
//                   className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/45 backdrop-blur-md text-white transition-all hover:bg-black/65 z-20 cursor-pointer"
//                 >
//                   <ChevronRight size={16} strokeWidth={2.5} />
//                 </button>
//               )}
//             </>
//           )}
//         </div>
//       )}

//       {/* METADATA */}
//       <div className={`flex flex-col rounded-xl ${glassPanel} relative z-20`} style={{ padding: "14px 16px 16px", gap: 10 }}>
//         <div className="flex items-start justify-between gap-3">
//           <h2
//             className={`flex-1 text-zinc-900 dark:text-zinc-50 leading-snug text-start transition-all ${
//               !isExpanded && hasOverflow ? "truncate" : ""
//             }`}
//             style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em" }}
//           >
//             {titleText}
//           </h2>

//           <div className="flex items-center shrink-0 mt-0.5 -mr-1 gap-2">
//             <div className="flex items-center gap-1.5 group">
//               <button
//                 onClick={handleLike}
//                 className="transition-all active:scale-95 cursor-pointer flex items-center justify-center p-1 rounded-md hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60"
//               >
//                 <Heart
//                   size={18}
//                   strokeWidth={2}
//                   className={
//                     isLiked
//                       ? "text-[#b06060]"
//                       : "text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors"
//                   }
//                   style={{ fill: isLiked ? "#b06060" : "none" }}
//                 />
//               </button>
//               <button
//                 onClick={onLikeClick}
//                 className={`text-[12.5px] tabular-nums hover:underline cursor-pointer ${
//                   isLiked ? "text-[#b06060]" : "text-zinc-500 dark:text-zinc-300"
//                 }`}
//                 style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 700 }}
//               >
//                 {likeCount.toLocaleString()}
//               </button>
//             </div>
//             <button
//               onClick={onShareClick}
//               className="p-1.5 cursor-pointer rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 transition-colors"
//             >
//               <Share2 size={18} strokeWidth={2} />
//             </button>
//             <button
//               onClick={handleSave}
//               className="p-1.5 cursor-pointer rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 transition-colors active:scale-95"
//             >
//               <Bookmark
//                 size={18}
//                 strokeWidth={2}
//                 className={isSaved ? "text-zinc-800 dark:text-zinc-200" : ""}
//                 style={{ fill: isSaved ? "currentColor" : "none" }}
//               />
//             </button>
//           </div>
//         </div>

//         {/* Expandable Description Logic */}
//         <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-start" style={{ fontFamily: "'Playfair Display', serif", fontSize: 13.5, lineHeight: 1.75 }}>
//           {!isExpanded && hasOverflow ? (
//             <>
//               {descText.length > DESC_LIMIT ? `${descText.slice(0, DESC_LIMIT).trim()}...` : descText}
//               <button
//                 onClick={() => setIsExpanded(true)}
//                 className="inline-flex items-center gap-0.5 ml-1.5 text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 font-bold font-Quicksand text-[11.5px] transition-colors"
//               >
//                 more <ChevronDown size={13} strokeWidth={2.5} />
//               </button>
//             </>
//           ) : (
//             <>
//               {descText}
//               {hasOverflow && (
//                 <button
//                   onClick={() => setIsExpanded(false)}
//                   className="inline-flex items-center gap-0.5 ml-1.5 text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 font-bold font-Quicksand text-[11.5px] transition-colors mt-1 block"
//                 >
//                   less <ChevronUp size={13} strokeWidth={2.5} />
//                 </button>
//               )}
//             </>
//           )}
//         </p>

//         <div className="flex flex-wrap items-center justify-between gap-2">
//           <div className="flex flex-wrap gap-2">
//             {post?.tags?.map((tag) => (
//               <span
//                 key={tag}
//                 className="text-zinc-600 dark:text-zinc-300 bg-zinc-100/50 dark:bg-zinc-800/50 px-1.5 py-0.5 rounded"
//                 style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 11.5, fontWeight: 600, letterSpacing: "0.02em" }}
//               >
//                 #{tag}
//               </span>
//             ))}
//           </div>
//           <div className="flex items-center gap-1.5">
//             <Eye size={15} strokeWidth={2} className="text-zinc-400 dark:text-zinc-500" />
//             <span className="text-[12px] tabular-nums text-zinc-500 dark:text-zinc-400" style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 700 }}>
//               {post?.views?.toLocaleString()}
//             </span>
//           </div>
//         </div>

//         <div className="h-px bg-zinc-200/60 dark:bg-zinc-700/40 my-0.5" />

//         <div
//           onClick={onCommentClick}
//           className="flex items-center justify-between cursor-pointer bg-zinc-50/50 dark:bg-zinc-800/30 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 transition-colors rounded-full px-3 py-1.5 group"
//         >
//           <div className="flex items-center gap-2.5">
//             <img
//               src={commentAvatar}
//               alt={user?.username || "You"}
//               className="w-6 h-6 rounded-full object-cover border border-zinc-200/80 dark:border-zinc-700/50 flex-shrink-0"
//             />
//             <span className="text-[13px] italic text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-colors font-Playfair">
//               Leave a quiet thought...
//             </span>
//           </div>
//           <MessageCircle
//             className="text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors mr-1"
//             size={16}
//             strokeWidth={2}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FeedCard;

import { useState, useEffect, useRef } from "react";
import ReactPlayer from "react-player";
import {
  Heart,
  Share2,
  MoreVertical,
  Eye,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Flag,
  EyeOff,
  Link2,
  UserPlus,
  MessageCircle,
  ChevronDown,
  ChevronUp,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Settings,
} from "lucide-react";
import { toast } from "sonner";
import { getProfileInfo } from "../../service/profile.service";
import CustomVideoPlayer from "./CustomVideoPlayer";

const isVideoMedia = (media) => {
  if (!media) return false;
  const url = typeof media === "string" ? media : media.url || "";
  const type =
    typeof media === "object"
      ? media.type || media.mediaType || media.resource_type || ""
      : "";
  return (
    type.toLowerCase().startsWith("video") ||
    /\.(mp4|webm|ogg|mov|m3u8)(\?.*)?$/i.test(url)
  );
};


const FeedCard = ({ post, isLoading = false, onShareClick, onLikeClick, onCommentClick }) => {
  const [isLiked, setIsLiked] = useState(post?.liked || false);
  const [likeCount, setLikeCount] = useState(post?.likes || 0);
  const [isSaved, setIsSaved] = useState(post?.saved || false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [loadedMedia, setLoadedMedia] = useState({});
  const [isExpanded, setIsExpanded] = useState(false);

  const [user, setUser] = useState(null);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const mediaItems = (post?.mediaFiles || []).map((media) => ({
    url: typeof media === "string" ? media : media.url,
    isVideo: isVideoMedia(media),
  }));
  const hasMultipleMedia = mediaItems.length > 1;
  const activeItemIsVideo = mediaItems[currentIdx]?.isVideo;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLike = () => {
    setIsLiked((prev) => {
      const newState = !prev;
      if (newState) toast.success("Added to favorites");
      else toast("Removed from favorites");
      return newState;
    });
    setLikeCount((prev) => (isLiked ? prev - 1 : prev + 1));
  };

  const handleSave = () => {
    setIsSaved((prev) => {
      const newState = !prev;
      if (newState) toast.success("Saved to bookmarks");
      else toast("Removed from bookmarks");
      return newState;
    });
  };

  const handlePrevMedia = (e) => {
    e.stopPropagation();
    if (currentIdx > 0) setCurrentIdx((prev) => prev - 1);
  };

  const handleNextMedia = (e) => {
    e.stopPropagation();
    if (currentIdx < mediaItems.length - 1) setCurrentIdx((prev) => prev + 1);
  };

  const handleCopyLink = () => {
    setIsMenuOpen(false);
    navigator.clipboard.writeText(`${window.location.origin}/media/${post?._id || post?.id}`);
    toast.success("Link copied to clipboard");
  };

  const handleMenuAction = (actionName) => {
    setIsMenuOpen(false);
    toast(actionName);
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await getProfileInfo();
        if (userData?.user?.username) {
          setUser(userData.user);
        }
      } catch (error) {
        console.error("Failed to fetch user", error);
      }
    };
    fetchUser();
  }, []);

  const glassPanel =
    "bg-white/80 dark:bg-zinc-900/70 backdrop-blur-md border border-zinc-200/70 dark:border-zinc-700/40 shadow-[0_1px_3px_rgba(0,0,0,0.06)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.3)]";

  if (isLoading) {
    return (
      <div className="w-full max-w-lg mx-auto mb-10 flex flex-col gap-1.5">
        <div className={`flex items-center px-4 rounded-xl gap-3 ${glassPanel}`} style={{ height: 58 }}>
          <div className="w-9 h-9 rounded-full bg-zinc-200 dark:bg-zinc-800 animate-pulse shrink-0" />
          <div className="flex flex-col gap-1.5 flex-1">
            <div className="h-3.5 w-24 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
            <div className="h-2.5 w-16 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
          </div>
        </div>
        <div
          className="w-full rounded-lg bg-zinc-200 dark:bg-zinc-800 animate-pulse border border-zinc-100/80 dark:border-zinc-800/60"
          style={{ aspectRatio: "4/3" }}
        />
      </div>
    );
  }

  const displayAvatar = post?.avatar || user?.profileImage || user?.avatar;
  const displayArtist = post?.artist || user?.username || "Unknown Artist";
  const displayMedium = post?.profession || user?.profession || "Digital Art";
  const commentAvatar =
    user?.profileImage ||
    user?.avatar ||
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=60&q=80";

  const titleText = post?.title || "Untitled";
  const descText = post?.description || "Details coming soon!";
  const DESC_LIMIT = 100;
  const TITLE_LIMIT = 25;
  const hasOverflow = descText.length > DESC_LIMIT || titleText.length > TITLE_LIMIT;

  return (
    <div className="w-full max-w-lg mx-auto mb-4 flex flex-col gap-1.5 transition-all duration-300 hover:-translate-y-0.5">
      {/* HEADER */}
      <div className={`flex items-center justify-between px-4 rounded-xl ${glassPanel} relative z-30`} style={{ height: 58 }}>
        <div className="flex items-center gap-3">
          <img
            src={displayAvatar}
            alt={displayArtist}
            className="w-9 h-9 rounded-full object-cover border border-zinc-200/80 dark:border-zinc-700/50 flex-shrink-0 cursor-pointer"
            onError={(e) => {
              e.target.src =
                "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80";
            }}
          />
          <div className="flex flex-col gap-0.5 leading-none">
            <span className="text-[14px] text-start font-bold tracking-tight text-zinc-900 dark:text-zinc-50 font-Quicksand hover:underline cursor-pointer">
              {displayArtist}
            </span>
            <span className="text-[11.5px] italic text-zinc-500 dark:text-zinc-400 text-start mt-0.5 font-Playfair">
              {displayMedium}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 relative" ref={menuRef}>
          <button className="text-[12.5px] font-bold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors font-Quicksand">
            Follow
          </button>
          <span className="inline-block w-px h-[14px] bg-zinc-200/80 dark:bg-zinc-700/50" />

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`p-1 rounded-md transition-colors ${
              isMenuOpen
                ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
                : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/50"
            }`}
          >
            <MoreVertical size={18} strokeWidth={2} />
          </button>

          {isMenuOpen && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-700/60 shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.5)] rounded-xl py-1.5 z-50 transform origin-top-right transition-all">
              <button
                onClick={() => handleMenuAction("You will see more posts like this")}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 transition-colors font-Quicksand text-left"
              >
                <UserPlus size={16} strokeWidth={2} className="text-zinc-500 dark:text-zinc-400" />
                Interested
              </button>
              <button
                onClick={() => handleMenuAction("Post hidden. We'll show you less of this.")}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 transition-colors font-Quicksand text-left"
              >
                <EyeOff size={16} strokeWidth={2} className="text-zinc-500 dark:text-zinc-400" />
                Not Interested
              </button>
              <button
                onClick={handleCopyLink}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 transition-colors font-Quicksand text-left"
              >
                <Link2 size={16} strokeWidth={2} className="text-zinc-500 dark:text-zinc-400" />
                Copy Link
              </button>
              <div className="h-px bg-zinc-200/80 dark:bg-zinc-700/60 my-1.5 mx-3" />
              <button
                onClick={() => handleMenuAction("Thank you for reporting. Our team will review this.")}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors font-Quicksand text-left"
              >
                <Flag size={16} strokeWidth={2} />
                Report Post
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ADAPTIVE IMAGE & VIDEO CAROUSEL */}
      {mediaItems.length > 0 && (
        <div className="relative w-full overflow-hidden rounded-lg border border-zinc-100/80 dark:border-zinc-800/60 group z-10 flex items-center">
          {!loadedMedia[currentIdx] && (
            <div className="absolute inset-0 flex items-center justify-center z-10 bg-zinc-100/50 dark:bg-zinc-900/50 backdrop-blur-sm min-h-[200px]">
              <Loader2 className="animate-spin text-zinc-400 dark:text-zinc-500" size={24} />
            </div>
          )}

          <div
            className="flex w-full transition-transform duration-500 ease-out items-center"
            style={{ transform: `translateX(-${currentIdx * 100}%)` }}
          >
            {mediaItems.map((item, idx) =>
              item.isVideo ? (
                <CustomVideoPlayer
                  key={idx}
                  src={item.url}
                  isActive={idx === currentIdx}
                  onReady={() => setLoadedMedia((prev) => ({ ...prev, [idx]: true }))}
                />
              ) : (
                <img
                  key={idx}
                  src={item.url}
                  alt={`${titleText} Media ${idx + 1}`}
                  onLoad={() => setLoadedMedia((prev) => ({ ...prev, [idx]: true }))}
                  onError={() => setLoadedMedia((prev) => ({ ...prev, [idx]: true }))}
                  loading={idx === 0 ? "eager" : "lazy"}
                  className="w-full h-auto max-h-130 object-cover shrink-0 block"
                />
              )
            )}
          </div>

          {hasMultipleMedia && (
            <>
              <div
                className={`absolute left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-md z-20 transition-all ${
                  activeItemIsVideo ? "top-3" : "bottom-3.5"
                }`}
              >
                {mediaItems.map((_, index) => (
                  <div
                    key={index}
                    className={`h-1.5 rounded-full transition-all duration-300 shadow-sm ${
                      index === currentIdx ? "w-4 bg-white" : "w-1.5 bg-white/50"
                    }`}
                  />
                ))}
              </div>

              {currentIdx > 0 && (
                <button
                  onClick={handlePrevMedia}
                  aria-label="Previous slide"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/45 backdrop-blur-md text-white transition-all hover:bg-black/65 z-20 cursor-pointer"
                >
                  <ChevronLeft size={16} strokeWidth={2.5} />
                </button>
              )}

              {currentIdx < mediaItems.length - 1 && (
                <button
                  onClick={handleNextMedia}
                  aria-label="Next slide"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/45 backdrop-blur-md text-white transition-all hover:bg-black/65 z-20 cursor-pointer"
                >
                  <ChevronRight size={16} strokeWidth={2.5} />
                </button>
              )}
            </>
          )}
        </div>
      )}

      {/* METADATA */}
      <div className={`flex flex-col rounded-xl ${glassPanel} relative z-20`} style={{ padding: "14px 16px 16px", gap: 10 }}>
        <div className="flex items-start justify-between gap-3">
          <h2
            className={`flex-1 text-zinc-900 dark:text-zinc-50 leading-snug text-start transition-all ${
              !isExpanded && hasOverflow ? "truncate" : ""
            }`}
            style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em" }}
          >
            {titleText}
          </h2>

          <div className="flex items-center shrink-0 mt-0.5 -mr-1 gap-2">
            <div className="flex items-center gap-1.5 group">
              <button
                onClick={handleLike}
                className="transition-all active:scale-95 cursor-pointer flex items-center justify-center p-1 rounded-md hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60"
              >
                <Heart
                  size={18}
                  strokeWidth={2}
                  className={
                    isLiked
                      ? "text-[#b06060]"
                      : "text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors"
                  }
                  style={{ fill: isLiked ? "#b06060" : "none" }}
                />
              </button>
              <button
                onClick={onLikeClick}
                className={`text-[12.5px] tabular-nums hover:underline cursor-pointer ${
                  isLiked ? "text-[#b06060]" : "text-zinc-500 dark:text-zinc-300"
                }`}
                style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 700 }}
              >
                {likeCount.toLocaleString()}
              </button>
            </div>
            <button
              onClick={onShareClick}
              className="p-1.5 cursor-pointer rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 transition-colors"
            >
              <Share2 size={18} strokeWidth={2} />
            </button>
            <button
              onClick={handleSave}
              className="p-1.5 cursor-pointer rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 transition-colors active:scale-95"
            >
              <Bookmark
                size={18}
                strokeWidth={2}
                className={isSaved ? "text-zinc-800 dark:text-zinc-200" : ""}
                style={{ fill: isSaved ? "currentColor" : "none" }}
              />
            </button>
          </div>
        </div>

        {/* Expandable Description Logic */}
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-start" style={{ fontFamily: "'Playfair Display', serif", fontSize: 13.5, lineHeight: 1.75 }}>
          {!isExpanded && hasOverflow ? (
            <>
              {descText.length > DESC_LIMIT ? `${descText.slice(0, DESC_LIMIT).trim()}...` : descText}
              <button
                onClick={() => setIsExpanded(true)}
                className="inline-flex items-center gap-0.5 ml-1.5 text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 font-bold font-Quicksand text-[11.5px] transition-colors"
              >
                more <ChevronDown size={13} strokeWidth={2.5} />
              </button>
            </>
          ) : (
            <>
              {descText}
              {hasOverflow && (
                <button
                  onClick={() => setIsExpanded(false)}
                  className="inline-flex items-center gap-0.5 ml-1.5 text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 font-bold font-Quicksand text-[11.5px] transition-colors mt-1 block"
                >
                  less <ChevronUp size={13} strokeWidth={2.5} />
                </button>
              )}
            </>
          )}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {post?.tags?.map((tag) => (
              <span
                key={tag}
                className="text-zinc-600 dark:text-zinc-300 bg-zinc-100/50 dark:bg-zinc-800/50 px-1.5 py-0.5 rounded"
                style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 11.5, fontWeight: 600, letterSpacing: "0.02em" }}
              >
                #{tag}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <Eye size={15} strokeWidth={2} className="text-zinc-400 dark:text-zinc-500" />
            <span className="text-[12px] tabular-nums text-zinc-500 dark:text-zinc-400" style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 700 }}>
              {post?.views?.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="h-px bg-zinc-200/60 dark:bg-zinc-700/40 my-0.5" />

        <div
          onClick={onCommentClick}
          className="flex items-center justify-between cursor-pointer bg-zinc-50/50 dark:bg-zinc-800/30 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 transition-colors rounded-full px-3 py-1.5 group"
        >
          <div className="flex items-center gap-2.5">
            <img
              src={commentAvatar}
              alt={user?.username || "You"}
              className="w-6 h-6 rounded-full object-cover border border-zinc-200/80 dark:border-zinc-700/50 flex-shrink-0"
            />
            <span className="text-[13px] italic text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-colors font-Playfair">
              Leave a quiet thought...
            </span>
          </div>
          <MessageCircle
            className="text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors mr-1"
            size={16}
            strokeWidth={2}
          />
        </div>
      </div>
    </div>
  );
};

export default FeedCard;

