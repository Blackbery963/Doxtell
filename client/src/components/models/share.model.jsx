import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Facebook,
  Linkedin,
  MessageCircle,
  Send,
  Copy,
  Share2,
  Twitter,
  Mail,
  Check,
  Pin,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import {LiaTelegram} from "react-icons/lia"
import { toast } from "sonner";

export default function ShareModal({
  isOpen,
  onClose,
  title,
  text,
  url = typeof window !== "undefined" ? window.location.href : "",
  previewImage = null, // optional: pass post?.images?.[0]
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

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Link copied");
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

  const channels = [
    { name: "X", icon: Twitter, link: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}` },
    { name: "LinkedIn", icon: Linkedin, link: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
    { name: "WhatsApp", icon: FaWhatsapp, link: `https://wa.me/?text=${encodedUrl}` },
    { name: "Facebook", icon: Facebook, link: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
    { name: "Telegram", icon: LiaTelegram, link: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}` },
    { name: "Email", icon: Mail, link: `mailto:?subject=${encodedTitle}&body=${encodedText}%0A%0A${encodedUrl}` },
  ];

  const listVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.045, delayChildren: 0.1 } },
  };
  const rowVariants = {
    hidden: { opacity: 0, x: -6 },
    show: { opacity: 1, x: 0 },
  };

  return createPortal(
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-100 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-sm"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, y: 10, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6, scale: 0.98 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-lg overflow-hidden rounded-[20px] border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        >
          {/* close */}
          <button
            ref={closeBtnRef}
            onClick={onClose}
            className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-zinc-500 backdrop-blur transition-colors hover:text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b06060] dark:bg-zinc-900/80 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>

          {/* ── the "corkboard" preview ───────────────────────────── */}
          <div className="relative flex items-center justify-center bg-zinc-100/80 px-6 pb-8 pt-9 dark:bg-zinc-900/60">
            <div
              className="relative w-[132px] rotate-[-3deg] rounded-[2px] bg-white p-1.5 shadow-[0_10px_20px_-6px_rgba(0,0,0,0.25)] dark:bg-zinc-800"
              style={{ aspectRatio: "4/5" }}
            >
              {previewImage ? (
                <img
                  src={previewImage}
                  alt={title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-zinc-50 dark:bg-zinc-900">
                  <Share2 size={18} strokeWidth={1.3} className="text-zinc-300 dark:text-zinc-700" />
                </div>
              )}
              <Pin
                size={16}
                strokeWidth={1.5}
                className="absolute -top-2 left-1/2 -translate-x-1/2 rotate-[18deg] text-[#5C1A24] drop-shadow-sm"
                style={{ fill: "#5C1A24", fillOpacity: 0.12 }}
              />
            </div>
          </div>

          {/* ── label ─────────────────────────────────────────────── */}
          <div className="px-6 pt-4 text-center">
            <span
              className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#b06060]"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Sharing
            </span>
            <h2
              className="mt-1 truncate text-[17px] italic text-zinc-900 dark:text-zinc-100"
              style={{ fontFamily: "'Playfair Display', serif" }}
              title={title}
            >
              {title}
            </h2>
          </div>

          {/* perforated divider */}
          <div className="mx-6 mt-4 border-t border-dashed border-zinc-200 dark:border-zinc-800" />

          {/* ── channel list, address-book style ─────────────────── */}
          <motion.div
            variants={listVariants}
            initial="hidden"
            animate="show"
            className="px-3 py-2"
          >
            {channels.map((item) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.name}
                  variants={rowVariants}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900/70"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-colors group-hover:border-[#b06060]/50 group-hover:text-[#5C1A24] dark:border-zinc-700 dark:text-zinc-400 dark:group-hover:border-[#b06060]/60 dark:group-hover:text-[#b06060]">
                    <Icon size={14} />
                  </div>
                  <span
                    className="text-[13px] text-zinc-600 group-hover:text-zinc-900 dark:text-zinc-400 dark:group-hover:text-zinc-100"
                  >
                    {item.name}
                  </span>
                </motion.a>
              );
            })}
          </motion.div>

          {/* ── copy link, postal-strip style ─────────────────────── */}
          <div className="mx-6 mb-5 mt-1 flex items-center gap-2 border-b border-zinc-200 pb-2 dark:border-zinc-800">
            <p className="flex-1 truncate text-[12px] text-zinc-400 dark:text-zinc-500" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              {url}
            </p>
            <button
              onClick={copyLink}
              className="flex shrink-0 items-center gap-1.5 text-[12px] font-semibold text-[#5C1A24] transition-opacity hover:opacity-70 dark:text-[#b06060]"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          {/* ── wax-seal send button, the one bold gesture ────────── */}
          {typeof navigator !== "undefined" && navigator.share && (
            <button
              onClick={nativeShare}
              aria-label="More sharing options"
              className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#5C1A24] text-white shadow-[0_6px_16px_-4px_rgba(92,26,36,0.55)] transition-transform hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b06060]"
            >
              <Send size={16} strokeWidth={1.8} />
            </button>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}