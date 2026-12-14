// // import { useState, useEffect, useRef, useCallback } from "react";
// // import ReactPlayer from "react-player";
// // import { motion, AnimatePresence } from "framer-motion";
// // import {
// //   Play,
// //   Pause,
// //   Volume2,
// //   VolumeX,
// //   Settings,
// //   Maximize,
// //   Minimize,
// //   Loader2,
// //   RotateCw,
// //   Check,
// //   ChevronsLeft,
// //   ChevronsRight,
// // } from "lucide-react";

// // /* ------------------------------------------------------------------ */
// // /* Config & helpers                                                    */
// // /* ------------------------------------------------------------------ */

// // const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
// // const SKIP_SECONDS = 10;
// // const KEY_SKIP_SECONDS = 5;
// // const DOUBLE_TAP_MS = 260;
// // const HIDE_DELAY_MS = 2800;

// // // Remembered across every video card, so unmuting once sticks while scrolling
// // let preferredMuted = true;

// // export const formatDuration = (seconds) => {
// //   if (!seconds || !Number.isFinite(seconds)) return "0:00";
// //   const hrs = Math.floor(seconds / 3600);
// //   const mins = Math.floor((seconds % 3600) / 60);
// //   const secs = Math.floor(seconds % 60);
// //   const ss = secs < 10 ? `0${secs}` : secs;
// //   if (hrs > 0) return `${hrs}:${mins < 10 ? "0" : ""}${mins}:${ss}`;
// //   return `${mins}:${ss}`;
// // };

// // const iconBtn =
// //   "w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/15 active:bg-white/20 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60";

// // /* ------------------------------------------------------------------ */
// // /* Component                                                           */
// // /* ------------------------------------------------------------------ */

// // const CustomVideoPlayer = ({ src, isActive, onReady }) => {
// //   const containerRef = useRef(null);
// //   const playerRef = useRef(null);
// //   const trackRef = useRef(null);
// //   const hideTimerRef = useRef(null);
// //   const tapTimerRef = useRef(null);
// //   const flashTimerRef = useRef(null);
// //   const lastTapRef = useRef(0);
// //   const lastRevealRef = useRef(0);
// //   const lastPointerTypeRef = useRef("mouse");

// //   const [isInView, setIsInView] = useState(false);
// //   const [pageVisible, setPageVisible] = useState(true);
// //   const [userPaused, setUserPaused] = useState(false);
// //   const [isMuted, setIsMuted] = useState(preferredMuted);
// //   const [playbackRate, setPlaybackRate] = useState(1);
// //   const [currentTime, setCurrentTime] = useState(0);
// //   const [duration, setDuration] = useState(0);
// //   const [bufferedPercent, setBufferedPercent] = useState(0);
// //   const [isBuffering, setIsBuffering] = useState(true);
// //   const [hasError, setHasError] = useState(false);
// //   const [retryKey, setRetryKey] = useState(0);
// //   const [showControls, setShowControls] = useState(false);
// //   const [activity, setActivity] = useState(0);
// //   const [showMenu, setShowMenu] = useState(false);
// //   const [isScrubbing, setIsScrubbing] = useState(false);
// //   const [previewRatio, setPreviewRatio] = useState(null);
// //   const [isFullscreen, setIsFullscreen] = useState(false);
// //   const [seekFlash, setSeekFlash] = useState(null);

// //   // Playback is derived, so there is no state to keep in sync
// //   const isPlaying = isInView && isActive && pageVisible && !userPaused && !hasError;
// //   const controlsVisible =
// //     isActive && isInView && (showControls || userPaused || isScrubbing || hasError);

// //   /* ---------------------------- controls visibility ---------------------------- */

// //   const revealControls = useCallback(() => {
// //     setShowControls(true);
// //     setActivity((n) => n + 1);
// //   }, []);

// //   const hideControlsNow = useCallback(() => {
// //     setShowControls(false);
// //     setShowMenu(false);
// //   }, []);

// //   // Auto-hide: restarts on every interaction, paused while scrubbing or menu is open
// //   useEffect(() => {
// //     if (!showControls || isScrubbing || showMenu) return;
// //     hideTimerRef.current = setTimeout(hideControlsNow, HIDE_DELAY_MS);
// //     return () => clearTimeout(hideTimerRef.current);
// //   }, [showControls, activity, isScrubbing, showMenu, hideControlsNow]);

// //   /* --------------------------------- lifecycle --------------------------------- */

// //   // New source or retry: start clean
// //   useEffect(() => {
// //     setUserPaused(false);
// //     setCurrentTime(0);
// //     setBufferedPercent(0);
// //     setIsBuffering(true);
// //     setHasError(false);
// //   }, [src, retryKey]);

// //   // Treat a slide as "in view" once 60% is visible
// //   useEffect(() => {
// //     const node = containerRef.current;
// //     if (!node) return;
// //     const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), {
// //       threshold: 0.6,
// //     });
// //     observer.observe(node);
// //     return () => observer.disconnect();
// //   }, []);

// //   // Leaving the slide hides the UI
// //   useEffect(() => {
// //     if (!(isInView && isActive)) {
// //       hideControlsNow();
// //       setIsScrubbing(false);
// //       setPreviewRatio(null);
// //     }
// //   }, [isInView, isActive, hideControlsNow]);

// //   // Pause when the tab is hidden
// //   useEffect(() => {
// //     const onVisibility = () => setPageVisible(document.visibilityState === "visible");
// //     document.addEventListener("visibilitychange", onVisibility);
// //     return () => document.removeEventListener("visibilitychange", onVisibility);
// //   }, []);

// //   // Track fullscreen changes (including the Esc key)
// //   useEffect(() => {
// //     const onChange = () => setIsFullscreen(document.fullscreenElement === containerRef.current);
// //     document.addEventListener("fullscreenchange", onChange);
// //     return () => document.removeEventListener("fullscreenchange", onChange);
// //   }, []);

// //   useEffect(
// //     () => () => {
// //       clearTimeout(hideTimerRef.current);
// //       clearTimeout(tapTimerRef.current);
// //       clearTimeout(flashTimerRef.current);
// //     },
// //     []
// //   );

// //   /* ---------------------------------- actions ---------------------------------- */

// //   const togglePlayback = useCallback(() => setUserPaused((p) => !p), []);

// //   const seekTo = useCallback(
// //     (time) => {
// //       const el = playerRef.current;
// //       if (!el || !duration) return;
// //       const next = Math.min(Math.max(time, 0), duration);
// //       el.currentTime = next;
// //       setCurrentTime(next);
// //     },
// //     [duration]
// //   );

// //   const skip = useCallback(
// //     (delta) => {
// //       const base = playerRef.current?.currentTime ?? currentTime;
// //       seekTo(base + delta);
// //     },
// //     [currentTime, seekTo]
// //   );

// //   const flashSeek = (dir) => {
// //     clearTimeout(flashTimerRef.current);
// //     setSeekFlash({ dir, id: Date.now() });
// //     flashTimerRef.current = setTimeout(() => setSeekFlash(null), 550);
// //   };

// //   const toggleMute = (e) => {
// //     e?.stopPropagation();
// //     setIsMuted((prev) => {
// //       preferredMuted = !prev;
// //       return !prev;
// //     });
// //     revealControls();
// //   };

// //   const toggleFullscreen = async (e) => {
// //     e.stopPropagation();
// //     const node = containerRef.current;
// //     const video = playerRef.current;
// //     try {
// //       if (document.fullscreenElement) await document.exitFullscreen();
// //       else if (node?.requestFullscreen) await node.requestFullscreen();
// //       else if (video?.webkitEnterFullscreen) video.webkitEnterFullscreen(); // iOS Safari
// //     } catch (err) {
// //       console.error("Fullscreen failed", err);
// //     }
// //     revealControls();
// //   };

// //   /* ------------------------------ tap / click logic ------------------------------ */

// //   const handleTouchTap = (e) => {
// //     const rect = containerRef.current.getBoundingClientRect();
// //     const x = (e.clientX - rect.left) / rect.width;
// //     const now = Date.now();

// //     // Second tap inside the window = double tap
// //     if (tapTimerRef.current && now - lastTapRef.current < DOUBLE_TAP_MS) {
// //       clearTimeout(tapTimerRef.current);
// //       tapTimerRef.current = null;
// //       lastTapRef.current = 0;
// //       if (x < 0.4) {
// //         skip(-SKIP_SECONDS);
// //         flashSeek("back");
// //       } else if (x > 0.6) {
// //         skip(SKIP_SECONDS);
// //         flashSeek("forward");
// //       } else {
// //         togglePlayback();
// //       }
// //       return;
// //     }

// //     lastTapRef.current = now;
// //     tapTimerRef.current = setTimeout(() => {
// //       tapTimerRef.current = null;
// //       setShowControls((prev) => !prev);
// //       setActivity((n) => n + 1);
// //     }, DOUBLE_TAP_MS);
// //   };

// //   const handleContainerClick = (e) => {
// //     e.stopPropagation();
// //     if (hasError) return;

// //     if (lastPointerTypeRef.current === "touch") {
// //       handleTouchTap(e);
// //       return;
// //     }
// //     if (showMenu) {
// //       setShowMenu(false);
// //       return;
// //     }
// //     togglePlayback();
// //     revealControls();
// //   };

// //   const handlePointerDown = (e) => {
// //     lastPointerTypeRef.current = e.pointerType;
// //   };

// //   const handlePointerMove = (e) => {
// //     lastPointerTypeRef.current = e.pointerType;
// //     if (e.pointerType !== "mouse") return;
// //     // Throttled so mouse movement doesn't re-render constantly
// //     const now = Date.now();
// //     if (!showControls || now - lastRevealRef.current > 400) {
// //       lastRevealRef.current = now;
// //       revealControls();
// //     }
// //   };

// //   const handlePointerLeave = (e) => {
// //     if (e.pointerType === "mouse" && !isScrubbing) hideControlsNow();
// //   };

