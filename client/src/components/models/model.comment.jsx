// import { useEffect, useRef, useState } from "react";
// import { createPortal } from "react-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import { X, MessageCircle, Send, Heart } from "lucide-react";

// // Tiny relative-time helper
// function timeAgo(dateInput) {
//   if (!dateInput) return "";
//   const diff = Date.now() - new Date(dateInput).getTime();
//   const mins = Math.floor(diff / 60000);
//   if (mins < 1) return "just now";
//   if (mins < 60) return `${mins}m`;
//   const hrs = Math.floor(mins / 60);
//   if (hrs < 24) return `${hrs}h`;
//   const days = Math.floor(hrs / 24);
//   if (days < 7) return `${days}d`;
//   return new Date(dateInput).toLocaleDateString(undefined, { month: "short", day: "numeric" });
// }

// export default function CommentsModal({
//   isOpen,
//   onClose,
//   title,
//   comments = [],
//   isLoading = false,
//   currentUser = null, // e.g., { id: 1, name: "Me", avatar: "..." }
//   onSubmitComment,
//   onToggleCommentLike,
// }) {
//   const [newComment, setNewComment] = useState("");
//   const closeBtnRef = useRef(null);
//   const inputRef = useRef(null);

//   useEffect(() => {
//     if (!isOpen) return;
//     closeBtnRef.current?.focus();
//     const onKey = (e) => e.key === "Escape" && onClose();
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [isOpen, onClose]);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!newComment.trim()) return;
//     if (onSubmitComment) {
//       onSubmitComment(newComment.trim());
//     }
//     setNewComment("");
//   };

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

//   const listVariants = {
//     hidden: {},
//     show: { transition: { staggerChildren: comments.length <= 15 ? 0.035 : 0, delayChildren: 0.05 } },
//   };
  
//   const rowVariants = { 
//     hidden: { opacity: 0, y: 10, scale: 0.98 }, 
//     show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", bounce: 0.3 } } 
//   };

//   return createPortal(
//     <AnimatePresence>
//       {isOpen && (
//         <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-0">
          
//           {/* Backdrop */}
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={onClose}
//             className="absolute inset-0 bg-zinc-950/40 backdrop-blur-sm"
//           />

//           {/* Modal Container */}
//           <motion.div
//             variants={modalVariants}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             onClick={(e) => e.stopPropagation()}
//             className="relative flex max-h-auto w-full max-w-130 flex-col overflow-hidden rounded-[24px] bg-white shadow-2xl dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-800/50"
//           >
//             {/* Close Button */}
//             <button
//               ref={closeBtnRef}
//               onClick={onClose}
//               className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 transition-colors hover:bg-zinc-200 hover:text-zinc-900 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700 dark:hover:text-zinc-100"
//             >
//               <X size={16} strokeWidth={2} />
//             </button>

//             {/* Header */}
//             <div className="flex flex-col items-center pt-8 pb-5 px-6 shrink-0">
//               <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 mb-3 shadow-sm border border-zinc-200/50 dark:border-zinc-800/50">
//                 <MessageCircle size={20} strokeWidth={1.8} />
//               </div>
//               <h2 className="text-[18px] font-bold text-zinc-900 dark:text-zinc-100" style={{ fontFamily: "'Quicksand', sans-serif" }}>
//                 Comments
//               </h2>
//               <p className="mt-0.5 max-w-[85%] truncate text-center text-[13px] text-zinc-500 dark:text-zinc-400">
//                 {isLoading ? "Loading..." : `${comments.length.toLocaleString()} ${comments.length === 1 ? "comment" : "comments"} on "${title}"`}
//               </p>
//             </div>

//             {/* Gradient Divider */}
//             <div className="h-px w-full shrink-0 bg-gradient-to-r from-transparent via-zinc-200 dark:via-zinc-800 to-transparent opacity-50" />

