import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import ReactPlayer from "react-player";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Settings,
  Minimize,
  X,
  Loader2,
  RotateCw,
  Check,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
const SKIP_SECONDS = 10;
const KEY_SKIP_SECONDS = 5;
const DOUBLE_TAP_MS = 260;
const HIDE_DELAY_MS = 2600;

export const formatDuration = (seconds) => {
  if (!seconds || !Number.isFinite(seconds)) return "0:00";
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  const ss = secs < 10 ? `0${secs}` : secs;
  if (hrs > 0) return `${hrs}:${mins < 10 ? "0" : ""}${mins}:${ss}`;
  return `${mins}:${ss}`;
};

const iconBtn =
  "w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/15 active:bg-white/25 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60";

const FullscreenVideoModal = ({
  isOpen,
  src,
  initialTime = 0,
  initialMuted = false,
  initialPlaybackRate = 1,
  onClose,
}) => {
  const playerRef = useRef(null);
  const frameRef = useRef(null);
  const trackRef = useRef(null);
  const hideTimerRef = useRef(null);
  const tapTimerRef = useRef(null);
  const flashTimerRef = useRef(null);
  const lastTapRef = useRef(0);
  const lastRevealRef = useRef(0);
  const lastPointerTypeRef = useRef("mouse");
  const appliedInitialSeekRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(initialMuted);
  const [playbackRate, setPlaybackRate] = useState(initialPlaybackRate);
  const [currentTime, setCurrentTime] = useState(initialTime);
  const [duration, setDuration] = useState(0);
  const [bufferedPercent, setBufferedPercent] = useState(0);
  const [isBuffering, setIsBuffering] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  const [showControls, setShowControls] = useState(true);
  const [activity, setActivity] = useState(0);
  const [showMenu, setShowMenu] = useState(false);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [previewRatio, setPreviewRatio] = useState(null);
  const [seekFlash, setSeekFlash] = useState(null);

  const controlsVisible = showControls || !isPlaying || isScrubbing || hasError;

  const revealControls = useCallback(() => {
    setShowControls(true);
    setActivity((n) => n + 1);
  }, []);

  const hideControlsNow = useCallback(() => {
    setShowControls(false);
    setShowMenu(false);
  }, []);

  const handleClose = useCallback(() => {
    const exactTime = playerRef.current?.currentTime ?? currentTime;
    onClose?.({
      currentTime: exactTime,
      isMuted,
      playbackRate,
    });
  }, [currentTime, isMuted, playbackRate, onClose]);

  // Sync initial props each time modal opens
  useEffect(() => {
    if (!isOpen) return;
    appliedInitialSeekRef.current = false;
    setIsPlaying(true);
    setIsMuted(initialMuted);
    setPlaybackRate(initialPlaybackRate);
    setCurrentTime(initialTime);
    setIsBuffering(true);
    setHasError(false);
    setShowControls(true);
    setShowMenu(false);
    setActivity((n) => n + 1);
  }, [isOpen, src, initialTime, initialMuted, initialPlaybackRate]);

  // Lock background scroll & bind Escape key while open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, handleClose]);

  // Auto-hide controls after inactivity
  useEffect(() => {
    if (!isOpen || !showControls || isScrubbing || showMenu || !isPlaying) return;
    hideTimerRef.current = setTimeout(hideControlsNow, HIDE_DELAY_MS);
    return () => clearTimeout(hideTimerRef.current);
  }, [isOpen, showControls, activity, isScrubbing, showMenu, isPlaying, hideControlsNow]);

  useEffect(
    () => () => {
      clearTimeout(hideTimerRef.current);
      clearTimeout(tapTimerRef.current);
      clearTimeout(flashTimerRef.current);
    },
    []
  );

  /* ----------------------------- playback actions ----------------------------- */

  const togglePlayback = useCallback(() => setIsPlaying((p) => !p), []);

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
    setIsMuted((prev) => !prev);
    revealControls();
  };

  /* ----------------------------- pointer & keyboard ----------------------------- */

  const handleTouchTap = (e) => {
    const rect = frameRef.current.getBoundingClientRect();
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

  const handleFrameClick = (e) => {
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
        handleClose();
        return;
      default:
        return;
    }
    revealControls();
  };

  /* --------------------------------- scrubber --------------------------------- */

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

  if (typeof document === "undefined") return null;

  const liveRatio = duration ? currentTime / duration : 0;
  const displayRatio = isScrubbing && previewRatio !== null ? previewRatio : liveRatio;
  const displayTime = isScrubbing && previewRatio !== null ? previewRatio * duration : currentTime;
  const progressPercent = displayRatio * 100;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="fullscreen-video-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={handleClose}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="dialog"
          aria-modal="true"
          aria-label="Expanded video player"
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-zinc-950/75 backdrop-blur-2xl md:p-6 select-none focus-visible:outline-none"
        >
          {/* Top-right floating close button on desktop backdrop */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleClose();
            }}
            aria-label="Close video"
            className="hidden md:flex fixed top-5 right-5 z-50 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/15 text-white items-center justify-center transition-all cursor-pointer"
          >
            <X size={18} strokeWidth={2.2} />
          </button>

          {/* Centered Video Stage: Full-screen on mobile, 40–50vw centered card on laptop */}
          <motion.div
            ref={frameRef}
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onPointerDown={(e) => {
              lastPointerTypeRef.current = e.pointerType;
            }}
            onPointerMove={handlePointerMove}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse" && !isScrubbing && isPlaying) hideControlsNow();
            }}
            onClick={handleFrameClick}
            style={{ WebkitTapHighlightColor: "transparent" }}
            className="relative w-full h-full md:w-[46vw] md:min-w-[40vw] md:max-w-[50vw] md:min-h-[340px] md:max-h-[95vh] bg-zinc-950 md:rounded-2xl md:border md:border-white/15 md:shadow-[0_28px_90px_rgba(0,0,0,0.85)] flex items-center justify-center overflow-hidden cursor-pointer touch-manipulation"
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
              preload="auto"
              width="100%"
              height="100%"
              style={{ maxHeight: "88vh" }}
              onLoadedData={() => {
                setIsBuffering(false);
                setHasError(false);
                if (!appliedInitialSeekRef.current && initialTime > 0 && playerRef.current) {
                  playerRef.current.currentTime = initialTime;
                  appliedInitialSeekRef.current = true;
                }
              }}
              onCanPlay={() => setIsBuffering(false)}
              onPlaying={() => setIsBuffering(false)}
              onWaiting={() => setIsBuffering(true)}
              onError={() => {
                setIsBuffering(false);
                setHasError(true);
              }}
              onProgress={handleProgress}
              onTimeUpdate={(e) => {
                if (!isScrubbing) setCurrentTime(e.currentTarget.currentTime);
              }}
              onDurationChange={(e) => setDuration(e.currentTarget.duration)}
              className="w-full h-full md:h-auto [&_video]:w-full [&_video]:h-full md:[&_video]:h-auto [&_video]:max-h-[100dvh] md:[&_video]:max-h-[88vh] [&_video]:object-contain"
            />

            {/* Mobile top-left close button */}
            <div
              onClick={(e) => e.stopPropagation()}
              className={`md:hidden absolute top-0 inset-x-0 z-30 flex items-center justify-between px-3 pt-[max(0.75rem,env(safe-area-inset-top))] pb-8 bg-gradient-to-b from-black/65 to-transparent transition-opacity duration-300 ${
                controlsVisible ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <button
                type="button"
                onClick={handleClose}
                aria-label="Exit fullscreen"
                className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/15 text-white flex items-center justify-center cursor-pointer"
              >
                <X size={19} strokeWidth={2.2} />
              </button>
            </div>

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
            {((isPlaying && isBuffering) || (isScrubbing && isBuffering)) && !hasError && (
              <div className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-black/50 backdrop-blur-md border border-white/15 flex items-center justify-center z-20 pointer-events-none">
                <Loader2 size={22} className="animate-spin text-white" />
              </div>
            )}

            {/* Error state */}
            {hasError && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-zinc-950/90 text-white text-center px-6"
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

            {/* Center Play / Pause button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                togglePlayback();
                revealControls();
              }}
              aria-label={isPlaying ? "Pause video" : "Play video"}
              className={`absolute inset-0 m-auto w-14 h-14 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 hover:bg-black/65 z-20 cursor-pointer ${
                controlsVisible && !isBuffering && !hasError
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              {isPlaying ? (
                <Pause size={22} className="fill-white" />
              ) : (
                <Play size={22} className="fill-white ml-0.5" />
              )}
            </button>

            {/* Speed & Quality Popover */}
            <AnimatePresence>
              {showMenu && controlsVisible && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  onClick={(e) => e.stopPropagation()}
                  onPointerMove={(e) => e.stopPropagation()}
                  className="absolute bottom-16 right-3.5 w-56 max-w-[calc(100%-1.75rem)] rounded-xl bg-zinc-900/95 backdrop-blur-xl border border-white/15 p-2.5 text-white shadow-2xl z-40 font-Quicksand cursor-default origin-bottom-right"
                  style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}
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
                            active
                              ? "bg-white text-zinc-900"
                              : "bg-white/10 hover:bg-white/20 text-white"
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

            {/* Thin progress indicator when controls are hidden */}
            <div
              className={`absolute bottom-0 inset-x-0 h-0.5 bg-white/15 z-10 pointer-events-none transition-opacity duration-300 ${
                controlsVisible ? "opacity-0" : "opacity-100"
              }`}
            >
              <div className="h-full bg-white/85" style={{ width: `${progressPercent}%` }} />
            </div>

            {/* Bottom Control Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              onPointerMove={(e) => {
                if (e.pointerType === "mouse") revealControls();
              }}
              className={`absolute bottom-0 inset-x-0 px-3 sm:px-4 pt-10 pb-[max(0.65rem,env(safe-area-inset-bottom))] bg-gradient-to-t from-black/85 via-black/45 to-transparent flex flex-col z-30 transition-opacity duration-300 cursor-default ${
                controlsVisible && !hasError
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none"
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
                    className="absolute -top-5 -translate-x-1/2 px-1.5 py-0.5 rounded-md bg-black/80 text-white text-[11px] font-bold tabular-nums font-Quicksand pointer-events-none"
                    style={{ left: `clamp(24px, ${previewRatio * 100}%, calc(100% - 24px))` }}
                  >
                    {formatDuration(previewRatio * duration)}
                  </div>
                )}
              </div>

              {/* Buttons Row */}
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

                  <span className="ml-1.5 text-[11.5px] tabular-nums font-Quicksand font-semibold text-white/90">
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
                    className="flex items-center gap-1 h-9 px-2.5 rounded-full hover:bg-white/15 active:bg-white/20 text-[11.5px] font-Quicksand font-bold tracking-wide transition-colors cursor-pointer"
                  >
                    <Settings size={14} />
                    {/* <span>{playbackRate === 1 ? "HD" : `${playbackRate}x`}</span> */}
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleClose();
                    }}
                    aria-label="Exit fullscreen"
                    className={iconBtn}
                  >
                    <Minimize size={17} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default FullscreenVideoModal;