// //   const handleKeyDown = (e) => {
// //     if (e.target !== e.currentTarget) return;
// //     switch (e.key) {
// //       case " ":
// //       case "k":
// //         e.preventDefault();
// //         togglePlayback();
// //         break;
// //       case "ArrowLeft":
// //         e.preventDefault();
// //         skip(-KEY_SKIP_SECONDS);
// //         flashSeek("back");
// //         break;
// //       case "ArrowRight":
// //         e.preventDefault();
// //         skip(KEY_SKIP_SECONDS);
// //         flashSeek("forward");
// //         break;
// //       case "m":
// //         toggleMute();
// //         break;
// //       case "f":
// //         toggleFullscreen(e);
// //         return;
// //       default:
// //         return;
// //     }
// //     revealControls();
// //   };

// //   /* ---------------------------------- scrubber ---------------------------------- */

// //   const ratioFromEvent = (e) => {
// //     const rect = trackRef.current.getBoundingClientRect();
// //     return Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
// //   };

// //   const handleScrubStart = (e) => {
// //     e.stopPropagation();
// //     if (!duration) return;
// //     e.currentTarget.setPointerCapture(e.pointerId);
// //     setIsScrubbing(true);
// //     setPreviewRatio(ratioFromEvent(e));
// //   };

// //   const handleScrubMove = (e) => {
// //     e.stopPropagation();
// //     if (!duration) return;
// //     if (isScrubbing || e.pointerType === "mouse") setPreviewRatio(ratioFromEvent(e));
// //   };

// //   const handleScrubEnd = (e) => {
// //     e.stopPropagation();
// //     if (isScrubbing) {
// //       seekTo(ratioFromEvent(e) * duration);
// //       setIsScrubbing(false);
// //       setPreviewRatio(null);
// //       revealControls();
// //     }
// //   };

// //   const handleScrubLeave = () => {
// //     if (!isScrubbing) setPreviewRatio(null);
// //   };

// //   /* --------------------------------- media events --------------------------------- */

// //   const handleProgress = (e) => {
// //     const v = e.currentTarget;
// //     if (!v.duration || !v.buffered?.length) return;
// //     for (let i = 0; i < v.buffered.length; i++) {
// //       if (v.buffered.start(i) <= v.currentTime && v.buffered.end(i) >= v.currentTime) {
// //         setBufferedPercent((v.buffered.end(i) / v.duration) * 100);
// //         return;
// //       }
// //     }
// //   };

// //   /* ----------------------------------- derived ----------------------------------- */

// //   const liveRatio = duration ? currentTime / duration : 0;
// //   const displayRatio = isScrubbing && previewRatio !== null ? previewRatio : liveRatio;
// //   const displayTime = isScrubbing && previewRatio !== null ? previewRatio * duration : currentTime;
// //   const progressPercent = displayRatio * 100;

// //   const showCenterButton = controlsVisible && !isBuffering && !hasError;
// //   const showSpinner = (isPlaying && isBuffering) || (isScrubbing && isBuffering);
// //   const showUnmuteHint = isPlaying && isMuted && !controlsVisible && !hasError && !isBuffering;

// //   /* ------------------------------------ render ------------------------------------ */

// //   return (
// //     <div
// //       ref={containerRef}
// //       tabIndex={0}
// //       role="group"
// //       aria-label="Video player"
// //       onKeyDown={handleKeyDown}
// //       onPointerDown={handlePointerDown}
// //       onPointerMove={handlePointerMove}
// //       onPointerLeave={handlePointerLeave}
// //       onClick={handleContainerClick}
// //       style={{ WebkitTapHighlightColor: "transparent" }}
// //       className={`relative w-full bg-zinc-950 flex items-center justify-center shrink-0 overflow-hidden cursor-pointer select-none touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/50 ${
// //         isFullscreen ? "h-full max-h-none" : "max-h-130"
// //       }`}
// //     >
// //       <ReactPlayer
// //         key={retryKey}
// //         ref={playerRef}
// //         src={src}
// //         playing={isPlaying}
// //         muted={isMuted}
// //         playbackRate={playbackRate}
// //         loop
// //         controls={false}
// //         playsInline
// //         preload="metadata"
// //         width="100%"
// //         height="100%"
// //         style={{ maxHeight: isFullscreen ? "100%" : "32.5rem" }}
// //         onLoadedData={() => {
// //           setIsBuffering(false);
// //           setHasError(false);
// //           onReady?.();
// //         }}
// //         onCanPlay={() => setIsBuffering(false)}
// //         onPlaying={() => setIsBuffering(false)}
// //         onWaiting={() => setIsBuffering(true)}
// //         onError={() => {
// //           setIsBuffering(false);
// //           setHasError(true);
// //           onReady?.(); // don't leave the card's loader spinning forever
// //         }}
// //         onProgress={handleProgress}
// //         onTimeUpdate={(e) => {
// //           if (!isScrubbing) setCurrentTime(e.currentTarget.currentTime);
// //         }}
// //         onDurationChange={(e) => setDuration(e.currentTarget.duration)}
// //         className={`w-full ${
// //           isFullscreen
// //             ? "[&_video]:max-h-full"
// //             : "max-h-130 [&_video]:max-h-130"
// //         } [&_video]:w-full [&_video]:object-contain`}
// //       />

// //       {/* Double-tap seek feedback */}
// //       <AnimatePresence>
// //         {seekFlash && (
// //           <motion.div
// //             key={seekFlash.id}
// //             initial={{ opacity: 0, scale: 0.9 }}
// //             animate={{ opacity: 1, scale: 1 }}
// //             exit={{ opacity: 0 }}
// //             transition={{ duration: 0.18 }}
// //             className={`absolute top-0 bottom-0 w-1/3 z-20 flex flex-col items-center justify-center gap-1 text-white bg-white/15 backdrop-blur-[2px] pointer-events-none ${
// //               seekFlash.dir === "back" ? "left-0 rounded-r-[60%]" : "right-0 rounded-l-[60%]"
// //             }`}
// //           >
// //             {seekFlash.dir === "back" ? <ChevronsLeft size={26} /> : <ChevronsRight size={26} />}
// //             <span className="text-[12px] font-bold font-Quicksand">{SKIP_SECONDS} seconds</span>
// //           </motion.div>
// //         )}
// //       </AnimatePresence>

// //       {/* Buffering spinner */}
// //       {showSpinner && (
// //         <div className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-black/45 backdrop-blur-md flex items-center justify-center z-20 pointer-events-none">
// //           <Loader2 size={22} className="animate-spin text-white" />
// //         </div>
// //       )}

// //       {/* Muted autoplay hint */}
// //       <AnimatePresence>
// //         {showUnmuteHint && (
// //           <motion.button
// //             type="button"
// //             initial={{ opacity: 0, y: -4 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             exit={{ opacity: 0 }}
// //             transition={{ duration: 0.2 }}
// //             onClick={toggleMute}
// //             aria-label="Unmute video"
// //             className="absolute top-3 left-3 z-20 flex items-center gap-1.5 pl-2 pr-2.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white text-[11.5px] font-bold font-Quicksand cursor-pointer"
// //           >
// //             <VolumeX size={14} />
// //             Tap to unmute
// //           </motion.button>
// //         )}
// //       </AnimatePresence>

// //       {/* Error state */}
// //       {hasError && (
// //         <div
// //           onClick={(e) => e.stopPropagation()}
// //           className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-zinc-950/85 text-white text-center px-6"
// //         >
// //           <p className="text-[13.5px] font-semibold font-Quicksand">This video couldn&apos;t be loaded</p>
// //           <button
// //             type="button"
// //             onClick={() => setRetryKey((k) => k + 1)}
// //             className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-[12.5px] font-bold font-Quicksand transition-colors cursor-pointer"
// //           >
// //             <RotateCw size={14} />
// //             Try again
// //           </button>
// //         </div>
// //       )}

// //       {/* Center Play / Pause */}
// //       <button
// //         type="button"
// //         onClick={(e) => {
// //           e.stopPropagation();
// //           togglePlayback();
// //           revealControls();
// //         }}
// //         aria-label={isPlaying ? "Pause video" : "Play video"}
// //         className={`absolute inset-0 m-auto w-14 h-14 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 hover:bg-black/65 z-20 cursor-pointer ${
// //           showCenterButton ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
// //         }`}
// //       >
// //         {isPlaying ? (
// //           <Pause size={22} className="fill-white" />
// //         ) : (
// //           <Play size={22} className="fill-white ml-0.5" />
// //         )}
// //       </button>

// //       {/* Settings popover */}
// //       <AnimatePresence>
// //         {showMenu && controlsVisible && (
// //           <motion.div
// //             initial={{ opacity: 0, y: 6, scale: 0.97 }}
// //             animate={{ opacity: 1, y: 0, scale: 1 }}
// //             exit={{ opacity: 0, y: 6, scale: 0.97 }}
// //             transition={{ duration: 0.15 }}
// //             onClick={(e) => e.stopPropagation()}
// //             onPointerMove={(e) => e.stopPropagation()}
// //             className="absolute bottom-16 right-3 w-56 max-w-[calc(100%-1.5rem)] rounded-xl bg-zinc-900/95 backdrop-blur-xl border border-white/15 p-2.5 text-white shadow-xl z-30 font-Quicksand cursor-default origin-bottom-right"
// //           >
// //             <div className="text-[11px] tracking-wide text-zinc-400 font-bold px-2 pb-1.5 border-b border-white/10">
// //               Playback speed
// //             </div>
// //             <div className="grid grid-cols-3 gap-1.5 mt-2">
// //               {SPEEDS.map((rate) => {
// //                 const active = rate === playbackRate;
// //                 return (
// //                   <button
// //                     key={rate}
// //                     type="button"
// //                     onClick={() => {
// //                       setPlaybackRate(rate);
// //                       setShowMenu(false);
// //                       revealControls();
// //                     }}
// //                     className={`flex items-center justify-center gap-1 py-2 rounded-lg text-[12.5px] font-bold transition-colors cursor-pointer ${
// //                       active ? "bg-white text-zinc-900" : "bg-white/10 hover:bg-white/20 text-white"
// //                     }`}
// //                   >
// //                     {active && <Check size={12} strokeWidth={3} />}
// //                     {rate === 1 ? "Normal" : `${rate}x`}
// //                   </button>
// //                 );
// //               })}
// //             </div>
// //             <div className="flex items-center justify-between px-2 pt-2.5 mt-2 border-t border-white/10 text-[12px] text-zinc-400">
// //               <span>Quality</span>
// //               <span className="text-[10.5px] font-bold px-1.5 py-0.5 rounded bg-white/10 text-zinc-300">
// //                 Auto (Original)
// //               </span>
// //             </div>
// //           </motion.div>
// //         )}
// //       </AnimatePresence>

