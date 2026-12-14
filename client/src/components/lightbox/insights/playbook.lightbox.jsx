import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Check,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Image as ImageIcon,
  ListChecks,
  Bookmark,
  Share2,
  Heart,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];
const hideScrollbar = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

const getImageUrl = (image) =>
  typeof image === "string" ? image : image?.url || "";

// Shared look for the three footer actions (icon + label, roomy touch targets)
const actionBtn =
  "flex h-10 items-center justify-center gap-2 rounded-full px-4 text-xs font-semibold transition active:scale-95 sm:h-10";
const actionIdle =
  "text-zinc-600 rounded-full hover:bg-white/80 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white";

export default function PlaybookLightbox({ isOpen, onClose, resource }) {
  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const contentRef = useRef(null);

  // Keep the latest onClose without re-running the reset effect when the parent re-renders
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  const steps = useMemo(() => {
    if (Array.isArray(resource?.steps) && resource.steps.length) {
      return resource.steps;
    }
    return [
      {
        title: "Overview",
        description: "No specific steps have been added to this playbook yet.",
      },
    ];
  }, [resource?.steps]);

  const gallery = useMemo(
    () => (resource?.galleryImages || []).map(getImageUrl).filter(Boolean),
    [resource?.galleryImages]
  );

  // Reset and lock page scroll only when a playbook opens
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setActiveStep(0);
    setCompletedSteps([]);
    setLiked(Boolean(resource?.isLiked));
    setSaved(Boolean(resource?.isSaved));
    setCopied(false);

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, resource]);

  // Keyboard: Esc closes, arrows move between steps
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeRef.current?.();
      if (event.key === "ArrowRight") {
        setActiveStep((current) => Math.min(steps.length - 1, current + 1));
      }
      if (event.key === "ArrowLeft") {
        setActiveStep((current) => Math.max(0, current - 1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, steps.length]);

  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeStep]);

  const handleShare = async () => {
    const shareData = {
      title: resource?.mainTitle || "Doxtell Playbook",
      text: resource?.summary || "",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareData.url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1600);
      }
    } catch {
      // Sharing was cancelled or unavailable.
    }
  };

  if (!resource) return null;

  const currentStep = steps[activeStep] || steps[0];
  const completedCount = completedSteps.length;
  const progress = (completedCount / steps.length) * 100;
  const isLastStep = activeStep === steps.length - 1;
  const isCurrentComplete = completedSteps.includes(activeStep);

  // Optional like count: shown only when the resource provides one
  const hasLikeCount = typeof resource.likesCount === "number";
  const baseLikes = (resource.likesCount || 0) - (resource.isLiked ? 1 : 0);
  const likeCount = baseLikes + (liked ? 1 : 0);

  const markCompleteAndContinue = () => {
    setCompletedSteps((previous) =>
      previous.includes(activeStep) ? previous : [...previous, activeStep]
    );

    if (!isLastStep) {
      setActiveStep((current) => current + 1);
    } else {
      onClose?.();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center sm:p-4 lg:p-6">
          <motion.button
            type="button"
            aria-label="Close playbook"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-zinc-950/55 backdrop-blur-[3px]"
          />

          <motion.section
            role="dialog"
            aria-modal="true"
            aria-label={resource.mainTitle || "Playbook"}
            initial={{ opacity: 0, y: 18, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="relative flex h-full w-full max-w-5xl flex-col overflow-hidden bg-white/85 text-zinc-900 shadow-2xl shadow-black/20 backdrop-blur-2xl dark:bg-zinc-950/80 dark:text-zinc-100 sm:h-[min(820px,92vh)] sm:rounded-2xl sm:ring-1 sm:ring-white/50 dark:sm:ring-white/10"
          >
            {/* Header: Type & Close only */}
            <header className="relative z-20 flex h-14 shrink-0 items-center justify-between border-b border-white/60 bg-white/55 px-4 shadow-sm shadow-black/[0.02] backdrop-blur-2xl dark:border-white/[0.08] dark:bg-zinc-950/45 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/70 bg-white/70 text-zinc-600 shadow-xs dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-300">
                  <ListChecks size={16} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                      Playbook
                    </span>
                    <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                    <span className="text-[10px] text-zinc-400">
                      {completedCount}/{steps.length} done
                    </span>
                  </div>
                  <p className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    {resource.mainTitle || "Playbook"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-zinc-500 transition hover:bg-white/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X size={17} />
              </button>
            </header>

            {/* Thin progress indicator */}
            <div className="h-[2px] shrink-0 bg-zinc-200/60 dark:bg-zinc-900">
              <motion.div
                className="h-full bg-zinc-900 dark:bg-zinc-100"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: EASE }}
              />
            </div>

            <div className="flex min-h-0 flex-1 flex-col md:flex-row">
              {/* Step navigation: horizontal on mobile, vertical on desktop */}
              <aside className="shrink-0 border-b border-white/60 bg-white/35 backdrop-blur-2xl dark:border-white/[0.08] dark:bg-white/[0.025] md:w-[250px] md:border-b-0 md:border-r">
                <div className="hidden px-5 pb-4 pt-6 md:block">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                    Your guide
                  </p>
                  <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    Move through each step at your own pace.
                  </p>
                </div>

                <nav
                  aria-label="Playbook steps"
                  className={`flex gap-2 overflow-x-auto px-4 py-2 ${hideScrollbar} md:block md:space-y-1 md:overflow-y-auto md:px-3 md:py-2`}
                >
                  {steps.map((step, index) => {
                    const complete = completedSteps.includes(index);
                    const active = activeStep === index;

                    return (
                      <button
                        type="button"
                        key={`${step.title || "step"}-${index}`}
                        onClick={() => setActiveStep(index)}
                        aria-current={active ? "step" : undefined}
                        className={`flex min-w-[138px] items-center gap-2.5 rounded-lg px-3 py-2 text-left transition md:w-full ${
                          active
                            ? "border-white/80 bg-white/65 text-zinc-950 shadow-sm shadow-black/[0.03] backdrop-blur-xl ring-1 ring-white/70 dark:border-white/10 dark:bg-white/[0.07] dark:text-white dark:ring-white/10"
                            : "text-zinc-500 hover:bg-white/70 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900/60 dark:hover:text-zinc-200"
                        }`}
                      >
                        <div
                          className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-[10px] font-semibold ${
                            complete
                              ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                              : active
                                ? "border-zinc-400 text-zinc-900 dark:border-zinc-500 dark:text-white"
                                : "border-zinc-300 text-zinc-400 dark:border-zinc-700"
                          }`}
                        >
                          {complete ? <Check size={12} /> : index + 1}
                        </div>
                        <div className="min-w-0 flex-1 truncate text-xs font-medium">
                          {step.title || `Step ${index + 1}`}
                        </div>
                      </button>
                    );
                  })}
                </nav>
              </aside>

              {/* Main step content */}
              <main className="flex min-h-0 flex-1 flex-col bg-gradient-to-b from-white/25 to-transparent dark:from-white/[0.025]">
                <div
                  ref={contentRef}
                  className={`min-h-0 flex-1 overflow-y-auto ${hideScrollbar}`}
                >
                  <div className="mx-auto max-w-2xl px-5 pb-8 pt-8 sm:px-10 sm:pt-11">
                    <div className="mb-5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                      <span>Step {activeStep + 1}</span>
                      <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                      <span>{steps.length} total</span>
                      {isCurrentComplete && (
                        <span className="ml-auto inline-flex items-center gap-1 text-zinc-600 dark:text-zinc-300">
                          <CheckCircle2 size={12} /> Completed
                        </span>
                      )}
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeStep}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: EASE }}
                      >
                        <h1 className="max-w-xl font-serif text-3xl font-medium leading-tight tracking-[-0.035em] text-zinc-950 dark:text-zinc-50 sm:text-[2.65rem]">
                          {currentStep?.title || `Step ${activeStep + 1}`}
                        </h1>

                        <div className="mt-6 whitespace-pre-wrap text-[14px] leading-7 text-zinc-600 dark:text-zinc-300 sm:text-[15px] sm:leading-8">
                          {currentStep?.description ||
                            "No description has been added for this step."}
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    {gallery.length > 0 && activeStep === 0 && (
                      <section className="mt-10 border-t border-zinc-200/80 pt-6 dark:border-zinc-800">
                        <div className="mb-4 flex items-center justify-between">
                          <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
                            <ImageIcon size={15} />
                            <h2 className="text-[10px] font-semibold uppercase tracking-[0.18em]">
                              Visual references
                            </h2>
                          </div>
                          <span className="text-[10px] text-zinc-400">
                            {gallery.length} images
                          </span>
                        </div>

                        <div className="overflow-hidden rounded-xl border border-white/70 bg-white/45 p-1 shadow-lg shadow-black/[0.04] backdrop-blur-xl ring-1 ring-white/60 dark:border-white/10 dark:bg-white/[0.04] dark:ring-white/10">
                          <div className="aspect-[16/9] overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-900">
                            <img
                              src={gallery[0]}
                              alt={`${resource.mainTitle || "Playbook"} cover`}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                          </div>
                        </div>

                        {gallery.length > 1 && (
                          <div
                            className={`mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 ${hideScrollbar}`}
                          >
                            {gallery.slice(1).map((src, index) => (
                              <div
                                key={`${src}-${index}`}
                                className="h-24 w-36 shrink-0 snap-start overflow-hidden rounded-lg border border-white/60 bg-white/40 p-0.5 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] sm:h-28 sm:w-44"
                              >
                                <img
                                  src={src}
                                  alt={`Playbook reference ${index + 2}`}
                                  loading="lazy"
                                  className="h-full w-full rounded-md object-cover transition duration-500 hover:scale-[1.03]"
                                />
                              </div>
                            ))}
                          </div>
                        )}
                      </section>
                    )}
                  </div>
                </div>

                {/* Footer: actions get their own space, navigation sits beside or below */}
                <footer className="shrink-0 border-t border-white/60 bg-white/55 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_30px_rgba(0,0,0,0.025)] backdrop-blur-2xl dark:border-white/[0.08] dark:bg-zinc-950/55 sm:px-8 sm:py-4">
                  <div className="mx-auto flex max-w-2xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    {/* Like, Save, Share */}
                    <div
                      role="group"
                      aria-label="Playbook actions"
                      className="grid grid-cols-3 gap-1 rounded-full border border-white/70 bg-white/60 lg:p-1 p-0.5 shadow-xs backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.05] sm:flex"
                     >
                      <button
                        type="button"
                        onClick={() => setLiked((value) => !value)}
                        aria-pressed={liked}
                        aria-label={liked ? "Unlike playbook" : "Like playbook"}
                        className={`${actionBtn} ${
                          liked
                            ? "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                            : actionIdle
                        }`}
                      >
                        <motion.span
                          animate={liked ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                          transition={{ duration: 0.25 }}
                          className="grid place-items-center"
                        >
                          <Heart size={16} className={liked ? "fill-current" : ""} />
                        </motion.span>
                        <span>{liked ? "Liked" : "Like"}</span>
                        {hasLikeCount && (
                          <span className="tabular-nums opacity-60">{likeCount}</span>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setSaved((value) => !value)}
                        aria-pressed={saved}
                        aria-label={saved ? "Remove bookmark" : "Bookmark"}
                        className={`${actionBtn} ${
                          saved
                            ? "bg-zinc-900/[0.06] text-zinc-950 dark:bg-white/10 dark:text-white"
                            : actionIdle
                        }`}
                      >
                        <Bookmark size={16} className={saved ? "fill-current" : ""} />
                        <span>{saved ? "Saved" : "Save"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleShare}
                        aria-label="Share"
                        className={`${actionBtn} ${
                          copied
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : actionIdle
                        }`}
                      >
                        {copied ? <Check size={16} /> : <Share2 size={16} />}
                        <span>{copied ? "Copied" : "Share"}</span>
                      </button>
                    </div>

                    {/* Step controls */}
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveStep((current) => Math.max(0, current - 1))
                        }
                        disabled={activeStep === 0}
                        aria-label="Previous step"
                        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/70 bg-white/60 text-zinc-600 shadow-xs transition hover:bg-white hover:text-zinc-900 active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
                      >
                        <ChevronLeft size={18} />
                      </button>

                      <button
                        type="button"
                        onClick={markCompleteAndContinue}
                        className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-zinc-900 px-6 text-sm font-semibold text-white transition hover:bg-zinc-700 active:scale-[0.98] dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white sm:flex-none"
                      >
                        <span>
                          {isLastStep
                            ? isCurrentComplete
                              ? "Finish"
                              : "Complete"
                            : isCurrentComplete
                              ? "Next step"
                              : "Next"}
                        </span>
                        {isLastStep ? (
                          <CheckCircle2 size={16} />
                        ) : (
                          <ChevronRight size={16} />
                        )}
                      </button>
                    </div>
                  </div>
                </footer>
              </main>
            </div>
          </motion.section>
        </div>
      )}
    </AnimatePresence>
  );
}
