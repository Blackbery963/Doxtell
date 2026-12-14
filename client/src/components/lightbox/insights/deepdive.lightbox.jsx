// import React, { useEffect, useMemo, useRef, useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import {
//   X,
//   Clock3,
//   Share2,
//   Bookmark,
//   Check,
//   Heart,
// } from "lucide-react";

// const EASE = [0.22, 1, 0.36, 1];
// const hideScrollbar = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

// const getImageUrl = (image) =>
//   typeof image === "string" ? image : image?.url || "";

// const footerPillBtn =
//   "inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/60 px-3.5 py-1.5 text-xs font-medium text-zinc-600 shadow-xs backdrop-blur-xl transition hover:bg-white/85 hover:text-zinc-950 active:scale-95 dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-300 dark:hover:bg-white/[0.12] dark:hover:text-white";

// export default function DeepDiveLightbox({ isOpen, onClose, resource }) {
//   const [progress, setProgress] = useState(0);
//   const [liked, setLiked] = useState(false);
//   const [saved, setSaved] = useState(false);
//   const [copied, setCopied] = useState(false);
//   const scrollRef = useRef(null);

//   const authorName =
//     typeof resource?.author === "object"
//       ? resource.author?.name || resource.author?.username || "Unknown author"
//       : resource?.author || "Doxtell Editorial";

//   const cover = getImageUrl(resource?.coverImage);
//   const gallery = useMemo(
//     () => (resource?.galleryImages || []).map(getImageUrl).filter(Boolean),
//     [resource?.galleryImages]
//   );

//   useEffect(() => {
//     if (!isOpen) return;

//     const previousOverflow = document.body.style.overflow;
//     document.body.style.overflow = "hidden";
//     setProgress(0);
//     setLiked(Boolean(resource?.isLiked));
//     setSaved(Boolean(resource?.isSaved));
//     setCopied(false);

//     requestAnimationFrame(() => {
//       scrollRef.current?.scrollTo({ top: 0, behavior: "instant" });
//     });

//     const handleKeyDown = (event) => {
//       if (event.key === "Escape") onClose?.();
//     };

//     window.addEventListener("keydown", handleKeyDown);
//     return () => {
//       document.body.style.overflow = previousOverflow;
//       window.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [isOpen, resource, onClose]);

//   const handleScroll = (event) => {
//     const { scrollTop, scrollHeight, clientHeight } = event.currentTarget;
//     const scrollable = scrollHeight - clientHeight;
//     setProgress(scrollable > 0 ? Math.min(1, scrollTop / scrollable) : 0);
//   };

//   const handleShare = async () => {
//     const shareData = {
//       title: resource?.title || "Doxtell Deep Dive",
//       text: resource?.summary || "",
//       url: window.location.href,
//     };

//     try {
//       if (navigator.share) {
//         await navigator.share(shareData);
//       } else if (navigator.clipboard?.writeText) {
//         await navigator.clipboard.writeText(shareData.url);
//         setCopied(true);
//         window.setTimeout(() => setCopied(false), 1600);
//       }
//     } catch {
//       // Sharing was cancelled or unavailable.
//     }
//   };

//   if (!resource) return null;

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <motion.div
//           className="fixed inset-0 z-[100] flex items-center justify-center sm:p-5"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           transition={{ duration: 0.2 }}
//         >
//           <button
//             type="button"
//             aria-label="Close article"
//             onClick={onClose}
//             className="absolute inset-0 cursor-default bg-zinc-950/55 backdrop-blur-[3px]"
//           />

//           <motion.article
//             role="dialog"
//             aria-modal="true"
//             aria-label={resource.title || "Deep Dive"}
//             initial={{ opacity: 0, y: 18, scale: 0.99 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: 12, scale: 0.99 }}
//             transition={{ duration: 0.28, ease: EASE }}
//             className="relative flex h-full w-full max-w-4xl flex-col overflow-hidden bg-white/85 text-zinc-900 shadow-2xl shadow-black/20 backdrop-blur-2xl dark:bg-zinc-950/80 dark:text-zinc-100 sm:h-[min(900px,92vh)] sm:rounded-2xl sm:ring-1 sm:ring-white/50 dark:sm:ring-white/10"
//           >
//             {/* Reading progress */}
//             <div className="absolute inset-x-0 top-0 z-30 h-[2px] bg-zinc-200/70 dark:bg-zinc-800">
//               <div
//                 className="h-full origin-left bg-zinc-900 transition-transform duration-100 dark:bg-zinc-100"
//                 style={{ transform: `scaleX(${progress})` }}
//               />
//             </div>

