import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { WifiOff, WifiLow, RotateCw, Wifi, X } from "lucide-react";

/**
 * ConnectionStatus
 * Renders a small, non-blocking indicator instead of taking over the page.
 *
 * It publishes its own on-screen height to the CSS variable
 * `--hearthen-top-offset` on <html>, so any other `fixed` element (the
 * header, most notably) can position itself with
 * `top: var(--hearthen-top-offset, env(safe-area-inset-top))`
 * and automatically slide down when the banner appears/disappears —
 * no manual coordination between components needed.
 *
 * - "offline": a persistent top banner (pulsing dot + retry button).
 * - "slow": a brief bottom-right toast that auto-dismisses.
 * - "online": renders nothing, offset resets to just the safe area.
 *
 * Usage: <ConnectionStatus status={connStatus} onRetry={checkConnection} />
 * Mount it once near the top of your app.
 */


export default function ConnectionStatus({ status, onRetry }) {
  const [showSlowToast, setShowSlowToast] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const bannerRef = useRef(null);

  // Publish the banner's real height (incl. safe-area padding) so the
  // header — or anything else fixed to the top — can offset below it.
  useLayoutEffect(() => {
    const root = document.documentElement;

    if (status !== "offline" || !bannerRef.current) {
      root.style.setProperty("--hearthen-top-offset", "env(safe-area-inset-top)");
      return;
    }

    const el = bannerRef.current;
    const update = () => {
      root.style.setProperty(
        "--hearthen-top-offset",
        `calc(env(safe-area-inset-top) + ${el.offsetHeight}px)`
      );
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [status]);

  // Reset on unmount so nothing is left permanently offset.
  useEffect(() => {
    return () => {
      document.documentElement.style.setProperty("--hearthen-top-offset", "env(safe-area-inset-top)");
    };
  }, []);

  // Show the "slow" toast briefly, then auto-hide so it doesn't linger
  useEffect(() => {
    if (status === "slow") {
      setShowSlowToast(true);
      const t = setTimeout(() => setShowSlowToast(false), 4000);
      return () => clearTimeout(t);
    }
    setShowSlowToast(false);
  }, [status]);

  const handleRetry = async () => {
    if (!onRetry || retrying) return;
    setRetrying(true);
    await onRetry();
    setTimeout(() => setRetrying(false), 600);
  };

  return (
    <>
      {/* OFFLINE — persistent, sits above everything, pushes the header down */}
      {status === "offline" && (
        <div
          ref={bannerRef}
          role="status"
          aria-live="assertive"
          className="fixed top-0 left-0 right-0 z-[110] bg-gray-900 text-white shadow-md"
          style={{ paddingTop: "env(safe-area-inset-top)" }}
        >
          <div className="px-3 py-2 sm:py-2.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs sm:text-sm leading-tight">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
            </span>
            <WifiOff size={14} className="shrink-0" />

            {/* Short label on mobile, full sentence from sm up, so it never wraps to 2 lines and grows the banner unpredictably */}
            <span className="sm:hidden">Offline</span>
            <span className="hidden sm:inline">
              You're offline — we'll keep listening for a signal
              <span className="inline-block animate-pulse">…</span>
            </span>

            <button
              onClick={handleRetry}
              disabled={retrying}
              className="flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 px-2.5 py-0.5 text-[11px] sm:text-xs font-medium transition disabled:opacity-50 shrink-0"
            >
              <RotateCw size={11} className={retrying ? "animate-spin" : ""} />
              {retrying ? "Checking…" : "Retry"}
            </button>
          </div>
        </div>
      )}

      {/* SLOW — brief, dismissible, non-blocking toast (independent of the header stack) */}
     
      {showSlowToast && (
  <div
    role="status"
    aria-live="polite"
    className="fixed md:w-xl w-[95%]  left-1/2 -translate-x-1/2 z-110 bg-amber-500 text-white px-4 py-2 rounded-lg shadow-lg flex items-center justify-between text-xs sm:text-sm max-w-[calc(100vw-2rem)]"
    style={{ top: "calc(env(safe-area-inset-top) + 1rem)" }}
  >
    <div className=" flex items-center justify-normal gap-2">    
    <Wifi size={16} className="shrink-0" />
    <span>Connection is slow — things may take a moment</span></div>
    <button
      onClick={() => setShowSlowToast(false)}
      className="ml-1 text-white/80 hover:text-white text-xs shrink-0"
      aria-label="Dismiss"
    >
    <X/>
    </button>
  </div>
)}
    </>
  );
}