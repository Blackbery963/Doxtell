// import { useEffect, useRef, useState } from "react";
// import { createPortal } from "react-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   X,
//   Copy,
//   Mail,
//   Check,
//   Share,
//   Image as ImageIcon,
//   MessageCircle,
//   Send,
// } from "lucide-react";
// import { toast } from "sonner";
// import { FiTwitter, FiInstagram, FiFacebook, FiLinkedin } from "react-icons/fi";


// export default function ShareModal({
//   isOpen,
//   onClose,
//   title,
//   text,
//   url = typeof window !== "undefined" ? window.location.href : "",
//   previewImage = null,
// }) {
//   const [copied, setCopied] = useState(false);
//   const closeBtnRef = useRef(null);

//   useEffect(() => {
//     if (!isOpen) return;
//     closeBtnRef.current?.focus();
//     const onKey = (e) => e.key === "Escape" && onClose();
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [isOpen, onClose]);

//   if (!isOpen) return null;

//   const encodedUrl = encodeURIComponent(url);
//   const encodedTitle = encodeURIComponent(title);
//   const encodedText = encodeURIComponent(text || title);

//   // Extract domain for a cleaner display
//   const domain = typeof window !== "undefined" ? new URL(url).hostname : "link";

//   const copyLink = async () => {
//     try {
//       await navigator.clipboard.writeText(url);
//       setCopied(true);
//       toast.success("Link copied to clipboard");
//       setTimeout(() => setCopied(false), 2000);
//     } catch {
//       toast.error("Couldn't copy the link");
//     }
//   };

//   const nativeShare = async () => {
//     if (!navigator.share) {
//       toast.error("Sharing isn't supported on this device");
//       return;
//     }
//     try {
//       await navigator.share({ title, text, url });
//     } catch (error) {
//       if (error.name !== "AbortError") toast.error("Something went wrong");
//     }
//   };

//   // All icons now come from lucide-react only (previously WhatsApp/Telegram
//   // pulled from a separate react-icons package — one less dependency that
//   // can be missing or mismatched). All colors are standard Tailwind
//   // utilities instead of bg-[#hex] arbitrary values, so they're guaranteed
//   // to be in your compiled CSS regardless of where this file lives relative
//   // to your tailwind content glob.
  
//   const channels = [
//     { name: "Twitter", icon: FiTwitter, color: "bg-zinc-900 dark:bg-zinc-800 text-white", link: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}` },
//     { name: "WhatsApp", icon: MessageCircle, color: "bg-green-500 text-white", link: `https://wa.me/?text=${encodedUrl}` },
//     { name: "LinkedIn", icon: FiLinkedin, color: "bg-sky-700 text-white", link: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
//     { name: "Facebook", icon: FiFacebook, color: "bg-blue-600 text-white", link: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
//     { name: "Telegram", icon: Send, color: "bg-sky-500 text-white", link: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}` },
//     { name: "Email", icon: Mail, color: "bg-zinc-700 text-white", link: `mailto:?subject=${encodedTitle}&body=${encodedText}%0A%0A${encodedUrl}` },
//   ];

//   const modalVariants = {
//     hidden: { opacity: 0, y: 40, scale: 0.95 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       scale: 1,
//       transition: { type: "spring", bounce: 0.15, duration: 0.5 }
//     },
//     exit: { opacity: 0, y: 20, scale: 0.95, transition: { duration: 0.2 } }
//   };

//   return createPortal(
//     <AnimatePresence>
//       <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-0">

//         {/* Backdrop */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           onClick={onClose}
//           className="absolute inset-0 bg-zinc-950/40 backdrop-blur-sm"
//         />

//         {/* Modal Container */}
//         <motion.div
//           variants={modalVariants}
//           initial="hidden"
//           animate="visible"
//           exit="exit"
//           onClick={(e) => e.stopPropagation()}
//           className="relative w-full max-w-[480px] overflow-hidden rounded-[24px] bg-white shadow-2xl dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-800/50"
//         >
//           {/* Close Button */}
//           <button
//             ref={closeBtnRef}
//             onClick={onClose}
//             className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 transition-colors hover:bg-zinc-200 hover:text-zinc-900 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700 dark:hover:text-zinc-100"
//           >
//             <X size={16} strokeWidth={2} />
//           </button>