//             {/* Top Header: Type & Close only */}
//             <header className="relative z-20 flex h-14 shrink-0 items-center justify-between border-b border-white/60 bg-white/55 px-4 shadow-sm shadow-black/[0.02] backdrop-blur-2xl dark:border-white/[0.08] dark:bg-zinc-950/45 sm:px-6">
//               <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
//                 <span>Doxtell</span>
//                 <span className="text-zinc-300 dark:text-zinc-700">/</span>
//                 <span className="text-zinc-800 dark:text-zinc-200">
//                   {resource.type || "Deep Dive"}
//                 </span>
//               </div>

//               <button
//                 type="button"
//                 onClick={onClose}
//                 aria-label="Close"
//                 className="grid h-9 w-9 place-items-center rounded-full text-zinc-500 transition hover:bg-white/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
//               >
//                 <X size={17} />
//               </button>
//             </header>

//             <div
//               ref={scrollRef}
//               onScroll={handleScroll}
//               className={`min-h-0 flex-1 overflow-y-auto overscroll-contain ${hideScrollbar}`}
//             >
//               <div className="mx-auto max-w-[680px] px-5 pb-12 pt-10 sm:px-12 sm:pt-14">
//                 <div className="mb-5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
//                   <span>{resource.type || "Research & Ideas"}</span>
//                   <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
//                   <span>Editor&apos;s reading</span>
//                 </div>

//                 <h1 className="font-serif text-[2.35rem] font-medium leading-[1.08] tracking-[-0.045em] text-zinc-950 dark:text-zinc-50 sm:text-[3.6rem]">
//                   {resource.title}
//                 </h1>

//                 {resource.summary && (
//                   <p className="mt-5 max-w-2xl text-[15px] leading-7 text-zinc-500 dark:text-zinc-400 sm:text-[17px] sm:leading-8">
//                     {resource.summary}
//                   </p>
//                 )}

//                 <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-zinc-200/80 py-4 text-xs dark:border-zinc-800">
//                   <span className="grid h-7 w-7 place-items-center rounded-full bg-zinc-900 text-[10px] font-semibold uppercase text-white dark:bg-zinc-100 dark:text-zinc-900">
//                     {String(authorName).charAt(0)}
//                   </span>
//                   <span className="font-medium text-zinc-800 dark:text-zinc-200">
//                     {authorName}
//                   </span>
//                   {resource.readTime && (
//                     <>
//                       <span className="text-zinc-300 dark:text-zinc-700">/</span>
//                       <span className="inline-flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
//                         <Clock3 size={13} />
//                         {resource.readTime}
//                       </span>
//                     </>
//                   )}
//                 </div>

//                 {cover && (
//                   <figure className="mt-8">
//                     <div className="aspect-[16/9] overflow-hidden rounded-xl bg-white/50 p-1 shadow-lg shadow-black/[0.04] ring-1 ring-white/70 backdrop-blur-xl dark:bg-white/[0.04] dark:ring-white/10">
//                       <img
//                         src={cover}
//                         alt={resource.title || "Article cover"}
//                         className="h-full w-full rounded-lg object-cover"
//                         onError={(event) => {
//                           event.currentTarget.style.display = "none";
//                         }}
//                       />
//                     </div>
//                   </figure>
//                 )}

//                 <div className="mt-9 whitespace-pre-wrap font-serif text-[17px] leading-[1.95] text-zinc-700 dark:text-zinc-300 sm:text-[18px] sm:leading-[2]">
//                   {resource.content || "No article content has been added yet."}
//                 </div>

//                 {resource.tags?.length > 0 && (
//                   <div className="mt-10 flex flex-wrap gap-2 border-t border-zinc-200 pt-6 dark:border-zinc-800">
//                     {resource.tags.map((tag) => (
//                       <span
//                         key={tag}
//                         className="rounded-full border border-white/70 bg-white/55 px-3 py-1.5 text-[11px] font-medium text-zinc-600 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-300"
//                       >
//                         {tag}
//                       </span>
//                     ))}
//                   </div>
//                 )}

