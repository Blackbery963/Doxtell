// import React from "react";
// import { Camera } from "lucide-react";

// const MomentCard = ({ item }) => {
//   return (
//     <div className="flex flex-col group bg-rose-50 dark:bg-rose-950/20 rounded-2xl border border-rose-200/50 dark:border-rose-900/30 overflow-hidden transition-colors">
//       <div className="w-full overflow-hidden relative">
//         <img 
//           src={item.image} 
//           alt={item.title} 
//           loading="lazy" 
//           className="w-full h-auto object-cover mix-blend-luminosity opacity-80 group-hover:mix-blend-normal group-hover:opacity-100 transition-all duration-700" 
//         />
//         <div className="absolute top-3 left-3 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md px-2.5 py-1 rounded-md flex items-center gap-1.5 shadow-sm border border-zinc-200 dark:border-zinc-800">
//            <Camera size={12} className="text-rose-600 dark:text-rose-400" />
//            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-900 dark:text-zinc-100">Moment</span>
//         </div>
//       </div>
//       <div className="p-4 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
//         <p className="font-serif text-base text-zinc-900 dark:text-zinc-100 leading-snug">{item.title}</p>
//         <p className="text-xs text-zinc-500 mt-1">— {item.author}</p>
//       </div>
//     </div>
//   );
// };

// export default MomentCard;



import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  MapPin,
  CalendarDays,
  Compass,
} from "lucide-react";

const MomentCard = ({ item, onOpen }) => {
  const isTravel = item.diaryType === "Travel_Log";

  const authorInitial = item.author?.charAt(0)?.toUpperCase() || "D";

  const handleOpen = () => {
    onOpen?.(item);
  };

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative flex flex-col overflow-hidden rounded-2xl
        border border-zinc-200/80 bg-white
        shadow-sm shadow-zinc-900/[0.02]
        transition-shadow duration-300
        hover:shadow-xl hover:shadow-zinc-900/[0.07]
        dark:border-zinc-800 dark:bg-zinc-950"
    >
      {/* Cover */}
      <div
        className={`relative overflow-hidden bg-zinc-100 dark:bg-zinc-900
          ${isTravel ? "aspect-[4/5]" : "aspect-[16/10]"}`}
      >
        {item.image && (
          <img
            src={item.image}
            alt={item.title || (isTravel ? "Travel journal" : "Creative blog")}
            loading="lazy"
            className="h-full w-full object-cover transition-transform
              duration-700 ease-out group-hover:scale-[1.04]"
          />
        )}

        {/* Subtle image overlay */}
        <div className="absolute inset-0 bg-gradient-to-t
          from-black/40 via-transparent to-black/10 opacity-70
          transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Type label */}
        <div className="absolute left-4 top-4">
          <span className="inline-flex items-center gap-2 rounded-full
            border border-white/20 bg-black/35 px-3 py-1.5
            text-[10px] font-semibold uppercase tracking-[0.14em]
            text-white backdrop-blur-md">
            {isTravel ? (
              <Compass size={12} />
            ) : (
              <BookOpen size={12} />
            )}
            {isTravel ? "Travel log" : "Creative blog"}
          </span>
        </div>

        {/* Travel location */}
        {isTravel && item.location && (
          <div className="absolute bottom-4 left-4 flex items-center gap-1.5
            text-xs font-medium text-white">
            <MapPin size={13} />
            <span>{item.location}</span>
          </div>
        )}

        {/* Open icon */}
        <div className="absolute bottom-4 right-4 grid h-9 w-9
          translate-y-2 place-items-center rounded-full
          bg-white/90 text-zinc-900 opacity-0 backdrop-blur-md
          transition-all duration-300
          group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={17} />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex-1">
          <h3 className="font-serif text-lg font-medium leading-snug
            tracking-tight text-zinc-900 transition-colors
            group-hover:text-zinc-600
            dark:text-zinc-100 dark:group-hover:text-zinc-300">
            {item.title}
          </h3>

          {item.excerpt && (
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed
              text-zinc-500 dark:text-zinc-400">
              {item.excerpt}
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="mt-5 flex items-center justify-between gap-3
          border-t border-zinc-100 pt-3.5
          dark:border-zinc-800">
          <div className="flex min-w-0 items-center gap-2.5">
            {item.authorAvatar ? (
              <img
                src={item.authorAvatar}
                alt={item.author || "Author"}
                className="h-8 w-8 shrink-0 rounded-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="grid h-8 w-8 shrink-0 place-items-center
                rounded-full bg-zinc-100 text-xs font-semibold
                text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                {authorInitial}
              </div>
            )}

            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-zinc-800
                dark:text-zinc-200">
                {item.author || "Doxtell Creator"}
              </p>

              {item.date && (
                <p className="mt-0.5 flex items-center gap-1
                  text-[10px] text-zinc-400">
                  <CalendarDays size={10} />
                  {item.date}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleOpen}
            disabled={!onOpen}
            className="inline-flex shrink-0 items-center gap-1
              text-xs font-semibold text-zinc-700
              transition-colors hover:text-black
              disabled:cursor-default
              dark:text-zinc-300 dark:hover:text-white"
          >
            {isTravel ? "Explore" : "Read"}
            <ArrowUpRight
              size={14}
              className="transition-transform duration-200
                group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </motion.article>
  );
};

export default MomentCard;
