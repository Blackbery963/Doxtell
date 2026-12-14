// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import { ShoppingBag, Heart } from "lucide-react";

// const ArtworkCard = ({ item }) => {
//   const [liked, setLiked] = useState(false);

//   return (
//     <motion.div 
//       whileHover={{ y: -4 }}
//       className="group flex flex-col bg-white dark:bg-zinc-900/80 rounded-2xl border border-zinc-200 dark:border-zinc-800/50 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
//     >
//       <div className="relative w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
//         <img 
//           src={item.image} 
//           alt={item.title} 
//           loading="lazy" 
//           className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" 
//         />
//         <div className="absolute top-3 left-3 px-2.5 py-1 text-xs font-bold bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md text-zinc-900 dark:text-zinc-100 rounded-md shadow-sm">
//           {item.price || "₹0"}
//         </div>
        
//         {/* Glassmorphism Quick Add - Appears on Hover */}
//         <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 dark:group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
//           <motion.button 
//             whileTap={{ scale: 0.95 }}
//             className="flex items-center gap-2 px-4 py-2 bg-white/90 dark:bg-zinc-800/90 backdrop-blur-md rounded-full text-xs font-semibold text-zinc-900 dark:text-white shadow-lg border border-white/20"
//           >
//             <ShoppingBag size={14} /> Add to Cart
//           </motion.button>
//         </div>
//       </div>
      
//       <div className="p-4 flex flex-col gap-1">
//         <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100 leading-tight">{item.title}</h3>
//         <p className="text-xs text-zinc-500">{item.author}</p>
        
//         <div className="flex items-center justify-between mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800/50">
//           <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Artwork</span>
//           <button 
//             onClick={(e) => { e.preventDefault(); setLiked(!liked); }}
//             className={`flex items-center gap-1.5 text-xs tabular-nums transition-colors ${liked ? 'text-rose-500' : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300'}`}
//           >
//             <Heart size={14} className={liked ? "fill-current" : ""} />
//             {(item.likes + (liked ? 1 : 0)).toLocaleString()}
//           </button>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default ArtworkCard;


import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Bookmark, ShoppingBag } from "lucide-react";

const ArtworkCard = ({ item, onAddToCart, onOpen }) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  const likes = Number(item.likes || 0);

  return (
    <motion.article
      layout
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      onClick={() => onOpen?.(item)}
      className="group relative mb-5 overflow-hidden rounded-2xl border border-zinc-200/80 bg-white transition-shadow duration-300 hover:shadow-lg hover:shadow-zinc-900/[0.04] dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:shadow-black/20"
    >
      {/* Artwork */}
      <div className="relative overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <img
          src={item.image}
          alt={item.title || "Artwork"}
          loading="lazy"
          className="block h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />

        {/* Subtle top actions */}
        <div className="absolute right-3 top-3 flex items-center gap-2 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSaved((value) => !value);
            }}
            aria-label={saved ? "Remove bookmark" : "Bookmark artwork"}
            aria-pressed={saved}
            className={`flex h-9 w-9 items-center justify-center rounded-full border border-white/40 shadow-sm backdrop-blur-xl transition-all ${
              saved
                ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                : "bg-white/90 text-zinc-700 hover:bg-white dark:bg-zinc-900/85 dark:text-zinc-200"
            }`}
          >
            <Bookmark
              size={15}
              className={saved ? "fill-current" : ""}
            />
          </button>
        </div>

        {/* Artwork type */}
        <div className="absolute bottom-3 left-3">
          <span className="rounded-full border border-white/30 bg-white/85 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-zinc-700 shadow-sm backdrop-blur-md dark:border-zinc-700/50 dark:bg-zinc-950/75 dark:text-zinc-200">
            ARTWORK
          </span>
        </div>
      </div>

      {/* Details */}
      <div className="p-3.5 sm:p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate font-Playfair text-lg leading-snug text-zinc-900 dark:text-zinc-100">
              {item.title || "Untitled artwork"}
            </h3>

            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              by <span className="font-medium text-zinc-700 dark:text-zinc-300">{item.author || "Unknown artist"}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLiked((value) => !value);
            }}
            aria-label={liked ? "Unlike artwork" : "Like artwork"}
            aria-pressed={liked}
            className={`flex shrink-0 items-center gap-1.5 rounded-full px-2 py-1.5 text-xs transition-colors ${
              liked
                ? "text-rose-500"
                : "text-zinc-400 hover:bg-zinc-100 hover:text-zinc-800 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
            }`}
          >
            <Heart size={15} className={liked ? "fill-current" : ""} />
            {(likes + (liked ? 1 : 0)).toLocaleString()}
          </button>
        </div>

        {/* Tags */}
        {item.tags?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {item.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-[10px] text-zinc-400 dark:text-zinc-500"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Optional commerce action */}
        {item.price && (
          <div className="mt-3 flex items-center justify-between border-t border-zinc-100 pt-3 dark:border-zinc-800">
            <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
              {item.price}
            </span>

            {onAddToCart && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart(item);
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-3 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
              >
                <ShoppingBag size={13} />
                Add to bag
              </button>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
};

export default ArtworkCard;