//                 {gallery.length > 0 && (
//                   <section className="mt-12">
//                     <div className="mb-4 flex items-center justify-between">
//                       <h2 className="font-serif text-xl text-zinc-900 dark:text-zinc-100">
//                         Visual notes
//                       </h2>
//                       <span className="text-[10px] uppercase tracking-[0.16em] text-zinc-400">
//                         {gallery.length} images
//                       </span>
//                     </div>
//                     <div
//                       className={`-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:-mx-12 sm:px-12 ${hideScrollbar}`}
//                     >
//                       {gallery.map((src, index) => (
//                         <img
//                           key={`${src}-${index}`}
//                           src={src}
//                           alt={`${resource.title || "Article"} visual ${index + 1}`}
//                           loading="lazy"
//                           className="h-40 w-60 shrink-0 snap-start rounded-lg bg-zinc-100 object-cover dark:bg-zinc-900 sm:h-48 sm:w-72"
//                         />
//                       ))}
//                     </div>
//                   </section>
//                 )}

//                 <div className="mt-14 border-t border-zinc-200 pt-5 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400 dark:border-zinc-800">
//                   End of deep dive
//                 </div>
//               </div>
//             </div>

//             {/* Bottom Action Bar: Like, Save & Share */}
//             <footer className="flex shrink-0 items-center justify-between border-t border-white/60 bg-white/55 px-4 py-3 shadow-[0_-8px_30px_rgba(0,0,0,0.025)] backdrop-blur-2xl dark:border-white/[0.08] dark:bg-zinc-950/55 sm:px-6">
//               <span className="text-[11px] font-medium text-zinc-400">
//                 {Math.round(progress * 100)}% read
//               </span>

//               <div className="flex items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={() => setLiked((value) => !value)}
//                   aria-label={liked ? "Unlike article" : "Like article"}
//                   aria-pressed={liked}
//                   className={footerPillBtn}
//                 >
//                   <motion.span
//                     animate={liked ? { scale: [1, 1.3, 1] } : { scale: 1 }}
//                     transition={{ duration: 0.25 }}
//                     className="grid place-items-center"
//                   >
//                     <Heart
//                       size={14}
//                       className={
//                         liked ? "fill-rose-500 text-rose-500" : "text-current"
//                       }
//                     />
//                   </motion.span>
//                   <span>{liked ? "Liked" : "Like"}</span>
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => setSaved((value) => !value)}
//                   aria-label={saved ? "Remove bookmark" : "Bookmark"}
//                   aria-pressed={saved}
//                   className={`${footerPillBtn} ${
//                     saved ? "!text-zinc-950 dark:!text-white" : ""
//                   }`}
//                 >
//                   <Bookmark size={14} className={saved ? "fill-current" : ""} />
//                   <span>{saved ? "Saved" : "Save"}</span>
//                 </button>

//                 <button
//                   type="button"
//                   onClick={handleShare}
//                   aria-label="Share"
//                   className={footerPillBtn}
//                 >
//                   {copied ? (
//                     <>
//                       <Check size={14} className="text-emerald-600" />
//                       <span>Copied</span>
//                     </>
//                   ) : (
//                     <>
//                       <Share2 size={14} />
//                       <span>Share</span>
//                     </>
//                   )}
//                 </button>
//               </div>
//             </footer>
//           </motion.article>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// }




import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Clock3,
  Share2,
  Bookmark,
  Check,
  Heart,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  ZoomIn
} from "lucide-react";
import { getProfileInfo } from "../../../service/profile.service";

const EASE = [0.22, 1, 0.36, 1];
const hideScrollbar = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

const getImageUrl = (image) =>
  typeof image === "string" ? image : image?.url || "";

const footerPillBtn =
  "inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/60 px-3.5 py-1.5 text-xs font-medium text-zinc-600 shadow-xs backdrop-blur-xl transition hover:bg-white/85 hover:text-zinc-950 active:scale-95 dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-300 dark:hover:bg-white/[0.12] dark:hover:text-white";