// //       {/* Thin progress line while controls are hidden */}
// //       <div
// //         className={`absolute bottom-0 left-0 right-0 h-0.5 bg-white/20 z-10 pointer-events-none transition-opacity duration-300 ${
// //           controlsVisible || hasError ? "opacity-0" : "opacity-100"
// //         }`}
// //       >
// //         <div className="h-full bg-white/85" style={{ width: `${progressPercent}%` }} />
// //       </div>

// //       {/* Bottom control bar */}
// //       <div
// //         onClick={(e) => e.stopPropagation()}
// //         onPointerMove={(e) => {
// //           if (e.pointerType === "mouse") revealControls();
// //         }}
// //         className={`absolute bottom-0 left-0 right-0 px-2.5 sm:px-3.5 pt-10 pb-2 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col z-20 transition-opacity duration-300 cursor-default ${
// //           controlsVisible && !hasError ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
// //         }`}
// //       >
// //         {/* Scrubber: tall invisible hit area, slim visible track */}
// //         <div
// //           ref={trackRef}
// //           role="slider"
// //           aria-label="Seek"
// //           aria-valuemin={0}
// //           aria-valuemax={Math.round(duration) || 0}
// //           aria-valuenow={Math.round(displayTime)}
// //           onPointerDown={handleScrubStart}
// //           onPointerMove={handleScrubMove}
// //           onPointerUp={handleScrubEnd}
// //           onPointerCancel={handleScrubEnd}
// //           onPointerLeave={handleScrubLeave}
// //           className="relative w-full h-7 flex items-center cursor-pointer touch-none group/bar px-1"
// //         >
// //           <div
// //             className={`relative w-full rounded-full bg-white/25 transition-all ${
// //               isScrubbing ? "h-2" : "h-1 group-hover/bar:h-1.5"
// //             }`}
// //           >
// //             <div
// //               className="absolute inset-y-0 left-0 rounded-full bg-white/30"
// //               style={{ width: `${bufferedPercent}%` }}
// //             />
// //             <div
// //               className="absolute inset-y-0 left-0 rounded-full bg-white"
// //               style={{ width: `${progressPercent}%` }}
// //             />
// //             <span
// //               className={`absolute top-1/2 w-3 h-3 -translate-y-1/2 -translate-x-1/2 rounded-full bg-white shadow transition-transform ${
// //                 isScrubbing ? "scale-150" : "scale-100"
// //               }`}
// //               style={{ left: `${progressPercent}%` }}
// //             />
// //           </div>

// //           {previewRatio !== null && duration > 0 && (
// //             <div
// //               className="absolute -top-5 -translate-x-1/2 px-1.5 py-0.5 rounded-md bg-black/75 text-white text-[11px] font-bold tabular-nums font-Quicksand pointer-events-none"
// //               style={{ left: `clamp(24px, ${previewRatio * 100}%, calc(100% - 24px))` }}
// //             >
// //               {formatDuration(previewRatio * duration)}
// //             </div>
// //           )}
// //         </div>

// //         {/* Buttons row */}
// //         <div className="flex items-center justify-between text-white">
// //           <div className="flex items-center gap-0.5">
// //             <button
// //               type="button"
// //               onClick={(e) => {
// //                 e.stopPropagation();
// //                 togglePlayback();
// //                 revealControls();
// //               }}
// //               aria-label={isPlaying ? "Pause" : "Play"}
// //               className={iconBtn}
// //             >
// //               {isPlaying ? <Pause size={17} /> : <Play size={17} className="fill-white" />}
// //             </button>

// //             <button
// //               type="button"
// //               onClick={toggleMute}
// //               aria-label={isMuted ? "Unmute" : "Mute"}
// //               className={iconBtn}
// //             >
// //               {isMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
// //             </button>

// //             <span className="ml-1 text-[11.5px] tabular-nums font-Quicksand font-semibold text-white/90">
// //               {formatDuration(displayTime)} / {formatDuration(duration)}
// //             </span>
// //           </div>

// //           <div className="flex items-center gap-0.5">
// //             <button
// //               type="button"
// //               onClick={(e) => {
// //                 e.stopPropagation();
// //                 setShowMenu((prev) => !prev);
// //                 revealControls();
// //               }}
// //               aria-label="Playback settings"
// //               aria-expanded={showMenu}
// //               className="flex items-center gap-1 h-9 px-2.5 rounded-full hover:bg-white/15 active:bg-white/20 text-[11.5px] font-Quicksand font-bold tracking-wide transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
// //             >
// //               <Settings size={14} />
// //               <span>{playbackRate === 1 ? "HD" : `${playbackRate}x`}</span>
// //             </button>

// //             <button
// //               type="button"
// //               onClick={toggleFullscreen}
// //               aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
// //               className={iconBtn}
// //             >
// //               {isFullscreen ? <Minimize size={17} /> : <Maximize size={17} />}
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default CustomVideoPlayer;




// import { useState, useEffect, useRef, useCallback } from "react";
// import { createPortal } from "react-dom";
// import ReactPlayer from "react-player";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Play,
//   Pause,
//   Volume2,
//   VolumeX,
//   Settings,
//   Maximize,
//   Minimize,
//   Loader2,
//   RotateCw,
//   Check,
//   ChevronsLeft,
//   ChevronsRight,
//   ChevronDown,
//   Heart,
//   Bookmark,
//   Share2,
//   MessageCircle,
// } from "lucide-react";

// /* ------------------------------------------------------------------ */
// /* Config & helpers                                                    */
// /* ------------------------------------------------------------------ */

// const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
// const SKIP_SECONDS = 10;
// const KEY_SKIP_SECONDS = 5;
// const DOUBLE_TAP_MS = 260;
// const HIDE_DELAY_MS = 2800;
// const ROSE = "#b06060"; // same accent as the like heart in FeedCard

// // Remembered across every video card, so unmuting once sticks while scrolling
// let preferredMuted = true;

// export const formatDuration = (seconds) => {
//   if (!seconds || !Number.isFinite(seconds)) return "0:00";
//   const hrs = Math.floor(seconds / 3600);
//   const mins = Math.floor((seconds % 3600) / 60);
//   const secs = Math.floor(seconds % 60);
//   const ss = secs < 10 ? `0${secs}` : secs;
//   if (hrs > 0) return `${hrs}:${mins < 10 ? "0" : ""}${mins}:${ss}`;
//   return `${mins}:${ss}`;
// };

// const iconBtn =
//   "w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/15 active:bg-white/20 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60";

// // One round glass button of the vertical action rail
// const RailButton = ({ label, ariaLabel, onClick, children }) => (
//   <div className="flex flex-col items-center gap-1">
//     <motion.button
//       type="button"
//       whileTap={{ scale: 0.82 }}
//       onClick={(e) => {
//         e.stopPropagation();
//         onClick?.(e);
//       }}
//       aria-label={ariaLabel}
//       className="w-11 h-11 [@media(max-height:480px)]:w-10 [@media(max-height:480px)]:h-10 rounded-full bg-black/35 backdrop-blur-md border border-white/15 text-white flex items-center justify-center hover:bg-black/55 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
//     >
//       {children}
//     </motion.button>
//     {label !== undefined && (
//       <span className="text-[11.5px] font-bold font-Quicksand text-white tabular-nums [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]">
//         {label}
//       </span>
//     )}
//   </div>
// );

// /* ------------------------------------------------------------------ */
// /* Component                                                           */
// /*                                                                     */
// /* Optional social props (used in the immersive fullscreen view):      */
// /*   meta      { artist, avatar, medium, title, description, tags }    */
// /*   isLiked, likeCount, isSaved                                       */
// /*   onLike, onSave, onShare, onComment, onFollow                      */
// /* ------------------------------------------------------------------ */

// const CustomVideoPlayer = ({
//   src,
//   isActive,
//   onReady,
//   meta = {},
//   isLiked = false,
//   likeCount = 0,
//   isSaved = false,
//   onLike,
//   onSave,
//   onShare,
//   onComment,
//   onFollow,
// }) => {
//   const containerRef = useRef(null);
//   const playerRef = useRef(null);
//   const trackRef = useRef(null);
//   const hideTimerRef = useRef(null);
//   const tapTimerRef = useRef(null);
//   const flashTimerRef = useRef(null);
//   const lastTapRef = useRef(0);
//   const lastRevealRef = useRef(0);
//   const lastPointerTypeRef = useRef("mouse");
//   const resumeTimeRef = useRef(0);

//   const [isInView, setIsInView] = useState(false);
//   const [pageVisible, setPageVisible] = useState(true);
//   const [userPaused, setUserPaused] = useState(false);
//   const [isMuted, setIsMuted] = useState(preferredMuted);
//   const [playbackRate, setPlaybackRate] = useState(1);
//   const [currentTime, setCurrentTime] = useState(0);
//   const [duration, setDuration] = useState(0);
//   const [bufferedPercent, setBufferedPercent] = useState(0);
//   const [isBuffering, setIsBuffering] = useState(true);
//   const [hasError, setHasError] = useState(false);
//   const [retryKey, setRetryKey] = useState(0);
//   const [showControls, setShowControls] = useState(false);
//   const [activity, setActivity] = useState(0);
//   const [showMenu, setShowMenu] = useState(false);
//   const [isScrubbing, setIsScrubbing] = useState(false);
//   const [previewRatio, setPreviewRatio] = useState(null);
//   const [seekFlash, setSeekFlash] = useState(null);

//   // Immersive (fullscreen) state
//   const [isFullscreen, setIsFullscreen] = useState(false);
//   const [pseudoFs, setPseudoFs] = useState(false); // CSS fullscreen for browsers without the Fullscreen API (iPhone)
//   const [placeholderH, setPlaceholderH] = useState(0);
//   const [following, setFollowing] = useState(false);
//   const [infoExpanded, setInfoExpanded] = useState(false);
//   const [bursts, setBursts] = useState([]);

