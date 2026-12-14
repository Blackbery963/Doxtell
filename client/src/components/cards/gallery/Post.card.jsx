// import React from "react";
// import { motion } from "framer-motion";
// import { Heart, MessageCircle, Share2, Play } from "lucide-react";

// const PostCard = ({ item }) => {
//   const isVideo = item.mediaType === "video";

//   return (
//     <div className="relative group rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
//       <img 
//         src={item.image} 
//         alt="Post media" 
//         loading="lazy" 
//         className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" 
//       />
      
//       {isVideo && (
//         <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white">
//           <Play size={14} className="ml-0.5" fill="currentColor" />
//         </div>
//       )}

//       {/* Gradient Overlay for Text Visibility */}
//       <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />

//       <div className="absolute bottom-0 inset-x-0 p-4 flex flex-col justify-end transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
//         <div className="flex items-center gap-2 mb-2">
//           <div className="w-6 h-6 rounded-full bg-zinc-300 overflow-hidden">
//              {/* User Avatar Placeholder */}
//              <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${item.author}`} alt="avatar" />
//           </div>
//           <span className="text-sm font-medium text-white shadow-sm">{item.author}</span>
//         </div>
        
//         <p className="text-xs text-zinc-300 line-clamp-2 mb-3">{item.caption || item.title}</p>
        
//         <div className="flex items-center gap-4 text-white/80">
//           <button className="flex items-center gap-1.5 text-xs hover:text-white transition-colors"><Heart size={16} /> {item.likes}</button>
//           <button className="flex items-center gap-1.5 text-xs hover:text-white transition-colors"><MessageCircle size={16} /> {item.comments || 0}</button>
//           <button className="ml-auto hover:text-white transition-colors"><Share2 size={16} /></button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PostCard;



import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  MessageCircle,
  Share2,
  Play,
  Bookmark,
} from "lucide-react";

const PostCard = ({
  item,
  onOpen,
  onComment,
  onShare,
}) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  const isVideo = item.mediaType === "video";
  const likes = Number(item.likes || 0);
  const comments = Number(item.comments || 0);

  return (
    <motion.article
      layout
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      onClick={() => onOpen?.(item)}
      className="group mb-5 overflow-hidden rounded-2xl border border-zinc-200/80 bg-white transition-shadow duration-300 hover:shadow-lg hover:shadow-zinc-900/[0.04] dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:shadow-black/20"
    >
      {/* Media */}
      <div className="relative overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <img
          src={item.image}
          alt={item.caption || item.title || "Post"}
          loading="lazy"
          className="block h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />

        {/* Video indicator */}
        {isVideo && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-black/30 text-white shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
              <Play size={19} fill="currentColor" className="ml-0.5" />
            </div>
          </div>
        )}

        {/* Content type */}
        <div className="absolute left-3 top-3">
          <span className="rounded-full border border-white/30 bg-white/85 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-zinc-700 shadow-sm backdrop-blur-md dark:border-zinc-700/50 dark:bg-zinc-950/75 dark:text-zinc-200">
            {isVideo ? "VIDEO" : "POST"}
          </span>
        </div>

        {/* Save */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setSaved((value) => !value);
          }}
          aria-label={saved ? "Remove bookmark" : "Save post"}
          aria-pressed={saved}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 shadow-sm backdrop-blur-xl transition-colors ${
            saved
              ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
              : "bg-white/90 text-zinc-700 hover:bg-white dark:bg-zinc-900/85 dark:text-zinc-200"
          }`}
        >
          <Bookmark size={15} className={saved ? "fill-current" : ""} />
        </button>
      </div>

      {/* Post information */}
      <div className="p-3.5 sm:p-4">
        {/* Creator */}
        <div className="flex items-center gap-2.5">
          <img
            src={
              item.avatar ||
              `https://api.dicebear.com/7.x/notionists/svg?seed=${encodeURIComponent(item.author || "creator")}`
            }
            alt=""
            loading="lazy"
            className="h-8 w-8 shrink-0 rounded-full border border-zinc-200 bg-zinc-100 object-cover dark:border-zinc-700 dark:bg-zinc-800"
          />

          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-zinc-800 dark:text-zinc-200">
              {item.author || "Doxtell creator"}
            </p>
            <p className="text-[10px] text-zinc-400">
              {item.category || "Creative post"}
            </p>
          </div>
        </div>

        {/* Caption */}
        {(item.caption || item.title) && (
          <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            {item.caption || item.title}
          </p>
        )}

        {/* Tags */}
        {item.tags?.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {item.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[10px] text-zinc-400 dark:text-zinc-500"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Engagement */}
        <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 dark:border-zinc-800">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLiked((value) => !value);
              }}
              aria-label={liked ? "Unlike post" : "Like post"}
              aria-pressed={liked}
              className={`flex items-center gap-1.5 text-xs transition-colors ${
                liked
                  ? "text-rose-500"
                  : "text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200"
              }`}
            >
              <Heart size={15} className={liked ? "fill-current" : ""} />
              {(likes + (liked ? 1 : 0)).toLocaleString()}
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onComment?.(item);
              }}
              disabled={!onComment}
              aria-label="View comments"
              className="flex items-center gap-1.5 text-xs text-zinc-400 transition-colors hover:text-zinc-800 disabled:cursor-default dark:hover:text-zinc-200"
            >
              <MessageCircle size={15} />
              {comments}
            </button>
          </div>

          {onShare && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onShare(item);
              }}
              aria-label="Share post"
              className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-800 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
            >
              <Share2 size={15} />
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default PostCard;