//             {/* Comments List Area */}
//             <div className="flex-1 overflow-y-auto px-3 py-4 scrollbar-thin scrollbar-thumb-zinc-200 dark:scrollbar-thumb-zinc-800">
//               {isLoading ? (
//                 Array(4).fill(0).map((_, i) => (
//                   <div key={i} className="flex gap-3 px-3 py-3">
//                     <div className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800" />
//                     <div className="flex-1 space-y-2 pt-1">
//                       <div className="flex items-center gap-2">
//                         <div className="h-3.5 w-24 animate-pulse rounded-md bg-zinc-200 dark:bg-zinc-800" />
//                         <div className="h-2.5 w-12 animate-pulse rounded-md bg-zinc-200 dark:bg-zinc-800" />
//                       </div>
//                       <div className="h-3 w-full animate-pulse rounded-md bg-zinc-200 dark:bg-zinc-800" />
//                       <div className="h-3 w-2/3 animate-pulse rounded-md bg-zinc-200 dark:bg-zinc-800" />
//                     </div>
//                   </div>
//                 ))
//               ) : comments.length === 0 ? (
//                 <div className="flex h-full flex-col items-center justify-center gap-3 px-6 py-12 text-center">
//                   <MessageCircle size={28} strokeWidth={1.5} className="text-zinc-300 dark:text-zinc-700" />
//                   <p className="text-[14px] text-zinc-500 dark:text-zinc-400" style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 500 }}>
//                     No comments yet. Be the first to share your thoughts!
//                   </p>
//                 </div>
//               ) : (
//                 <motion.div variants={listVariants} initial="hidden" animate="show" className="flex flex-col gap-1 pb-2">
//                   {comments.map((comment) => {
//                     const isSelf = currentUser && comment.user.id === currentUser.id;
//                     return (
//                       <motion.div
//                         key={comment.id}
//                         variants={rowVariants}
//                         className="group flex gap-3.5 rounded-2xl px-3 py-2.5 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900/60"
//                       >
//                         <img
//                           src={comment.user.avatar}
//                           alt={comment.user.name}
//                           className="h-9 w-9 shrink-0 rounded-full border border-zinc-100 object-cover dark:border-zinc-800 shadow-sm mt-0.5"
//                         />
                        
//                         <div className="flex-1 flex flex-col overflow-hidden">
//                           <div className="flex items-center gap-2 mb-0.5">
//                             <span className="truncate text-[14px] font-bold text-zinc-900 dark:text-zinc-100 tracking-tight" style={{ fontFamily: "'Quicksand', sans-serif" }}>
//                               {comment.user.name}
//                             </span>
//                             {isSelf && (
//                               <span className="shrink-0 text-[10px] font-medium text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded-md">
//                                 You
//                               </span>
//                             )}
//                             <span className="shrink-0 text-[11px] text-zinc-400 dark:text-zinc-500" style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 500 }}>
//                               {timeAgo(comment.createdAt)}
//                             </span>
//                           </div>
                          
//                           <p className="text-[13.5px] leading-relaxed text-zinc-700 dark:text-zinc-300" style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 500 }}>
//                             {comment.text}
//                           </p>
                          
//                           <div className="flex items-center gap-4 mt-2">
//                             <button className="text-[11px] font-bold text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors">
//                               Reply
//                             </button>
//                           </div>
//                         </div>

//                         {onToggleCommentLike && (
//                           <button
//                             onClick={() => onToggleCommentLike(comment.id)}
//                             className="flex flex-col items-center gap-1 pt-1 shrink-0 group/like"
//                           >
//                             <Heart 
//                               size={14} 
//                               strokeWidth={2} 
//                               className={`transition-colors ${comment.isLiked ? 'text-red-500 fill-red-500' : 'text-zinc-400 group-hover/like:text-red-400 dark:text-zinc-500'}`} 
//                             />
//                             {comment.likesCount > 0 && (
//                               <span className="text-[10px] font-medium text-zinc-500">
//                                 {comment.likesCount}
//                               </span>
//                             )}
//                           </button>
//                         )}
//                       </motion.div>
//                     );
//                   })}
//                 </motion.div>
//               )}
//             </div>

//             {/* Pinned Input Footer */}
//             <div className="shrink-0 border-t border-zinc-100 dark:border-zinc-800/60 bg-zinc-50/80 dark:bg-zinc-900/50 p-4 backdrop-blur-md">
//               <form onSubmit={handleSubmit} className="flex items-end gap-3">
//                 {currentUser && (
//                   <img
//                     src={currentUser.avatar}
//                     alt="You"
//                     className="h-9 w-9 shrink-0 rounded-full border border-zinc-200 object-cover dark:border-zinc-700 shadow-sm"
//                   />
//                 )}
//                 <div className="flex-1 relative">
//                   <input
//                     ref={inputRef}
//                     value={newComment}
//                     onChange={(e) => setNewComment(e.target.value)}
//                     placeholder="Add a comment..."
//                     className="w-full rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-4 py-2.5 pr-10 text-[13.5px] text-zinc-900 dark:text-zinc-100 outline-none placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-zinc-300 dark:focus:border-zinc-700 transition-colors"
//                     style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 500 }}
//                   />
//                   <AnimatePresence>
//                     {newComment.trim() && (
//                       <motion.button
//                         initial={{ opacity: 0, scale: 0.8 }}
//                         animate={{ opacity: 1, scale: 1 }}
//                         exit={{ opacity: 0, scale: 0.8 }}
//                         type="submit"
//                         className="absolute right-2 bottom-1.5 p-1.5 text-[#5C1A24] dark:text-[#b06060] transition-colors hover:text-[#7a2330] dark:hover:text-[#c47979]"
//                       >
//                         <Send size={16} strokeWidth={2.5} />
//                       </motion.button>
//                     )}
//                   </AnimatePresence>
//                 </div>
//               </form>
//             </div>
            