//   const inView = isInView || pseudoFs;
//   // Playback is derived, so there is no state to keep in sync
//   const isPlaying = inView && isActive && pageVisible && !userPaused && !hasError;
//   const controlsVisible =
//     isActive && inView && (showControls || userPaused || isScrubbing || hasError);

//   /* ---------------------------- controls visibility ---------------------------- */

//   const revealControls = useCallback(() => {
//     setShowControls(true);
//     setActivity((n) => n + 1);
//   }, []);

//   const hideControlsNow = useCallback(() => {
//     setShowControls(false);
//     setShowMenu(false);
//   }, []);

//   // Auto-hide: restarts on every interaction, paused while scrubbing or menu is open
//   useEffect(() => {
//     if (!showControls || isScrubbing || showMenu) return;
//     hideTimerRef.current = setTimeout(hideControlsNow, HIDE_DELAY_MS);
//     return () => clearTimeout(hideTimerRef.current);
//   }, [showControls, activity, isScrubbing, showMenu, hideControlsNow]);

//   /* --------------------------------- lifecycle --------------------------------- */

//   // New source or retry: start clean
//   useEffect(() => {
//     setUserPaused(false);
//     setCurrentTime(0);
//     setBufferedPercent(0);
//     setIsBuffering(true);
//     setHasError(false);
//   }, [src, retryKey]);

//   // Treat a slide as "in view" once 60% is visible (re-attaches when the node moves to the portal)
//   useEffect(() => {
//     const node = containerRef.current;
//     if (!node) return;
//     const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), {
//       threshold: 0.6,
//     });
//     observer.observe(node);
//     return () => observer.disconnect();
//   }, [pseudoFs]);

//   // Leaving the slide hides the UI
//   useEffect(() => {
//     if (!(inView && isActive)) {
//       hideControlsNow();
//       setIsScrubbing(false);
//       setPreviewRatio(null);
//     }
//   }, [inView, isActive, hideControlsNow]);

//   // Pause when the tab is hidden
//   useEffect(() => {
//     const onVisibility = () => setPageVisible(document.visibilityState === "visible");
//     document.addEventListener("visibilitychange", onVisibility);
//     return () => document.removeEventListener("visibilitychange", onVisibility);
//   }, []);

//   // Track native fullscreen changes (including the Esc key)
//   useEffect(() => {
//     const onChange = () => {
//       if (!pseudoFs) setIsFullscreen(document.fullscreenElement === containerRef.current);
//     };
//     document.addEventListener("fullscreenchange", onChange);
//     return () => document.removeEventListener("fullscreenchange", onChange);
//   }, [pseudoFs]);

//   // CSS-fullscreen fallback: lock page scroll and allow Esc
//   useEffect(() => {
//     if (!pseudoFs) return;
//     const prev = document.body.style.overflow;
//     document.body.style.overflow = "hidden";
//     const onKey = (e) => {
//       if (e.key === "Escape") exitImmersive();
//     };
//     window.addEventListener("keydown", onKey);
//     return () => {
//       document.body.style.overflow = prev;
//       window.removeEventListener("keydown", onKey);
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [pseudoFs]);

//   // Collapse the description when leaving fullscreen
//   useEffect(() => {
//     if (!isFullscreen) setInfoExpanded(false);
//   }, [isFullscreen]);

//   useEffect(
//     () => () => {
//       clearTimeout(hideTimerRef.current);
//       clearTimeout(tapTimerRef.current);
//       clearTimeout(flashTimerRef.current);
//     },
//     []
//   );

//   /* ---------------------------------- actions ---------------------------------- */

//   const togglePlayback = useCallback(() => setUserPaused((p) => !p), []);

//   const seekTo = useCallback(
//     (time) => {
//       const el = playerRef.current;
//       if (!el || !duration) return;
//       const next = Math.min(Math.max(time, 0), duration);
//       el.currentTime = next;
//       setCurrentTime(next);
//     },
//     [duration]
//   );

//   const skip = useCallback(
//     (delta) => {
//       const base = playerRef.current?.currentTime ?? currentTime;
//       seekTo(base + delta);
//     },
//     [currentTime, seekTo]
//   );

//   const flashSeek = (dir) => {
//     clearTimeout(flashTimerRef.current);
//     setSeekFlash({ dir, id: Date.now() });
//     flashTimerRef.current = setTimeout(() => setSeekFlash(null), 550);
//   };

//   const toggleMute = (e) => {
//     e?.stopPropagation();
//     setIsMuted((prev) => {
//       preferredMuted = !prev;
//       return !prev;
//     });
//     revealControls();
//   };

//   const likeWithBurst = (x, y) => {
//     if (!isLiked) onLike?.(); // double-tap only ever likes, never un-likes
//     const id = Date.now() + Math.random();
//     setBursts((b) => [...b, { id, x, y }]);
//     setTimeout(() => setBursts((b) => b.filter((i) => i.id !== id)), 850);
//   };

//   /* ---------------------------------- immersive ---------------------------------- */

//   const enterImmersive = async () => {
//     const node = containerRef.current;
//     // Entering is a user gesture, so sound is allowed: unmute for the immersive view
//     setIsMuted(false);
//     preferredMuted = false;
//     if (node?.requestFullscreen) {
//       try {
//         await node.requestFullscreen();
//         return;
//       } catch (err) {
//         /* fall through to the CSS fallback */
//       }
//     }
//     resumeTimeRef.current = playerRef.current?.currentTime || 0;
//     setPlaceholderH(node?.getBoundingClientRect().height || 0);
//     setPseudoFs(true);
//     setIsFullscreen(true);
//   };

//   const exitImmersive = async () => {
//     if (document.fullscreenElement) {
//       try {
//         await document.exitFullscreen();
//       } catch (err) {
//         /* ignore */
//       }
//     }
//     if (pseudoFs) {
//       resumeTimeRef.current = playerRef.current?.currentTime || 0;
//       setPseudoFs(false);
//       setIsFullscreen(false);
//     }
//   };

//   const toggleFullscreen = (e) => {
//     e?.stopPropagation();
//     if (isFullscreen) exitImmersive();
//     else enterImmersive();
//     revealControls();
//   };

//   // Comments / share open modals that live outside the player, so leave fullscreen first
//   const exitThen = async (cb) => {
//     await exitImmersive();
//     setTimeout(() => cb?.(), 80);
//   };

//   /* ------------------------------ tap / click logic ------------------------------ */

//   const handleTouchTap = (e) => {
//     const rect = containerRef.current.getBoundingClientRect();
//     const x = (e.clientX - rect.left) / rect.width;
//     const now = Date.now();

//     // Second tap inside the window = double tap
//     if (tapTimerRef.current && now - lastTapRef.current < DOUBLE_TAP_MS) {
//       clearTimeout(tapTimerRef.current);
//       tapTimerRef.current = null;
//       lastTapRef.current = 0;
//       if (x < 0.4) {
//         skip(-SKIP_SECONDS);
//         flashSeek("back");
//       } else if (x > 0.6) {
//         skip(SKIP_SECONDS);
//         flashSeek("forward");
//       } else if (isFullscreen) {
//         likeWithBurst(e.clientX - rect.left, e.clientY - rect.top);
//       } else {
//         togglePlayback();
//       }
//       return;
//     }

//     lastTapRef.current = now;
//     tapTimerRef.current = setTimeout(() => {
//       tapTimerRef.current = null;
//       setShowControls((prev) => !prev);
//       setActivity((n) => n + 1);
//     }, DOUBLE_TAP_MS);
//   };

//   const handleContainerClick = (e) => {
//     e.stopPropagation();
//     if (hasError) return;

//     if (lastPointerTypeRef.current === "touch") {
//       handleTouchTap(e);
//       return;
//     }
//     if (showMenu) {
//       setShowMenu(false);
//       return;
//     }
//     togglePlayback();
//     revealControls();
//   };

//   // Desktop: double-click anywhere on the picture likes it in fullscreen
//   const handleDoubleClick = (e) => {
//     if (!isFullscreen || lastPointerTypeRef.current === "touch") return;
//     if (e.target.closest("[data-no-like]")) return;
//     const rect = containerRef.current.getBoundingClientRect();
//     likeWithBurst(e.clientX - rect.left, e.clientY - rect.top);
//   };

//   const handlePointerDown = (e) => {
//     lastPointerTypeRef.current = e.pointerType;
//   };

//   const handlePointerMove = (e) => {
//     lastPointerTypeRef.current = e.pointerType;
//     if (e.pointerType !== "mouse") return;
//     // Throttled so mouse movement doesn't re-render constantly
//     const now = Date.now();
//     if (!showControls || now - lastRevealRef.current > 400) {
//       lastRevealRef.current = now;
//       revealControls();
//     }
//   };

//   const handlePointerLeave = (e) => {
//     if (e.pointerType === "mouse" && !isScrubbing) hideControlsNow();
//   };

//   const handleKeyDown = (e) => {
//     if (e.target !== e.currentTarget) return;
//     switch (e.key) {
//       case " ":
//       case "k":
//         e.preventDefault();
//         togglePlayback();
//         break;
//       case "ArrowLeft":
//         e.preventDefault();
//         skip(-KEY_SKIP_SECONDS);
//         flashSeek("back");
//         break;
//       case "ArrowRight":
//         e.preventDefault();
//         skip(KEY_SKIP_SECONDS);
//         flashSeek("forward");
//         break;
//       case "m":
//         toggleMute();
//         break;
//       case "l":
//         if (isFullscreen) onLike?.();
//         break;
//       case "f":
//         toggleFullscreen();
//         return;
//       default:
//         return;
//     }
//     revealControls();
//   };

//   /* ---------------------------------- scrubber ---------------------------------- */

//   const ratioFromEvent = (e) => {
//     const rect = trackRef.current.getBoundingClientRect();
//     return Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
//   };