export default function DeepDiveLightbox({ isOpen, onClose, resource }) {
  const [progress, setProgress] = useState(0);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [coverFailed, setCoverFailed] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(null);
  const scrollRef = useRef(null);
  const [user, setUser] = useState(null)

  const authorName =
    typeof resource?.author === "object"
      ? resource.author?.name || resource.author?.username || "Unknown author"
      : resource?.author || "Doxtell Editorial";

  const rawCover = getImageUrl(resource?.coverImage);
  const cover = rawCover && !coverFailed ? rawCover : "";

  const gallery = useMemo(
    () => (resource?.galleryImages || []).map(getImageUrl).filter(Boolean),
    [resource?.galleryImages]
  );

  const previewImages = useMemo(() => {
    const items = [];
    if (cover) {
      items.push({ src: cover, label: "Cover" });
    }
    gallery.forEach((src, index) => {
      items.push({ src, label: `Visual note ${index + 1}` });
    });
    return items;
  }, [cover, gallery]);


  useEffect (() => {
    const Profile = async () => {
      try {
        const data = await getProfileInfo()
        setUser(data?.user)
      } catch (error) {
        console.error("Failed to fetch profile info", error)
      }
    }
    Profile()
  }, [])

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setProgress(0);
    setLiked(Boolean(resource?.isLiked));
    setSaved(Boolean(resource?.isSaved));
    setCopied(false);
    setCoverFailed(false);
    setPreviewIndex(null);

    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ top: 0, behavior: "instant" });
    });

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, resource]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (previewIndex !== null) {
        if (event.key === "Escape") {
          event.stopPropagation();
          setPreviewIndex(null);
        } else if (event.key === "ArrowRight" && previewImages.length > 1) {
          setPreviewIndex((current) => (current + 1) % previewImages.length);
        } else if (event.key === "ArrowLeft" && previewImages.length > 1) {
          setPreviewIndex(
            (current) =>
              (current - 1 + previewImages.length) % previewImages.length
          );
        }
        return;
      }

      if (event.key === "Escape") onClose?.();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, previewIndex, previewImages.length]);

  const handleScroll = (event) => {
    const { scrollTop, scrollHeight, clientHeight } = event.currentTarget;
    const scrollable = scrollHeight - clientHeight;
    setProgress(scrollable > 0 ? Math.min(1, scrollTop / scrollable) : 0);
  };

  const handleShare = async () => {
    const shareData = {
      title: resource?.title || "Doxtell Deep Dive",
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

  const galleryOffset = cover ? 1 : 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center sm:p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            aria-label="Close article"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-zinc-950/55 backdrop-blur-[3px]"
          />

          <motion.article
            role="dialog"
            aria-modal="true"
            aria-label={resource.title || "Deep Dive"}
            initial={{ opacity: 0, y: 18, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="relative flex h-full w-full max-w-4xl flex-col overflow-hidden bg-white/85 text-zinc-900 shadow-2xl shadow-black/20 backdrop-blur-2xl dark:bg-zinc-950/80 dark:text-zinc-100 sm:h-[min(900px,92vh)] sm:rounded-2xl sm:ring-1 sm:ring-white/50 dark:sm:ring-white/10"
          >
            {/* Reading progress */}
            <div className="absolute inset-x-0 top-0 z-30 h-[2px] bg-zinc-200/70 dark:bg-zinc-800">
              <div
                className="h-full origin-left bg-zinc-900 transition-transform duration-100 dark:bg-zinc-100"
                style={{ transform: `scaleX(${progress})` }}
              />
            </div>

            {/* Top Header: Type & Close only */}
            <header className="relative z-20 flex h-14 shrink-0 items-center justify-between border-b border-white/60 bg-white/55 px-4 shadow-sm shadow-black/[0.02] backdrop-blur-2xl dark:border-white/[0.08] dark:bg-zinc-950/45 sm:px-6">
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                <span>Doxtell</span>
                <span className="text-zinc-300 dark:text-zinc-700">/</span>
                <span className="text-zinc-800 dark:text-zinc-200">
                  {resource.type || "Deep Dive"}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="grid h-9 w-9 place-items-center rounded-full text-zinc-500 transition hover:bg-white/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X size={17} />
              </button>
            </header>

            <div
              ref={scrollRef}
              onScroll={handleScroll}
              className={`min-h-0 flex-1 overflow-y-auto overscroll-contain ${hideScrollbar}`}
            >
              <div className="mx-auto max-w-[680px] px-5 pb-12 pt-10 sm:px-12 sm:pt-14">
                <div className="mb-5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                  <span>{resource.type || "Research & Ideas"}</span>
                  <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span>Editor&apos;s reading</span>
                </div>

                <h1 className="font-serif text-[2.35rem] font-medium leading-[1.08] tracking-[-0.045em] text-zinc-950 dark:text-zinc-50 sm:text-[3.6rem]">
                  {resource.title}
                </h1>

                {resource.summary && (
                  <p className="mt-5 max-w-2xl text-[15px] leading-7 text-zinc-500 dark:text-zinc-400 sm:text-[17px] sm:leading-8">
                    {resource.summary}
                  </p>
                )}

                <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-zinc-200/80 py-4 text-xs dark:border-zinc-800">
                  <div className="  flex items-center justify-center rounded-full ">
                    <img className="h-8 w-8 rounded-full overflow-hidden object-cover" src={user.avatar || user.profileImage} alt={authorName} />
                  </div>
                  <span className="font-medium text-zinc-800 dark:text-zinc-200">
                    {authorName}
                  </span>
                  {resource.readTime && (
                    <>
                      <span className="text-zinc-300 dark:text-zinc-700">/</span>
                      <div className="inline-flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
                        <Clock3 size={13} />
                        {resource.readTime}
                      </div>
                    </>
                  )}
                </div>

                {cover && (
                  <figure className="mt-8">
                    <button
                      type="button"
                      onClick={() => setPreviewIndex(0)}
                      aria-label={`Expand ${resource.title || "Article"} cover image`}
                      className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-white/70 bg-white/50 p-1 text-left shadow-lg shadow-black/[0.04] ring-1 ring-white/70 backdrop-blur-xl transition hover:ring-white dark:border-white/10 dark:bg-white/[0.04] dark:ring-white/10 dark:hover:ring-white/25"
                    >
                      <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-900">
                        <img
                          src={cover}
                          alt={resource.title || "Article cover"}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                          onError={() => setCoverFailed(true)}
                        />
                        <div className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-zinc-950/45 px-2.5 py-1 text-[10px] font-medium text-white opacity-0 backdrop-blur-md transition duration-200 group-hover:opacity-100">
                          <Maximize2 size={11} />
                          Preview
                        </div>
                      </div>
                    </button>
                  </figure>
                )}

                <div className="mt-9 whitespace-pre-wrap font-serif text-[17px] leading-[1.95] text-zinc-700 dark:text-zinc-300 sm:text-[18px] sm:leading-[2]">
                  {resource.content || "No article content has been added yet."}
                </div>

                {resource.tags?.length > 0 && (
                  <div className="mt-10 flex flex-wrap gap-2 border-t border-zinc-200 pt-6 dark:border-zinc-800">
                    {resource.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/70 bg-white/55 px-3 py-1.5 text-[11px] font-medium text-zinc-600 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {gallery.length > 0 && (
                  <section className="mt-12">
                    <div className="mb-4 flex items-center justify-between">
                      <h2 className="font-serif text-xl text-zinc-900 dark:text-zinc-100">
                        Visual notes
                      </h2>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                        {gallery.length} images
                      </span>
                    </div>
                    <div
                      className={`-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:-mx-12 sm:px-12 ${hideScrollbar}`}
                    >
                      {gallery.map((src, index) => (
                        <button
                          type="button"
                          key={`${src}-${index}`}
                          onClick={() => setPreviewIndex(galleryOffset + index)}
                          aria-label={`Expand visual note ${index + 1}`}
                          className="group relative h-40 w-60 shrink-0 snap-start cursor-zoom-in overflow-hidden rounded-xl border border-white/60 bg-white/45 p-1 shadow-sm backdrop-blur-xl transition hover:border-white/90 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-white/25 sm:h-48 sm:w-72"
                        >
                          <img
                            src={src}
                            alt={`${resource.title || "Article"} visual ${index + 1}`}
                            loading="lazy"
                            className="h-full w-full rounded-lg object-cover transition duration-500 group-hover:scale-[1.03]"
                          />
                          <div className="pointer-events-none absolute bottom-2 right-2 grid place-items-center rounded-full transition duration-200 group-hover:opacity-100">
                            <ZoomIn size={11} />
                          </div>
                        </button>
                      ))}
                    </div>
                  </section>
                )}

                <div className="mt-14 border-t border-zinc-200 pt-5 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400 dark:border-zinc-800">
                  End of deep dive
                </div>
              </div>
            </div>

            {/* Bottom Action Bar: Like, Save & Share */}
            <footer className="flex shrink-0 items-center justify-between border-t border-white/60 bg-white/55 px-4 py-3 shadow-[0_-8px_30px_rgba(0,0,0,0.025)] backdrop-blur-2xl dark:border-white/[0.08] dark:bg-zinc-950/55 sm:px-6">
              <span className="text-[11px] font-medium text-zinc-400">
                {Math.round(progress * 100)}% read
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLiked((value) => !value)}
                  aria-label={liked ? "Unlike article" : "Like article"}
                  aria-pressed={liked}
                  className={footerPillBtn}
                >
                  <motion.span
                    animate={liked ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="grid place-items-center"
                  >
                    <Heart
                      size={14}
                      className={
                        liked ? "fill-rose-500 text-rose-500" : "text-current"
                      }
                    />
                  </motion.span>
                  <span>{liked ? "Liked" : "Like"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSaved((value) => !value)}
                  aria-label={saved ? "Remove bookmark" : "Bookmark"}
                  aria-pressed={saved}
                  className={`${footerPillBtn} ${
                    saved ? "!text-zinc-950 dark:!text-white" : ""
                  }`}
                >
                  <Bookmark size={14} className={saved ? "fill-current" : ""} />
                  <span>{saved ? "Saved" : "Save"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share"
                  className={footerPillBtn}
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-emerald-600" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 size={14} />
                      <span>Share</span>
                    </>
                  )}
                </button>
              </div>
            </footer>
          </motion.article>

          {/* Frosty Glass Full-Screen Image Preview */}
          <AnimatePresence>
            {previewIndex !== null && previewImages[previewIndex] && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Image preview"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={() => setPreviewIndex(null)}
                className="fixed inset-0 z-[110] flex flex-col items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-2xl sm:p-8"
              >
                {/* Top Glass Bar */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute inset-x-0 top-0 z-20 flex h-16 items-center justify-between px-4 sm:px-8"
                >
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white/90 shadow-lg backdrop-blur-xl">
                    <span>{previewImages[previewIndex].label}</span>
                    <span className="h-1 w-1 rounded-full bg-white/30" />
                    <span className="text-white/60">
                      {previewIndex + 1} / {previewImages.length}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPreviewIndex(null)}
                    aria-label="Close image preview"
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/10 text-white/85 shadow-lg backdrop-blur-xl transition hover:bg-white/20 hover:text-white active:scale-95"
                  >
                    <X size={17} />
                  </button>
                </div>

                {/* Prev / Next Floating Glass Buttons */}
                {previewImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPreviewIndex(
                          (current) =>
                            (current - 1 + previewImages.length) %
                            previewImages.length
                        );
                      }}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-white/10 text-white/85 shadow-lg backdrop-blur-xl transition hover:bg-white/20 hover:text-white active:scale-95 sm:left-6"
                    >
                      <ChevronLeft size={19} />
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPreviewIndex(
                          (current) => (current + 1) % previewImages.length
                        );
                      }}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-white/10 text-white/85 shadow-lg backdrop-blur-xl transition hover:bg-white/20 hover:text-white active:scale-95 sm:right-6"
                    >
                      <ChevronRight size={19} />
                    </button>
                  </>
                )}

                {/* Zoomed Image Frame */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={previewIndex}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.22, ease: EASE }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative max-h-[78vh] max-w-[90vw] overflow-hidden rounded-2xl border border-white/20 bg-white/[0.07] p-1.5 shadow-[0_32px_80px_rgba(0,0,0,0.55)] backdrop-blur-2xl"
                  >
                    <img
                      src={previewImages[previewIndex].src}
                      alt={`${resource.title || "Deep Dive"} ${previewImages[previewIndex].label}`}
                      className="max-h-[calc(78vh-0.75rem)] max-w-[calc(90vw-0.75rem)] rounded-xl object-contain"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Glass Thumbnail Strip */}
                {previewImages.length > 1 && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className={`absolute bottom-5 left-1/2 z-20 flex max-w-[90vw] -translate-x-1/2 gap-2 overflow-x-auto rounded-2xl border border-white/15 bg-white/10 p-1.5 shadow-xl backdrop-blur-2xl ${hideScrollbar}`}
                  >
                    {previewImages.map((item, idx) => (
                      <button
                        type="button"
                        key={`${item.src}-thumb-${idx}`}
                        onClick={() => setPreviewIndex(idx)}
                        aria-label={`View ${item.label}`}
                        className={`h-11 w-16 shrink-0 overflow-hidden rounded-lg transition ${
                          idx === previewIndex
                            ? "scale-[1.03] opacity-100 ring-2 ring-white"
                            : "opacity-50 hover:opacity-85"
                        }`}
                      >
                        <img
                          src={item.src}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}