//           {/* Header Area */}
//           <div className="flex items-center gap-4 p-6 pb-4">
//             <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 shadow-sm">
//               {previewImage ? (
//                 <img src={previewImage} alt="Preview" className="h-full w-full object-cover" />
//               ) : (
//                 <div className="flex h-full w-full items-center justify-center text-zinc-400">
//                   <ImageIcon size={24} strokeWidth={1.5} />
//                 </div>
//               )}
//             </div>
//             <div className="flex flex-col justify-center overflow-hidden pr-6">
//               <h2 className="truncate text-[17px] font-bold text-zinc-900 dark:text-zinc-100" style={{ fontFamily: "'Quicksand', sans-serif" }}>
//                 {title}
//               </h2>
//               <p className="truncate text-[13px] text-zinc-500 dark:text-zinc-400 mt-0.5">
//                 {domain}
//               </p>
//             </div>
//           </div>

//           <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-200 dark:via-zinc-800 to-transparent opacity-50" />

//           {/* Social Icons Grid */}
//           <div className="grid grid-cols-4 gap-y-6 px-6 py-6">
//             {channels.map((item) => {
//               const Icon = item.icon;
//               return (
//                 <a
//                   key={item.name}
//                   href={item.link}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="group flex flex-col items-center gap-2"
//                 >
//                   <div className={`flex h-12 w-12 items-center justify-center rounded-full shadow-sm transition-transform active:scale-95 group-hover:-translate-y-1 group-hover:shadow-md ${item.color}`}>
//                     <Icon size={20} strokeWidth={1.5} />
//                   </div>
//                   <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 transition-colors group-hover:text-zinc-900 dark:group-hover:text-zinc-200">
//                     {item.name}
//                   </span>
//                 </a>
//               );
//             })}
//           </div>

//           {/* Bottom Actions Area */}
//           <div className="bg-zinc-50/80 dark:bg-zinc-900/40 p-6 pt-5 border-t border-zinc-100 dark:border-zinc-800/50">

//             {/* Copy Link Input Style */}
//             <div className="flex items-center justify-between rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-1.5 shadow-sm mb-3">
//               <div className="flex-1 overflow-hidden px-3">
//                 <p className="truncate text-[13px] text-zinc-500 dark:text-zinc-400 select-all">
//                   {url}
//                 </p>
//               </div>
//               <button
//                 onClick={copyLink}
//                 className={`flex shrink-0 items-center gap-1.5 rounded-lg px-4 py-2 text-[13px] font-semibold transition-all active:scale-95 ${
//                   copied
//                     ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
//                     : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
//                 }`}
//                 style={{ fontFamily: "'Quicksand', sans-serif" }}
//               >
//                 {copied ? <Check size={14} strokeWidth={2.5} /> : <Copy size={14} strokeWidth={2} />}
//                 {copied ? "Copied" : "Copy"}
//               </button>
//             </div>

//             {/* Native Share Button (If Supported) */}
//             {typeof navigator !== "undefined" && navigator.share && (
//               <button
//                 onClick={nativeShare}
//                 className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#5C1A24] text-white py-3 text-[14px] font-semibold transition-all hover:bg-[#b06060] active:scale-[0.98] shadow-sm"
//                 style={{ fontFamily: "'Quicksand', sans-serif" }}
//               >
//                 <Share size={16} strokeWidth={2} />
//                 Share via device...
//               </button>
//             )}
//           </div>

//         </motion.div>
//       </div>
//     </AnimatePresence>,
//     document.body
//   );
// }


import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Copy,
  Mail,
  Check,
  Share,
  Image as ImageIcon,
} from "lucide-react";
import { 
  FaTwitter, 
  FaInstagram, 
  FaWhatsapp, 
  FaLinkedinIn, 
  FaFacebookF, 
  FaTelegramPlane,
  FaRedditAlien 
} from "react-icons/fa";
import { toast } from "sonner";

export default function ShareModal({
  isOpen,
  onClose,
  title,
  text,
  url = typeof window !== "undefined" ? window.location.href : "",
  previewImage = null,
}) {
  const [copied, setCopied] = useState(false);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const encodedText = encodeURIComponent(text || title);

  const domain = typeof window !== "undefined" ? new URL(url).hostname : "link";

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Link copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy the link");
    }
  };

  const nativeShare = async () => {
    if (!navigator.share) {
      toast.error("Sharing isn't supported on this device");
      return;
    }
    try {
      await navigator.share({ title, text, url });
    } catch (error) {
      if (error.name !== "AbortError") toast.error("Something went wrong");
    }
  };

  // ✅ Switched exclusively to FontAwesome for brands so they never fail to render