//   const handleScrubStart = (e) => {
//     e.stopPropagation();
//     if (!duration) return;
//     e.currentTarget.setPointerCapture(e.pointerId);
//     setIsScrubbing(true);
//     setPreviewRatio(ratioFromEvent(e));
//   };

//   const handleScrubMove = (e) => {
//     e.stopPropagation();
//     if (!duration) return;
//     if (isScrubbing || e.pointerType === "mouse") setPreviewRatio(ratioFromEvent(e));
//   };

//   const handleScrubEnd = (e) => {
//     e.stopPropagation();
//     if (isScrubbing) {
//       seekTo(ratioFromEvent(e) * duration);
//       setIsScrubbing(false);
//       setPreviewRatio(null);
//       revealControls();
//     }
//   };

//   const handleScrubLeave = () => {
//     if (!isScrubbing) setPreviewRatio(null);
//   };

//   /* --------------------------------- media events --------------------------------- */

//   const handleProgress = (e) => {
//     const v = e.currentTarget;
//     if (!v.duration || !v.buffered?.length) return;
//     for (let i = 0; i < v.buffered.length; i++) {
//       if (v.buffered.start(i) <= v.currentTime && v.buffered.end(i) >= v.currentTime) {
//         setBufferedPercent((v.buffered.end(i) / v.duration) * 100);
//         return;
//       }
//     }
//   };

//   /* ----------------------------------- derived ----------------------------------- */

//   const liveRatio = duration ? currentTime / duration : 0;
//   const displayRatio = isScrubbing && previewRatio !== null ? previewRatio : liveRatio;
//   const displayTime = isScrubbing && previewRatio !== null ? previewRatio * duration : currentTime;
//   const progressPercent = displayRatio * 100;

//   const showCenterButton = controlsVisible && !isBuffering && !hasError;
//   const showSpinner = (isPlaying && isBuffering) || (isScrubbing && isBuffering);
//   const showUnmuteHint =
//     !isFullscreen && isPlaying && isMuted && !controlsVisible && !hasError && !isBuffering;

//   // Social layer sits above the control bar, then drops down when the bar hides
//   const liftedBottom = "calc(4.75rem + env(safe-area-inset-bottom, 0px))";
//   const restingBottom = "calc(1.25rem + env(safe-area-inset-bottom, 0px))";
//   const socialBottom = controlsVisible && !hasError ? liftedBottom : restingBottom;
//   const socialHidden = isScrubbing || hasError;

//   const description = meta.description || "";
//   const longDescription = description.length > 90;
//   const tags = (meta.tags || []).slice(0, 6);

//   /* ------------------------------------ render ------------------------------------ */

//   const content = (
//     <div
//       ref={containerRef}
//       tabIndex={0}
//       role="group"
//       aria-label="Video player"
//       onKeyDown={handleKeyDown}
//       onPointerDown={handlePointerDown}
//       onPointerMove={handlePointerMove}
//       onPointerLeave={handlePointerLeave}
//       onClick={handleContainerClick}
//       onDoubleClick={handleDoubleClick}
//       style={{ WebkitTapHighlightColor: "transparent" }}
//       className={`w-full bg-zinc-950 flex items-center justify-center shrink-0 overflow-hidden cursor-pointer select-none touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/50 ${
//         pseudoFs
//           ? "fixed inset-0 z-[9999] h-full max-h-none"
//           : isFullscreen
//           ? "relative h-full max-h-none"
//           : "relative max-h-130"
//       }`}
//     >
//       {/* Ambient glow behind the picture (immersive only) */}
//       {isFullscreen && (
//         <div className="absolute inset-0 pointer-events-none overflow-hidden">
//           <div
//             className="absolute -top-1/4 -left-1/4 w-3/4 h-3/4 rounded-full blur-3xl opacity-25"
//             style={{ background: ROSE }}
//           />
//           <div className="absolute -bottom-1/4 -right-1/4 w-3/4 h-3/4 rounded-full blur-3xl opacity-15 bg-amber-300" />
//         </div>
//       )}

//       <ReactPlayer
//         key={retryKey}
//         ref={playerRef}
//         src={src}
//         playing={isPlaying}
//         muted={isMuted}
//         playbackRate={playbackRate}
//         loop
//         controls={false}
//         playsInline
//         preload="metadata"
//         width="100%"
//         height="100%"
//         style={{ maxHeight: isFullscreen ? "100%" : "32.5rem", position: "relative" }}
//         onLoadedData={() => {
//           setIsBuffering(false);
//           setHasError(false);
//           // Returning from the CSS-fullscreen portal remounts the video: restore position
//           if (resumeTimeRef.current > 0 && playerRef.current) {
//             playerRef.current.currentTime = resumeTimeRef.current;
//             resumeTimeRef.current = 0;
//           }
//           onReady?.();
//         }}
//         onCanPlay={() => setIsBuffering(false)}
//         onPlaying={() => setIsBuffering(false)}
//         onWaiting={() => setIsBuffering(true)}
//         onError={() => {
//           setIsBuffering(false);
//           setHasError(true);
//           onReady?.(); // don't leave the card's loader spinning forever
//         }}
//         onProgress={handleProgress}
//         onTimeUpdate={(e) => {
//           if (!isScrubbing) setCurrentTime(e.currentTarget.currentTime);
//         }}
//         onDurationChange={(e) => setDuration(e.currentTarget.duration)}
//         className={`w-full ${
//           isFullscreen ? "[&_video]:max-h-full" : "max-h-130 [&_video]:max-h-130"
//         } [&_video]:w-full [&_video]:object-contain`}
//       />

//       {/* Bottom shade so the social text stays readable on bright art */}
//       {isFullscreen && (
//         <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none z-10" />
//       )}

//       {/* Double-tap seek feedback */}
//       <AnimatePresence>
//         {seekFlash && (
//           <motion.div
//             key={seekFlash.id}
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.18 }}
//             className={`absolute top-0 bottom-0 w-1/3 z-20 flex flex-col items-center justify-center gap-1 text-white bg-white/15 backdrop-blur-[2px] pointer-events-none ${
//               seekFlash.dir === "back" ? "left-0 rounded-r-[60%]" : "right-0 rounded-l-[60%]"
//             }`}
//           >
//             {seekFlash.dir === "back" ? <ChevronsLeft size={26} /> : <ChevronsRight size={26} />}
//             <span className="text-[12px] font-bold font-Quicksand">{SKIP_SECONDS} seconds</span>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* Double-tap-to-like hearts */}
//       <AnimatePresence>
//         {bursts.map((b) => (
//           <motion.div
//             key={b.id}
//             initial={{ opacity: 0, scale: 0.3, y: 0 }}
//             animate={{ opacity: [0, 1, 1], scale: [0.3, 1.25, 1], y: -12 }}
//             exit={{ opacity: 0, scale: 1.5, y: -70 }}
//             transition={{ duration: 0.45 }}
//             className="absolute z-40 pointer-events-none"
//             style={{ left: b.x - 44, top: b.y - 44 }}
//           >
//             <Heart
//               size={88}
//               strokeWidth={1.5}
//               className="drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
//               style={{ color: ROSE, fill: ROSE }}
//             />
//           </motion.div>
//         ))}
//       </AnimatePresence>

//       {/* Buffering spinner */}
//       {showSpinner && (
//         <div className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-black/45 backdrop-blur-md flex items-center justify-center z-20 pointer-events-none">
//           <Loader2 size={22} className="animate-spin text-white" />
//         </div>
//       )}

//       {/* Muted autoplay hint */}
//       <AnimatePresence>
//         {showUnmuteHint && (
//           <motion.button
//             type="button"
//             initial={{ opacity: 0, y: -4 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.2 }}
//             onClick={toggleMute}
//             aria-label="Unmute video"
//             className="absolute top-3 left-3 z-20 flex items-center gap-1.5 pl-2 pr-2.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white text-[11.5px] font-bold font-Quicksand cursor-pointer"
//           >
//             <VolumeX size={14} />
//             Tap to unmute
//           </motion.button>
//         )}
//       </AnimatePresence>

//       {/* Error state */}
//       {hasError && (
//         <div
//           onClick={(e) => e.stopPropagation()}
//           className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-zinc-950/85 text-white text-center px-6"
//         >
//           <p className="text-[13.5px] font-semibold font-Quicksand">This video couldn&apos;t be loaded</p>
//           <button
//             type="button"
//             onClick={() => setRetryKey((k) => k + 1)}
//             className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-[12.5px] font-bold font-Quicksand transition-colors cursor-pointer"
//           >
//             <RotateCw size={14} />
//             Try again
//           </button>
//         </div>
//       )}

//       {/* Center Play / Pause */}
//       <button
//         type="button"
//         onClick={(e) => {
//           e.stopPropagation();
//           togglePlayback();
//           revealControls();
//         }}
//         aria-label={isPlaying ? "Pause video" : "Play video"}
//         className={`absolute inset-0 m-auto w-14 h-14 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 hover:bg-black/65 z-20 cursor-pointer ${
//           showCenterButton ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
//         }`}
//       >
//         {isPlaying ? (
//           <Pause size={22} className="fill-white" />
//         ) : (
//           <Play size={22} className="fill-white ml-0.5" />
//         )}
//       </button>

//       {/* ============ IMMERSIVE SOCIAL LAYER (fullscreen only) ============ */}
//       {isFullscreen && (
//         <>
//           {/* Top bar: back, artist, follow */}
//           <div
//             data-no-like
//             onClick={(e) => e.stopPropagation()}
//             className={`absolute top-0 inset-x-0 z-30 flex items-center gap-3 px-3 pb-10 pt-[max(0.75rem,env(safe-area-inset-top))] bg-gradient-to-b from-black/70 to-transparent transition-all duration-300 cursor-default ${
//               controlsVisible && !hasError
//                 ? "opacity-100"
//                 : "opacity-0 -translate-y-2 pointer-events-none"
//             }`}
//           >
//             <button
//               type="button"
//               onClick={() => exitImmersive()}
//               aria-label="Exit fullscreen"
//               className="w-10 h-10 -ml-1 rounded-full flex items-center justify-center text-white hover:bg-white/15 active:bg-white/20 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
//             >
//               <ChevronDown size={24} strokeWidth={2.25} />
//             </button>

