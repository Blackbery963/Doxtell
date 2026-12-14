// // // import React from 'react';
// // // import { motion } from 'framer-motion';
// // // import { Calendar, MapPin, ArrowUpRight } from 'lucide-react';

// // // const FeedCard = ({ card, onClick }) => {
// // //   const isTravel = card.diaryType === 'Travel_Log';
// // //   const mainImage = card.sketches?.[0];
// // //   const dateString = new Date(card.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });

// // //   return (
// // //     <motion.article 
// // //       onClick={onClick}
// // //       whileHover={{ y: -6 }}
// // //       transition={{ type: 'spring', stiffness: 300, damping: 25 }}
// // //       className=" group relative overflow-hidden w-full max-w-[460px] h-[580px] rounded-[2rem] border border-zinc-200 dark:border-zinc-800/60 bg-zinc-100 dark:bg-zinc-900 shadow-md hover:shadow-2xl cursor-pointer"
// // //     >
// // //       {mainImage && (
// // //         <motion.img 
// // //           src={mainImage} 
// // //           alt={card.title} 
// // //           className="absolute inset-0 w-full h-full object-cover"
// // //           whileHover={{ scale: 1.05 }}
// // //           transition={{ duration: 0.7, ease: 'easeInOut' }}
// // //         />
// // //       )}
      
// // //       <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-900/50 to-transparent z-10" />

// // //       <div className="absolute inset-0 p-8 flex flex-col justify-end z-20">
// // //         <div className="absolute top-6 left-6 flex items-center gap-2">
// // //           {isTravel ? (
// // //             <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-xs font-medium text-white shadow-xl">
// // //               <MapPin size={12} className="text-zinc-300" /> {card.location || 'Unknown'}
// // //             </div>
// // //           ) : card.vibe ? (
// // //             <span className="px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-[10px] font-bold text-white tracking-widest uppercase shadow-xl">
// // //               {card.vibe}
// // //             </span>
// // //           ) : null}
// // //         </div>

// // //         <div >
// // //           <div className="flex items-center gap-2 text-zinc-300/80 text-xs font-medium tracking-wide mb-3">
// // //             <Calendar size={12} /> {dateString}
// // //           </div>
          
// // //           <h3 className="text-3xl font-serif text-white leading-tight mb-3">
// // //             {card.title}
// // //           </h3>

// // //           <p className="text-sm text-zinc-300/90 font-light leading-relaxed mb-6 line-clamp-2 opacity-100 transition-opacity duration-500 delay-75">
// // //             {card.description}
// // //           </p>
          
// // //           <div className="flex items-center gap-2 text-white text-sm font-medium tracking-wide opacity-100 transition-opacity duration-500 delay-150">
// // //             Open Entry <ArrowUpRight size={16} />
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </motion.article>
// // //   );
// // // };

// // // export default FeedCard;




// import React from 'react';
// import { motion } from 'framer-motion';
// import {
//   Calendar,
//   MapPin,
//   ArrowUpRight,
//   Sparkles,
// } from 'lucide-react';

// const FeedCard = ({ card, onClick }) => {
//   const isTravel = card.diaryType === 'Travel_Log';
//   const mainImage = card.sketches?.[0];

//   const dateString = card.createdAt
//     ? new Date(card.createdAt).toLocaleDateString(undefined, {
//         month: 'short',
//         day: 'numeric',
//         year: 'numeric',
//       })
//     : '';

//   return (
//     <motion.article
//       onClick={onClick}
//       whileHover={{ y: -5 }}
//       transition={{
//         type: 'spring',
//         stiffness: 300,
//         damping: 25,
//       }}
//       className="
//         group relative isolate overflow-hidden
//         w-full max-w-[460px] h-[580px]
//         rounded-[2rem]
//         border border-zinc-200/80 dark:border-zinc-800/70
//         bg-zinc-200 dark:bg-zinc-900
//         shadow-md hover:shadow-xl
//         cursor-pointer
//       "
//     >
//       {/* Background Image */}
//       {mainImage ? (
//         <motion.img
//           src={mainImage}
//           alt={card.title || 'Diary entry'}
//           loading="lazy"
//           className="
//             absolute inset-0 w-full h-full
//             object-cover
//           "
//           whileHover={{ scale: 1.045 }}
//           transition={{
//             duration: 0.8,
//             ease: 'easeOut',
//           }}
//         />
//       ) : (
//         <div className="
//           absolute inset-0
//           bg-gradient-to-br
//           from-zinc-300 to-zinc-500
//           dark:from-zinc-800 dark:to-zinc-950
//         " />
//       )}

//       {/* Atmospheric Image Overlay */}
//       <div className="absolute inset-0 z-10 pointer-events-none">

//         {/* Subtle top contrast */}
//         <div className="
//           absolute inset-x-0 top-0 h-32
//           bg-gradient-to-b from-black/20 to-transparent
//         " />

//         {/* Main bottom-to-top fog */}
//         <div className="
//           absolute inset-x-0 bottom-0 h-[78%]
//           bg-gradient-to-t
//           from-black/90
//           via-black/45
//           to-transparent
//         " />

//         {/* Soft atmospheric blur */}
//         <div
//           className="
//             absolute inset-x-0 bottom-0 h-[55%]
//             backdrop-blur-[2px]
//             [mask-image:linear-gradient(to_top,black,transparent)]
//           "
//         />
//       </div>