const channels = [
    { name: "Twitter", icon: FaTwitter, isBrand: true, color: "bg-zinc-900 dark:bg-zinc-800 text-white", link: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}` },
    { name: "Instagram", icon: FaInstagram, isBrand: true, color: "bg-zinc-900 dark:bg-zinc-800 text-white", link: `https://www.instagram.com/` },
    { name: "WhatsApp", icon: FaWhatsapp, isBrand: true, color: "bg-zinc-900 dark:bg-zinc-800 text-white", link: `https://wa.me/?text=${encodedUrl}` },
    { name: "LinkedIn", icon: FaLinkedinIn, isBrand: true, color: "bg-zinc-900 dark:bg-zinc-800 text-white", link: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
    { name: "Facebook", icon: FaFacebookF, isBrand: true, color: "bg-zinc-900 dark:bg-zinc-800 text-white", link: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
    { name: "Telegram", icon: FaTelegramPlane, isBrand: true, color: "bg-zinc-900 dark:bg-zinc-800 text-white", link: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}` },
    { name: "Reddit", icon: FaRedditAlien, isBrand: true, color: "bg-zinc-900 dark:bg-zinc-800 text-white", link: `https://reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}` },
    { name: "Email", icon: Mail, isBrand: false, color: "bg-zinc-900 dark:bg-zinc-800 text-white", link: `mailto:?subject=${encodedTitle}&body=${encodedText}%0A%0A${encodedUrl}` },
  ];

  const modalVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", bounce: 0.15, duration: 0.5 }
    },
    exit: { opacity: 0, y: 20, scale: 0.95, transition: { duration: 0.2 } }
  };

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-0">

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-zinc-950/40 backdrop-blur-sm"
        />

        <motion.div
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-[480px] overflow-hidden rounded-[24px] bg-white shadow-2xl dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-800/50"
        >
          <button
            ref={closeBtnRef}
            onClick={onClose}
            className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 transition-colors hover:bg-zinc-200 hover:text-zinc-900 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700 dark:hover:text-zinc-100"
          >
            <X size={16} strokeWidth={2} />
          </button>

          <div className="flex items-center gap-4 p-6 pb-4">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 shadow-sm">
              {previewImage ? (
                <img src={previewImage} alt="Preview" className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-zinc-400">
                  <ImageIcon size={24} strokeWidth={1.5} />
                </div>
              )}
            </div>
            <div className="flex flex-col justify-center overflow-hidden pr-6">
              <h2 className="truncate text-[17px] font-bold text-zinc-900 dark:text-zinc-100" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {title}
              </h2>
              <p className="truncate text-[13px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                {domain}
              </p>
            </div>
          </div>

          <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-200 dark:via-zinc-800 to-transparent opacity-50" />

          {/* Social Icons Grid */}
          <div className="grid grid-cols-4 gap-y-6 px-6 py-6">
            {channels.map((item) => {
              const Icon = item.icon;
              if (!Icon) return null; // Safety fallback
              
              return (
                <button
                key={item.name}
                type="button"
                onClick={() => window.open(item.link, '_blank', 'noopener,noreferrer')}
                className="group flex flex-col items-center gap-2 appearance-none bg-transparent border-none cursor-pointer"
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-full shadow-sm transition-transform active:scale-95 group-hover:-translate-y-1 group-hover:shadow-md ${item.color}`}>
                    {/* ✅ Correctly isolated Lucide strokeWidth logic from FontAwesome */}
                    {item.isBrand ? (
                      <Icon size={20} />
                    ) : (
                      <Icon size={20} strokeWidth={1.5} />
                    )}
                  </div>
                  <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 transition-colors group-hover:text-zinc-900 dark:group-hover:text-zinc-200">
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="bg-zinc-50/80 dark:bg-zinc-900/40 p-6 pt-5 border-t border-zinc-100 dark:border-zinc-800/50">
            <div className="flex items-center justify-between rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-1.5 shadow-sm mb-3">
              <div className="flex-1 overflow-hidden px-3">
                <p className="truncate text-[13px] text-zinc-500 dark:text-zinc-400 select-all">
                  {url}
                </p>
              </div>
              <button
                onClick={copyLink}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg px-4 py-2 text-[13px] font-semibold transition-all active:scale-95 ${
                  copied
                    ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                }`}
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {copied ? <Check size={14} strokeWidth={2.5} /> : <Copy size={14} strokeWidth={2} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            {typeof navigator !== "undefined" && navigator.share && (
              <button
                onClick={nativeShare}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#5C1A24] text-white py-3 text-[14px] font-semibold transition-all hover:bg-[#b06060] active:scale-[0.98] shadow-sm"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                <Share size={16} strokeWidth={2} />
                Share via device...
              </button>
            )}
          </div>

        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
}