//           </motion.div>
//         </div>
//       )}
//     </AnimatePresence>,
//     document.body
//   );
// }

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle, Send, Heart, MoreHorizontal } from "lucide-react";

// Relative time helper
function timeAgo(dateInput) {
  if (!dateInput) return "";
  const diff = Date.now() - new Date(dateInput).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d`;
  return new Date(dateInput).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

// Dummy data so you can instantly see how it looks if no props are passed
const DUMMY_COMMENTS = [
  {
    id: 1,
    text: "The lighting in this piece is absolutely incredible! Reminds me of Caravaggio's chiaroscuro.",
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5 mins ago
    likesCount: 12,
    isLiked: true,
    user: { id: 101, name: "Elena R.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60" }
  },
  {
    id: 2,
    text: "Stunning work. What medium did you use for the textured background?",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    likesCount: 4,
    isLiked: false,
    user: { id: 102, name: "Marcus T.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60" }
  },
  {
    id: 3,
    text: "I've been staring at this for 10 minutes. The emotion is so raw.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    likesCount: 89,
    isLiked: false,
    user: { id: 103, name: "Sarah Chen", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60" }
  }
];

export default function CommentsModal({
  isOpen,
  onClose,
  title = "Artwork",
  comments = DUMMY_COMMENTS,
  isLoading = false,
  currentUser = { id: 1, name: "You", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&auto=format&fit=crop&q=60" },
  onSubmitComment,
  onToggleCommentLike,
}) {
  const [newComment, setNewComment] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    // Prevent body scroll when modal is open
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    if (onSubmitComment) onSubmitComment(newComment.trim());
    setNewComment("");
  };

  // Animations
  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const modalVariants = {
    hidden: { opacity: 0, y: 100, scale: 0.98 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring", damping: 25, stiffness: 300 }
    },
    exit: { opacity: 0, y: 100, scale: 0.95, transition: { duration: 0.2 } }
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4">
          
          {/* Backdrop */}
          <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={onClose}
            className="absolute inset-0 bg-zinc-900/60 dark:bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container: Bottom sheet on mobile, centered modal on desktop */}
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full sm:max-w-lg md:max-w-xl h-[85vh] sm:h-auto sm:max-h-[85vh] flex-col overflow-hidden rounded-t-[32px] sm:rounded-[28px] bg-white shadow-2xl dark:bg-zinc-950 border-t sm:border border-zinc-200/50 dark:border-zinc-800/50"
          >
            {/* Mobile Drag Handle */}
            <div className="w-full flex justify-center pt-3 pb-1 sm:hidden">
              <div className="w-12 h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 shrink-0 border-b border-zinc-100 dark:border-zinc-900/80">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white">
                  <MessageCircle size={18} strokeWidth={2} />
                </div>
                <div>
                  <h2 className="text-[17px] font-bold text-zinc-900 dark:text-zinc-50" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    Comments
                  </h2>
                  <p className="text-xs font-medium text-zinc-500">
                    {isLoading ? "Loading..." : `${comments.length} responses to "${title}"`}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100/80 text-zinc-500 transition-colors hover:bg-zinc-200 hover:text-zinc-900 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                <X size={18} strokeWidth={2} />
              </button>
            </div>

            {/* Comments List Area */}
            <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-6 scrollbar-thin scrollbar-thumb-zinc-200 dark:scrollbar-thumb-zinc-800">
              {isLoading ? (
                // Refined Skeletons
                Array(4).fill(0).map((_, i) => (
                  <div key={i} className="flex gap-4 mb-6">
                    <div className="h-10 w-10 shrink-0 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800/80" />
                    <div className="flex-1 space-y-2.5 pt-1">
                      <div className="h-3 w-32 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800/80" />
                      <div className="h-3 w-full animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800/80" />
                      <div className="h-3 w-4/5 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800/80" />
                    </div>
                  </div>
                ))
              ) : comments.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center pb-10">
                  <div className="w-16 h-16 rounded-full bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center">
                    <MessageCircle size={28} strokeWidth={1.5} className="text-zinc-300 dark:text-zinc-600" />
                  </div>
                  <div>
                    <h3 className="text-[16px] font-bold text-zinc-900 dark:text-zinc-100" style={{ fontFamily: "'Quicksand', sans-serif" }}>No comments yet</h3>
                    <p className="text-[14px] text-zinc-500 mt-1">Be the first to share your thoughts!</p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {comments.map((comment) => {
                    const isSelf = currentUser && comment.user.id === currentUser.id;
                    return (
                      <div key={comment.id} className="group flex gap-3.5">
                        
                        {/* Avatar */}
                        <img
                          src={comment.user.avatar}
                          alt={comment.user.name}
                          className="h-10 w-10 shrink-0 rounded-full border border-zinc-200/50 object-cover dark:border-zinc-800 mt-0.5"
                        />
                        
                        {/* Content */}
                        <div className="flex-1 flex flex-col">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[14px] font-bold text-zinc-900 dark:text-zinc-100" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                              {comment.user.name}
                            </span>
                            {isSelf && (
                              <span className="text-[10px] font-bold text-zinc-600 bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded-md">
                                Author
                              </span>
                            )}
                            <span className="text-[12px] font-medium text-zinc-400">
                              {timeAgo(comment.createdAt)}
                            </span>
                          </div>
                          
                          <p className="text-[14px] leading-relaxed text-zinc-700 dark:text-zinc-300 pr-4">
                            {comment.text}
                          </p>
                          
                          {/* Actions */}
                          <div className="flex items-center gap-4 mt-2.5">
                            <button className="text-[12px] font-bold text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors">
                              Reply
                            </button>
                            <button className="opacity-0 group-hover:opacity-100 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 transition-all">
                              <MoreHorizontal size={14} />
                            </button>
                          </div>
                        </div>

                        {/* Like Button */}
                        <div className="shrink-0 flex flex-col items-center pt-2">
                          <motion.button
                            whileTap={{ scale: 0.8 }}
                            onClick={() => onToggleCommentLike && onToggleCommentLike(comment.id)}
                            className="p-1 group/btn"
                          >
                            <Heart 
                              size={15} 
                              strokeWidth={comment.isLiked ? 0 : 2} 
                              className={`transition-colors ${
                                comment.isLiked 
                                  ? 'fill-red-500 text-red-500' 
                                  : 'text-zinc-400 group-hover/btn:text-red-400'
                              }`} 
                            />
                          </motion.button>
                          {comment.likesCount > 0 && (
                            <span className="text-[11px] font-semibold text-zinc-500 mt-0.5">
                              {comment.likesCount}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Premium Input Footer */}
            <div className="shrink-0 bg-white dark:bg-zinc-950 p-4 border-t border-zinc-100 dark:border-zinc-900/80 sm:px-6 sm:py-5 z-10">
              <form onSubmit={handleSubmit} className="flex items-center gap-3">
                {currentUser && (
                  <img
                    src={currentUser.avatar}
                    alt="You"
                    className="h-10 w-10 hidden sm:block shrink-0 rounded-full border border-zinc-200 object-cover dark:border-zinc-800"
                  />
                )}
                <div className="flex-1 relative flex items-center bg-zinc-100 dark:bg-zinc-900/80 rounded-full border border-transparent focus-within:border-zinc-300 dark:focus-within:border-zinc-700 focus-within:bg-white dark:focus-within:bg-zinc-900 transition-all shadow-inner">
                  <input
                    ref={inputRef}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Add a comment..."
                    className="w-full bg-transparent px-5 py-3 pr-12 text-[14px] text-zinc-900 dark:text-zinc-100 outline-none placeholder:text-zinc-500"
                  />
                  <AnimatePresence>
                    {newComment.trim() && (
                      <motion.button
                        initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.8, rotate: 15 }}
                        type="submit"
                        className="absolute right-2 flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-sm transition-transform hover:scale-105 active:scale-95"
                      >
                        <Send size={14} strokeWidth={2.5} className="-ml-0.5" />
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </div>
            
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}