//             {meta.avatar && (
//               <img
//                 src={meta.avatar}
//                 alt=""
//                 className="w-9 h-9 rounded-full object-cover border border-white/30 shrink-0"
//               />
//             )}
//             <div className="flex flex-col leading-none min-w-0">
//               <span className="text-[14px] font-bold font-Quicksand text-white truncate">
//                 {meta.artist || "Unknown Artist"}
//               </span>
//               {meta.medium && (
//                 <span className="text-[11.5px] italic font-Playfair text-white/70 mt-1 truncate">
//                   {meta.medium}
//                 </span>
//               )}
//             </div>

//             <button
//               type="button"
//               onClick={() => {
//                 setFollowing((f) => !f);
//                 onFollow?.();
//               }}
//               className={`ml-auto shrink-0 px-3.5 py-1.5 rounded-full text-[12.5px] font-bold font-Quicksand transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
//                 following
//                   ? "bg-white/15 text-white border border-white/25"
//                   : "bg-white text-zinc-900 hover:bg-white/90"
//               }`}
//             >
//               {following ? "Following" : "Follow"}
//             </button>
//           </div>

//           {/* Right action rail */}
//           <div
//             data-no-like
//             onClick={(e) => e.stopPropagation()}
//             className={`absolute right-3 z-30 flex flex-col items-center gap-4 [@media(max-height:480px)]:gap-2 transition-all duration-300 cursor-default ${
//               socialHidden ? "opacity-0 pointer-events-none" : "opacity-100"
//             }`}
//             style={{ bottom: socialBottom }}
//           >
//             <RailButton
//               ariaLabel={isLiked ? "Remove from favorites" : "Add to favorites"}
//               label={likeCount.toLocaleString()}
//               onClick={() => onLike?.()}
//             >
//               <motion.span
//                 key={String(isLiked)}
//                 initial={{ scale: 0.6 }}
//                 animate={{ scale: 1 }}
//                 transition={{ type: "spring", stiffness: 500, damping: 14 }}
//                 className="flex"
//               >
//                 <Heart
//                   size={21}
//                   strokeWidth={2}
//                   style={{ color: isLiked ? ROSE : "#fff", fill: isLiked ? ROSE : "none" }}
//                 />
//               </motion.span>
//             </RailButton>

//             <RailButton ariaLabel="Comments" label="Chat" onClick={() => exitThen(onComment)}>
//               <MessageCircle size={21} strokeWidth={2} />
//             </RailButton>

//             <RailButton ariaLabel={isSaved ? "Remove bookmark" : "Save"} onClick={() => onSave?.()}>
//               <Bookmark size={21} strokeWidth={2} style={{ fill: isSaved ? "#fff" : "none" }} />
//             </RailButton>

//             <RailButton ariaLabel="Share" onClick={() => exitThen(onShare)}>
//               <Share2 size={20} strokeWidth={2} />
//             </RailButton>
//           </div>

//           {/* Bottom-left info: title, description, tags */}
//           <div
//             data-no-like
//             onClick={(e) => e.stopPropagation()}
//             className={`absolute left-0 right-0 z-30 pl-4 pr-[4.75rem] flex flex-col gap-1.5 text-left transition-all duration-300 cursor-default ${
//               socialHidden ? "opacity-0 pointer-events-none" : "opacity-100"
//             }`}
//             style={{ bottom: socialBottom }}
//           >
//             <h3
//               className="text-white font-bold leading-snug truncate [text-shadow:0_1px_4px_rgba(0,0,0,0.5)]"
//               style={{ fontFamily: "'Quicksand', sans-serif", fontSize: 16, letterSpacing: "-0.01em" }}
//             >
//               {meta.title || "Untitled"}
//             </h3>

//             {description && (
//               <p
//                 className={`text-white/85 [text-shadow:0_1px_3px_rgba(0,0,0,0.5)] ${
//                   infoExpanded ? "max-h-[28vh] overflow-y-auto pr-1" : "line-clamp-2"
//                 }`}
//                 style={{ fontFamily: "'Playfair Display', serif", fontSize: 13.5, lineHeight: 1.65 }}
//               >
//                 {description}
//               </p>
//             )}

//             {longDescription && (
//               <button
//                 type="button"
//                 onClick={() => setInfoExpanded((v) => !v)}
//                 className="self-start text-[11.5px] font-bold font-Quicksand text-white/70 hover:text-white transition-colors cursor-pointer"
//               >
//                 {infoExpanded ? "Show less" : "Read more"}
//               </button>
//             )}

//             {tags.length > 0 && (
//               <div className="flex gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
//                 {tags.map((tag) => (
//                   <span
//                     key={tag}
//                     className="shrink-0 px-2 py-0.5 rounded-full bg-white/15 backdrop-blur-md text-white/90 text-[11.5px] font-semibold font-Quicksand"
//                   >
//                     #{tag}
//                   </span>
//                 ))}
//               </div>
//             )}
//           </div>
//         </>
//       )}

//       {/* Settings popover */}
//       <AnimatePresence>
//         {showMenu && controlsVisible && (
//           <motion.div
//             initial={{ opacity: 0, y: 6, scale: 0.97 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: 6, scale: 0.97 }}
//             transition={{ duration: 0.15 }}
//             onClick={(e) => e.stopPropagation()}
//             onPointerMove={(e) => e.stopPropagation()}
//             data-no-like
//             className="absolute bottom-16 right-3 w-56 max-w-[calc(100%-1.5rem)] rounded-xl bg-zinc-900/95 backdrop-blur-xl border border-white/15 p-2.5 text-white shadow-xl z-40 font-Quicksand cursor-default origin-bottom-right"
//             style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}
//           >
//             <div className="text-[11px] tracking-wide text-zinc-400 font-bold px-2 pb-1.5 border-b border-white/10">
//               Playback speed
//             </div>
//             <div className="grid grid-cols-3 gap-1.5 mt-2">
//               {SPEEDS.map((rate) => {
//                 const active = rate === playbackRate;
//                 return (
//                   <button
//                     key={rate}
//                     type="button"
//                     onClick={() => {
//                       setPlaybackRate(rate);
//                       setShowMenu(false);
//                       revealControls();
//                     }}
//                     className={`flex items-center justify-center gap-1 py-2 rounded-lg text-[12.5px] font-bold transition-colors cursor-pointer ${
//                       active ? "bg-white text-zinc-900" : "bg-white/10 hover:bg-white/20 text-white"
//                     }`}
//                   >
//                     {active && <Check size={12} strokeWidth={3} />}
//                     {rate === 1 ? "Normal" : `${rate}x`}
//                   </button>
//                 );
//               })}
//             </div>
//             <div className="flex items-center justify-between px-2 pt-2.5 mt-2 border-t border-white/10 text-[12px] text-zinc-400">
//               <span>Quality</span>
//               <span className="text-[10.5px] font-bold px-1.5 py-0.5 rounded bg-white/10 text-zinc-300">
//                 Auto (Original)
//               </span>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* Thin progress line while controls are hidden */}
//       <div
//         className={`absolute bottom-0 left-0 right-0 h-0.5 bg-white/20 z-10 pointer-events-none transition-opacity duration-300 ${
//           controlsVisible || hasError ? "opacity-0" : "opacity-100"
//         }`}
//       >
//         <div className="h-full bg-white/85" style={{ width: `${progressPercent}%` }} />
//       </div>

//       {/* Bottom control bar */}
//       <div
//         data-no-like
//         onClick={(e) => e.stopPropagation()}
//         onPointerMove={(e) => {
//           if (e.pointerType === "mouse") revealControls();
//         }}
//         className={`absolute bottom-0 left-0 right-0 px-2.5 sm:px-3.5 pt-10 flex flex-col z-30 transition-opacity duration-300 cursor-default ${
//           isFullscreen
//             ? "pb-[max(0.5rem,env(safe-area-inset-bottom))]"
//             : "pb-2 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
//         } ${controlsVisible && !hasError ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
//       >
//         {/* Scrubber: tall invisible hit area, slim visible track */}
//         <div
//           ref={trackRef}
//           role="slider"
//           aria-label="Seek"
//           aria-valuemin={0}
//           aria-valuemax={Math.round(duration) || 0}
//           aria-valuenow={Math.round(displayTime)}
//           onPointerDown={handleScrubStart}
//           onPointerMove={handleScrubMove}
//           onPointerUp={handleScrubEnd}
//           onPointerCancel={handleScrubEnd}
//           onPointerLeave={handleScrubLeave}
//           className="relative w-full h-7 flex items-center cursor-pointer touch-none group/bar px-1"
//         >
//           <div
//             className={`relative w-full rounded-full bg-white/25 transition-all ${
//               isScrubbing ? "h-2" : "h-1 group-hover/bar:h-1.5"
//             }`}
//           >
//             <div
//               className="absolute inset-y-0 left-0 rounded-full bg-white/30"
//               style={{ width: `${bufferedPercent}%` }}
//             />
//             <div
//               className="absolute inset-y-0 left-0 rounded-full bg-white"
//               style={{ width: `${progressPercent}%` }}
//             />
//             <span
//               className={`absolute top-1/2 w-3 h-3 -translate-y-1/2 -translate-x-1/2 rounded-full bg-white shadow transition-transform ${
//                 isScrubbing ? "scale-150" : "scale-100"
//               }`}
//               style={{ left: `${progressPercent}%` }}
//             />
//           </div>

//           {previewRatio !== null && duration > 0 && (
//             <div
//               className="absolute -top-5 -translate-x-1/2 px-1.5 py-0.5 rounded-md bg-black/75 text-white text-[11px] font-bold tabular-nums font-Quicksand pointer-events-none"
//               style={{ left: `clamp(24px, ${previewRatio * 100}%, calc(100% - 24px))` }}
//             >
//               {formatDuration(previewRatio * duration)}
//             </div>
//           )}
//         </div>

//         {/* Buttons row */}
//         <div className="flex items-center justify-between text-white">
//           <div className="flex items-center gap-0.5">
//             <button
//               type="button"
//               onClick={(e) => {
//                 e.stopPropagation();
//                 togglePlayback();
//                 revealControls();
//               }}
//               aria-label={isPlaying ? "Pause" : "Play"}
//               className={iconBtn}
//             >
//               {isPlaying ? <Pause size={17} /> : <Play size={17} className="fill-white" />}
//             </button>