//       {/* Top Metadata */}
//       <div className="
//         absolute top-5 left-5 right-5
//         sm:top-6 sm:left-6 sm:right-6
//         z-20 flex items-center
//       ">
//         {isTravel ? (
//           <div className="
//             flex items-center gap-1.5
//             px-3 py-1.5 rounded-full
//             bg-black/35 backdrop-blur-md
//             border border-white/15
//             text-xs font-medium text-white
//             shadow-lg
//           ">
//             <MapPin size={13} className="text-white/80" />
//             <span>{card.location || 'Unknown location'}</span>
//           </div>
//         ) : card.vibe ? (
//           <div className="
//             flex items-center gap-1.5
//             px-3 py-1.5 rounded-full
//             bg-black/35 backdrop-blur-md
//             border border-white/15
//             text-xs font-medium text-white
//             shadow-lg
//           ">
//             <Sparkles size={13} className="text-white/80" />
//             <span>{card.vibe}</span>
//           </div>
//         ) : null}
//       </div>

//       {/* Bottom Content */}
//       <div className="
//         absolute inset-x-0 bottom-0
//         z-20 p-5 sm:p-7
//       ">

//         {/* Date */}
//         {dateString && (
//           <div className="
//             flex items-center gap-2
//             text-white/75 text-xs font-medium
//             tracking-wide mb-3
//             drop-shadow-md
//           ">
//             <Calendar size={13} />
//             <span>{dateString}</span>
//           </div>
//         )}

//         {/* Title */}
//         <h3 className="
//           text-[27px] sm:text-[32px]
//           font-serif font-semibold
//           text-white leading-[1.15]
//           tracking-tight
//           mb-3
//           line-clamp-2
//           drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]
//         ">
//           {card.title}
//         </h3>

//         {/* Description */}
//         <p className="
//           text-[13px] sm:text-sm
//           text-white/90
//           font-semibold leading-relaxed
//           mb-5
//           max-w-[95%]
//           line-clamp-2
//           drop-shadow-[0_1px_5px_rgba(0,0,0,0.75)]
//         ">
//           {card.description}
//         </p>

//         {/* Open Entry */}
//         <div className="
//           flex items-center justify-between
//           border-t border-white/20
//           pt-4
//         ">
//           <span className="
//             text-white text-sm
//             font-medium tracking-wide
//             drop-shadow-md
//           ">
//             Open Entry
//           </span>

//           <motion.div
//             whileHover={{
//               x: 3,
//               y: -3,
//             }}
//             transition={{ duration: 0.2 }}
//             className="
//               w-9 h-9 rounded-full
//               flex items-center justify-center
//               border border-white/35
//               bg-white/10
//               backdrop-blur-sm
//               text-white
//               group-hover:bg-white
//               group-hover:text-zinc-950
//               group-hover:border-white
//               transition-colors duration-300
//             "
//           >
//             <ArrowUpRight size={17} />
//           </motion.div>
//         </div>
//       </div>
//     </motion.article>
//   );
// };

// export default FeedCard;

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowUpRight } from 'lucide-react';

// Fades a layer from fully visible at the bottom to invisible at the top
const fade = (stops) => ({
  maskImage: `linear-gradient(to top, ${stops})`,
  WebkitMaskImage: `linear-gradient(to top, ${stops})`,
});

const FeedCard = ({ card, onClick }) => {
  const isTravel = card.diaryType === 'Travel_Log';
  const mainImage = card.sketches?.[0];
  const dateString = new Date(card.createdAt).toLocaleDateString(undefined, {
    month: 'short', day: 'numeric', year: 'numeric',
  });

  return (
    <motion.article
      onClick={onClick}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="group relative h-[580px] w-full max-w-[460px] cursor-pointer overflow-hidden rounded-[2rem] border border-zinc-200 bg-zinc-200 shadow-md hover:shadow-2xl dark:border-zinc-800/60 dark:bg-zinc-900"
    >
      {mainImage && (
        <motion.img
          src={mainImage}
          alt={card.title}
          className="absolute inset-0 h-full w-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
        />
      )}

      {/* Top chip */}
      <div className="absolute left-5 top-5 z-20">
        {isTravel ? (
          <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1.5 text-xs font-medium text-white shadow-xl backdrop-blur-md">
            <MapPin size={12} className="text-zinc-300" /> {card.location || 'Unknown'}
          </div>
        ) : card.vibe ? (
          <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white shadow-xl backdrop-blur-md">
            {card.vibe}
          </span>
        ) : null}
      </div>

      {/* FOG LAYER 1: tall, soft blur + slight darkening */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[70%] backdrop-blur-[6px] backdrop-brightness-90"
        style={fade('black 0%, black 35%, transparent 100%')}
      />

      {/* FOG LAYER 2: shorter, stronger blur + darkening behind the text */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[48%] backdrop-blur-xl backdrop-brightness-75"
        style={fade('black 0%, black 40%, transparent 100%')}
      />

      {/* FOG LAYER 3: dark tint that guarantees contrast on any image */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[65%] bg-gradient-to-t from-zinc-950/90 via-zinc-950/55 to-transparent"
      />

      {/* Text */}
      <div className="absolute inset-x-0 bottom-0 z-20 p-7">
        <div className="mb-2 flex items-center gap-2 text-xs font-medium tracking-wide text-zinc-200 [text-shadow:0_1px_6px_rgba(0,0,0,0.6)]">
          <Calendar size={12} /> {dateString}
        </div>

        <h3 className="mb-2 line-clamp-2 font-serif text-3xl leading-tight text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.6)]">
          {card.title}
        </h3>

        <p className="mb-5 line-clamp-2 text-sm leading-relaxed text-zinc-100 [text-shadow:0_1px_8px_rgba(0,0,0,0.7)]">
          {card.description}
        </p>

        <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.6)]">
          Open Entry
            <ArrowUpRight size={15} />
        </div>
      </div>
    </motion.article>
  );
};

export default FeedCard;