//             <button
//               type="button"
//               onClick={toggleMute}
//               aria-label={isMuted ? "Unmute" : "Mute"}
//               className={iconBtn}
//             >
//               {isMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
//             </button>

//             <span className="ml-1 text-[11.5px] tabular-nums font-Quicksand font-semibold text-white/90">
//               {formatDuration(displayTime)} / {formatDuration(duration)}
//             </span>
//           </div>

//           <div className="flex items-center gap-0.5">
//             <button
//               type="button"
//               onClick={(e) => {
//                 e.stopPropagation();
//                 setShowMenu((prev) => !prev);
//                 revealControls();
//               }}
//               aria-label="Playback settings"
//               aria-expanded={showMenu}
//               className="flex items-center gap-1 h-9 px-2.5 rounded-full hover:bg-white/15 active:bg-white/20 text-[11.5px] font-Quicksand font-bold tracking-wide transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
//             >
//               <Settings size={14} />
//               <span>{playbackRate === 1 ? "HD" : `${playbackRate}x`}</span>
//             </button>

//             <button
//               type="button"
//               onClick={toggleFullscreen}
//               aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
//               className={iconBtn}
//             >
//               {isFullscreen ? <Minimize size={17} /> : <Maximize size={17} />}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   // CSS-fullscreen fallback: portal to <body> (the feed's transformed carousel would trap a fixed element)
//   if (pseudoFs && typeof document !== "undefined") {
//     return (
//       <>
//         <div style={{ height: placeholderH }} className="w-full bg-zinc-950 shrink-0" />
//         {createPortal(content, document.body)}
//       </>
//     );
//   }

//   return content;
// };

// export default CustomVideoPlayer;



import { useState, useEffect, useRef, useCallback } from "react";
import ReactPlayer from "react-player";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Settings,
  Maximize,
  Loader2,
  RotateCw,
  Check,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import FullscreenVideoModal, { formatDuration } from "./FullscreenVideoModal";

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
const SKIP_SECONDS = 10;
const KEY_SKIP_SECONDS = 5;
const DOUBLE_TAP_MS = 260;
const HIDE_DELAY_MS = 2600;

// Shared across all feed cards so unmuting once sticks while scrolling
let preferredMuted = true;

const iconBtn =
  "w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/15 active:bg-white/20 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60";

const CustomVideoPlayer = ({ src, isActive, onReady }) => {
  const containerRef = useRef(null);
  const playerRef = useRef(null);
  const trackRef = useRef(null);
  const hideTimerRef = useRef(null);
  const tapTimerRef = useRef(null);
  const flashTimerRef = useRef(null);
  const lastTapRef = useRef(0);
  const lastRevealRef = useRef(0);
  const lastPointerTypeRef = useRef("mouse");

  const [isInView, setIsInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(preferredMuted);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [bufferedPercent, setBufferedPercent] = useState(0);
  const [isBuffering, setIsBuffering] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  const [showControls, setShowControls] = useState(false);
  const [activity, setActivity] = useState(0);
  const [showMenu, setShowMenu] = useState(false);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [previewRatio, setPreviewRatio] = useState(null);
  const [seekFlash, setSeekFlash] = useState(null);

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [modalStartTime, setModalStartTime] = useState(0);

  // Pause inline video whenever the fullscreen modal is open
  const isPlaying =
    !isFullscreen && isInView && isActive && pageVisible && !userPaused && !hasError;
  const controlsVisible =
    !isFullscreen && isActive && isInView && (showControls || userPaused || isScrubbing || hasError);

  /* ----------------------------- controls visibility ----------------------------- */

  const revealControls = useCallback(() => {
    setShowControls(true);
    setActivity((n) => n + 1);
  }, []);

  const hideControlsNow = useCallback(() => {
    setShowControls(false);
    setShowMenu(false);
  }, []);

  useEffect(() => {
    if (!showControls || isScrubbing || showMenu || !isPlaying) return;
    hideTimerRef.current = setTimeout(hideControlsNow, HIDE_DELAY_MS);
    return () => clearTimeout(hideTimerRef.current);
  }, [showControls, activity, isScrubbing, showMenu, isPlaying, hideControlsNow]);

  /* ---------------------------------- lifecycle ---------------------------------- */

  useEffect(() => {
    setUserPaused(false);
    setCurrentTime(0);
    setBufferedPercent(0);
    setIsBuffering(true);
    setHasError(false);
  }, [src, retryKey]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), {
      threshold: 0.6,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!(isInView && isActive)) {
      hideControlsNow();
      setIsScrubbing(false);
      setPreviewRatio(null);
    }
  }, [isInView, isActive, hideControlsNow]);

  useEffect(() => {
    const onVisibility = () => setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(
    () => () => {
      clearTimeout(hideTimerRef.current);
      clearTimeout(tapTimerRef.current);
      clearTimeout(flashTimerRef.current);
    },
    []
  );

  /* ----------------------------------- actions ----------------------------------- */

  const togglePlayback = useCallback(() => setUserPaused((p) => !p), []);

  const seekTo = useCallback(
    (time) => {
      const el = playerRef.current;
      if (!el || !duration) return;
      const next = Math.min(Math.max(time, 0), duration);
      el.currentTime = next;
      setCurrentTime(next);
    },
    [duration]
  );

  const skip = useCallback(
    (delta) => {
      const base = playerRef.current?.currentTime ?? currentTime;
      seekTo(base + delta);
    },
    [currentTime, seekTo]
  );

  const flashSeek = (dir) => {
    clearTimeout(flashTimerRef.current);
    setSeekFlash({ dir, id: Date.now() });
    flashTimerRef.current = setTimeout(() => setSeekFlash(null), 500);
  };

  const toggleMute = (e) => {
    e?.stopPropagation();
    setIsMuted((prev) => {
      preferredMuted = !prev;
      return !prev;
    });
    revealControls();
  };

  const openFullscreen = (e) => {
    e?.stopPropagation();
    const exactTime = playerRef.current?.currentTime ?? currentTime;
    preferredMuted = false;
    setIsMuted(false);
    setModalStartTime(exactTime);
    setShowMenu(false);
    setIsFullscreen(true);
  };

  const handleCloseFullscreen = ({ currentTime: exitTime, isMuted: exitMuted, playbackRate: exitRate }) => {
    setIsFullscreen(false);
    preferredMuted = exitMuted;
    setIsMuted(exitMuted);
    setPlaybackRate(exitRate);
    setUserPaused(false);
    if (playerRef.current && Number.isFinite(exitTime)) {
      playerRef.current.currentTime = exitTime;
      setCurrentTime(exitTime);
    }
    revealControls();
  };

  /* ------------------------------- tap / click logic ------------------------------- */

  const handleTouchTap = (e) => {
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const now = Date.now();

    if (tapTimerRef.current && now - lastTapRef.current < DOUBLE_TAP_MS) {
      clearTimeout(tapTimerRef.current);
      tapTimerRef.current = null;
      lastTapRef.current = 0;
      if (x < 0.38) {
        skip(-SKIP_SECONDS);
        flashSeek("back");
      } else if (x > 0.62) {
        skip(SKIP_SECONDS);
        flashSeek("forward");
      } else {
        togglePlayback();
      }
      return;
    }

    lastTapRef.current = now;
    tapTimerRef.current = setTimeout(() => {
      tapTimerRef.current = null;
      setShowControls((prev) => !prev);
      setActivity((n) => n + 1);
    }, DOUBLE_TAP_MS);
  };

  const handleContainerClick = (e) => {
    e.stopPropagation();
    if (hasError) return;

    if (lastPointerTypeRef.current === "touch") {
      handleTouchTap(e);
      return;
    }
    if (showMenu) {
      setShowMenu(false);
      return;
    }
    togglePlayback();
    revealControls();
  };

  const handlePointerMove = (e) => {
    lastPointerTypeRef.current = e.pointerType;
    if (e.pointerType !== "mouse") return;
    const now = Date.now();
    if (!showControls || now - lastRevealRef.current > 350) {
      lastRevealRef.current = now;
      revealControls();
    }
  };

  const handleKeyDown = (e) => {
    if (e.target !== e.currentTarget) return;
    switch (e.key) {
      case " ":
      case "k":
        e.preventDefault();
        togglePlayback();
        break;
      case "ArrowLeft":
        e.preventDefault();
        skip(-KEY_SKIP_SECONDS);
        flashSeek("back");
        break;
      case "ArrowRight":
        e.preventDefault();
        skip(KEY_SKIP_SECONDS);
        flashSeek("forward");
        break;
      case "m":
        toggleMute();
        break;
      case "f":
        openFullscreen();
        return;
      default:
        return;
    }
    revealControls();
  };

  /* ----------------------------------- scrubber ----------------------------------- */

  const ratioFromEvent = (e) => {
    const rect = trackRef.current.getBoundingClientRect();
    return Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
  };

  const handleScrubStart = (e) => {
    e.stopPropagation();
    if (!duration) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsScrubbing(true);
    setPreviewRatio(ratioFromEvent(e));
  };

  const handleScrubMove = (e) => {
    e.stopPropagation();
    if (!duration) return;
    if (isScrubbing || e.pointerType === "mouse") setPreviewRatio(ratioFromEvent(e));
  };

  const handleScrubEnd = (e) => {
    e.stopPropagation();
    if (isScrubbing) {
      seekTo(ratioFromEvent(e) * duration);
      setIsScrubbing(false);
      setPreviewRatio(null);
      revealControls();
    }
  };

  const handleProgress = (e) => {
    const v = e.currentTarget;
    if (!v.duration || !v.buffered?.length) return;
    for (let i = 0; i < v.buffered.length; i++) {
      if (v.buffered.start(i) <= v.currentTime && v.buffered.end(i) >= v.currentTime) {
        setBufferedPercent((v.buffered.end(i) / v.duration) * 100);
        return;
      }
    }
  };

  /* ------------------------------------ render ------------------------------------ */

  const liveRatio = duration ? currentTime / duration : 0;
  const displayRatio = isScrubbing && previewRatio !== null ? previewRatio : liveRatio;
  const displayTime = isScrubbing && previewRatio !== null ? previewRatio * duration : currentTime;
  const progressPercent = displayRatio * 100;

  const showCenterButton = controlsVisible && !isBuffering && !hasError;
  const showSpinner = !isFullscreen && ((isPlaying && isBuffering) || (isScrubbing && isBuffering));
  const showUnmuteHint = isPlaying && isMuted && !controlsVisible && !hasError && !isBuffering;

  return (
    <>
      <div
        ref={containerRef}
        tabIndex={0}
        role="group"
        aria-label="Video player"
        onKeyDown={handleKeyDown}
        onPointerDown={(e) => {
          lastPointerTypeRef.current = e.pointerType;
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse" && !isScrubbing && isPlaying) hideControlsNow();
        }}
        onClick={handleContainerClick}
        style={{ WebkitTapHighlightColor: "transparent" }}
        className="relative w-full max-h-130 bg-zinc-950 flex items-center justify-center shrink-0 overflow-hidden cursor-pointer select-none touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/50"
      >
        <ReactPlayer
          key={retryKey}
          ref={playerRef}
          src={src}
          playing={isPlaying}
          muted={isMuted}
          playbackRate={playbackRate}
          loop
          controls={false}
          playsInline
          preload="metadata"
          width="100%"
          height="100%"
          style={{ maxHeight: "32.5rem", position: "relative" }}
          onLoadedData={() => {
            setIsBuffering(false);
            setHasError(false);
            onReady?.();
          }}
          onCanPlay={() => setIsBuffering(false)}
          onPlaying={() => setIsBuffering(false)}
          onWaiting={() => setIsBuffering(true)}
          onError={() => {
            setIsBuffering(false);
            setHasError(true);
            onReady?.();
          }}
          onProgress={handleProgress}
          onTimeUpdate={(e) => {
            if (!isScrubbing) setCurrentTime(e.currentTarget.currentTime);
          }}
          onDurationChange={(e) => setDuration(e.currentTarget.duration)}
          className="w-full max-h-130 [&_video]:max-h-130 [&_video]:w-full [&_video]:object-contain"
        />

        {/* Double-tap seek feedback */}
        <AnimatePresence>
          {seekFlash && (
            <motion.div
              key={seekFlash.id}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className={`absolute inset-y-0 w-1/3 z-20 flex flex-col items-center justify-center gap-1 text-white bg-white/15 backdrop-blur-xs pointer-events-none ${
                seekFlash.dir === "back" ? "left-0 rounded-r-[60%]" : "right-0 rounded-l-[60%]"
              }`}
            >
              {seekFlash.dir === "back" ? <ChevronsLeft size={26} /> : <ChevronsRight size={26} />}
              <span className="text-[12px] font-bold font-Quicksand">{SKIP_SECONDS}s</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Buffering spinner */}
        {showSpinner && (
          <div className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-black/45 backdrop-blur-md flex items-center justify-center z-20 pointer-events-none">
            <Loader2 size={22} className="animate-spin text-white" />
          </div>
        )}

        {/* Muted autoplay hint */}
        <AnimatePresence>
          {showUnmuteHint && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={toggleMute}
              aria-label="Unmute video"
              className="absolute top-3 left-3 z-20 flex items-center gap-1.5 pl-2 pr-2.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white text-[11.5px] font-bold font-Quicksand cursor-pointer"
            >
              <VolumeX size={14} />
              Tap to unmute
            </motion.button>
          )}
        </AnimatePresence>

        {/* Error state */}
        {hasError && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-zinc-950/85 text-white text-center px-6"
          >
            <p className="text-[13.5px] font-semibold font-Quicksand">
              This video couldn&apos;t be loaded
            </p>
            <button
              type="button"
              onClick={() => setRetryKey((k) => k + 1)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-[12.5px] font-bold font-Quicksand transition-colors cursor-pointer"
            >
              <RotateCw size={14} />
              Try again
            </button>
          </div>
        )}

        {/* Center Play / Pause */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            togglePlayback();
            revealControls();
          }}
          aria-label={isPlaying ? "Pause video" : "Play video"}
          className={`absolute inset-0 m-auto w-14 h-14 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 hover:bg-black/65 z-20 cursor-pointer ${
            showCenterButton ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        >
          {isPlaying ? (
            <Pause size={22} className="fill-white" />
          ) : (
            <Play size={22} className="fill-white ml-0.5" />
          )}
        </button>

        {/* Settings popover */}
        <AnimatePresence>
          {showMenu && controlsVisible && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.97 }}
              transition={{ duration: 0.15 }}
              onClick={(e) => e.stopPropagation()}
              onPointerMove={(e) => e.stopPropagation()}
              className="absolute bottom-16 right-3 w-56 max-w-[calc(100%-1.5rem)] rounded-xl bg-zinc-900/95 backdrop-blur-xl border border-white/15 p-2.5 text-white shadow-xl z-40 font-Quicksand cursor-default origin-bottom-right"
            >
              <div className="text-[11px] tracking-wide text-zinc-400 font-bold px-2 pb-1.5 border-b border-white/10">
                Playback speed
              </div>
              <div className="grid grid-cols-3 gap-1.5 mt-2">
                {SPEEDS.map((rate) => {
                  const active = rate === playbackRate;
                  return (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => {
                        setPlaybackRate(rate);
                        setShowMenu(false);
                        revealControls();
                      }}
                      className={`flex items-center justify-center gap-1 py-2 rounded-lg text-[12.5px] font-bold transition-colors cursor-pointer ${
                        active ? "bg-white text-zinc-900" : "bg-white/10 hover:bg-white/20 text-white"
                      }`}
                    >
                      {active && <Check size={12} strokeWidth={3} />}
                      {rate === 1 ? "1.0x" : `${rate}x`}
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center justify-between px-2 pt-2.5 mt-2 border-t border-white/10 text-[12px] text-zinc-400">
                <span>Quality</span>
                <span className="text-[10.5px] font-bold px-1.5 py-0.5 rounded bg-white/10 text-zinc-300">
                  Auto (Original)
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Thin progress line while controls are hidden */}
        <div
          className={`absolute bottom-0 inset-x-0 h-0.5 bg-white/20 z-10 pointer-events-none transition-opacity duration-300 ${
            controlsVisible || hasError ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="h-full bg-white/85" style={{ width: `${progressPercent}%` }} />
        </div>

        {/* Bottom control bar */}
        <div
          onClick={(e) => e.stopPropagation()}
          onPointerMove={(e) => {
            if (e.pointerType === "mouse") revealControls();
          }}
          className={`absolute bottom-0 inset-x-0 px-2.5 sm:px-3.5 pt-10 pb-2 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col z-30 transition-opacity duration-300 cursor-default ${
            controlsVisible && !hasError ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        >
          {/* Scrubber */}
          <div
            ref={trackRef}
            role="slider"
            aria-label="Seek"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration) || 0}
            aria-valuenow={Math.round(displayTime)}
            onPointerDown={handleScrubStart}
            onPointerMove={handleScrubMove}
            onPointerUp={handleScrubEnd}
            onPointerCancel={handleScrubEnd}
            onPointerLeave={() => {
              if (!isScrubbing) setPreviewRatio(null);
            }}
            className="relative w-full h-7 flex items-center cursor-pointer touch-none group/bar px-1"
          >
            <div
              className={`relative w-full rounded-full bg-white/25 transition-all ${
                isScrubbing ? "h-2" : "h-1 group-hover/bar:h-1.5"
              }`}
            >
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-white/30"
                style={{ width: `${bufferedPercent}%` }}
              />
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-white"
                style={{ width: `${progressPercent}%` }}
              />
              <span
                className={`absolute top-1/2 w-3 h-3 -translate-y-1/2 -translate-x-1/2 rounded-full bg-white shadow transition-transform ${
                  isScrubbing ? "scale-150" : "scale-100"
                }`}
                style={{ left: `${progressPercent}%` }}
              />
            </div>

            {previewRatio !== null && duration > 0 && (
              <div
                className="absolute -top-5 -translate-x-1/2 px-1.5 py-0.5 rounded-md bg-black/75 text-white text-[11px] font-bold tabular-nums font-Quicksand pointer-events-none"
                style={{ left: `clamp(24px, ${previewRatio * 100}%, calc(100% - 24px))` }}
              >
                {formatDuration(previewRatio * duration)}
              </div>
            )}
          </div>

          {/* Buttons row */}
          <div className="flex items-center justify-between text-white">
            <div className="flex items-center gap-0.5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlayback();
                  revealControls();
                }}
                aria-label={isPlaying ? "Pause" : "Play"}
                className={iconBtn}
              >
                {isPlaying ? <Pause size={17} /> : <Play size={17} className="fill-white" />}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute" : "Mute"}
                className={iconBtn}
              >
                {isMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
              </button>

              <span className="ml-1 text-[11.5px] tabular-nums font-Quicksand font-semibold text-white/90">
                {formatDuration(displayTime)} / {formatDuration(duration)}
              </span>
            </div>

            <div className="flex items-center gap-0.5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowMenu((prev) => !prev);
                  revealControls();
                }}
                aria-label="Playback settings"
                aria-expanded={showMenu}
                className="flex items-center gap-1 h-9 px-2.5 rounded-full hover:bg-white/15 active:bg-white/20 text-[11.5px] font-Quicksand font-bold tracking-wide transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <Settings size={14} />
                {/* <span>{playbackRate === 1 ? "HD" : `${playbackRate}x`}</span> */}
              </button>

              <button
                type="button"
                onClick={openFullscreen}
                aria-label="Enter fullscreen"
                className={iconBtn}
              >
                <Maximize size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated Distraction-Free Fullscreen Modal */}
      <FullscreenVideoModal
        isOpen={isFullscreen}
        src={src}
        initialTime={modalStartTime}
        initialMuted={isMuted}
        initialPlaybackRate={playbackRate}
        onClose={handleCloseFullscreen}
      />
    </>
  );
};

export default CustomVideoPlayer;

