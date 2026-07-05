// import React, {useState} from 'react';
// import { Microscope, Bookmark, Clock, ExternalLink, DivideSquare } from 'lucide-react';
// import DeepDiveLightbox from '../lightbox/insights/deepdive.lightbox.jsx';

// export default function DeepDiveCard({ resource }) {
//   const [isLightboxOpen, setIsLightboxOpen] = useState(false);

//   return (
//     <>
//       <div 
//         onClick={() => setIsLightboxOpen(true)} // 2. Add the onClick handler here
//         className="group relative flex flex-col h-[360px] rounded-3xl overflow-hidden cursor-pointer border border-zinc-200/50 dark:border-zinc-800/60 shadow-sm hover:shadow-2xl hover:shadow-black/40 transition-all duration-500"
//       >
        
//         {/* Edge-to-Edge Background Image */}
//         <img 
//           src={resource.coverImage} 
//           alt={resource.title}
//           className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 lg:group-hover:scale-110" 
//         />
        
//         {/* Gradient Overlay */}
//         <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/10 lg:from-black/95 lg:via-black/50 lg:to-black/10 lg:group-hover:from-black transition-colors duration-500" />

//         {/* Floating Top Badges */}
//         <div className="relative z-20 flex justify-between items-start p-5">
//           <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-[10px] font-bold tracking-widest uppercase text-white shadow-lg">
//             <Microscope className="w-3.5 h-3.5" />
//             {resource.type}
//           </div>
          
//           <button 
//             onClick={(e) => e.stopPropagation()} // 3. Prevent the card from opening when clicking bookmark
//             className="p-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-zinc-300 hover:text-white hover:bg-white/20 transition-all shadow-lg active:scale-90"
//           >
//             <Bookmark className="w-4 h-4" />
//           </button>
//         </div>

//         {/* Bottom Content Area */}
//         <div
//           className="
//             relative z-20 mt-auto
//             mx-4 mb-4 p-6
//             rounded-2xl
//             bg-white/10 dark:bg-black/30
//             backdrop-blur-xl
//             border border-white/20 dark:border-white/10
//             shadow-xl
//           "
//         >
//           {/* Meta */}
//           <div className="flex items-center gap-3 mb-3 text-xs font-semibold text-zinc-200">
//             <span>{resource.author}</span>
//             <span className="w-1 h-1 rounded-full bg-zinc-400" />
//             <div className="flex items-center gap-1 text-zinc-300">
//               <Clock className="w-3 h-3" />
//               {resource.readTime}
//             </div>
//           </div>

//           {/* Title */}
//           <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug mb-2 pr-10">
//             {resource.title}
//           </h3>

//           {/* Description */}
//           <div className="overflow-hidden max-h-16 lg:max-h-0 lg:group-hover:max-h-16 transition-all duration-500">
//             <p className="text-sm text-zinc-300 line-clamp-2">
//               {resource.content}
//             </p>
//           </div>

//           {/* Read Button */}
//           <div className="absolute right-2 bottom-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-all duration-300">
//             <div className="p-1.5 rounded bg-white text-black shadow-lg">
//               <ExternalLink className="w-4 h-4" />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* 4. Moved Lightbox completely outside the card div */}
//       <DeepDiveLightbox
//         isOpen={isLightboxOpen}
//         onClose={() => setIsLightboxOpen(false)}
//         resource={resource}
//       />
//     </>

//   );
// }



import React, { useState } from 'react';
import { Microscope, Bookmark, Clock, ExternalLink } from 'lucide-react';
import DeepDiveLightbox from '../lightbox/insights/deepdive.lightbox'; // Adjust path as needed

export default function DeepDiveCard({ resource }) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Safety fallback for author if it's a populated Mongoose object vs string
  const authorName = typeof resource.author === 'object' 
    ? resource.author?.name || resource.author?.username 
    : resource.author || 'Unknown Author';

  return (
    <>
      <div 
        onClick={() => setIsLightboxOpen(true)}
        className="group relative flex flex-col h-[360px] rounded-3xl overflow-hidden cursor-pointer border border-zinc-200/50 dark:border-zinc-800/60 shadow-sm hover:shadow-2xl hover:shadow-black/40 transition-all duration-500"
      >
        
        {/* MATCHED TO DB: resource.coverImage */}
        <img 
          src={resource.coverImage?.url || resource.coverImage} 
          alt={resource.title || resource.mainTitle}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 lg:group-hover:scale-110" 
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/10 lg:from-black/95 lg:via-black/50 lg:to-black/10 lg:group-hover:from-black transition-colors duration-500" />

        <div className="relative z-20 flex justify-between items-start p-5">
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-[10px] font-bold tracking-widest uppercase text-white shadow-lg">
            <Microscope className="w-3.5 h-3.5" />
            {resource.type || 'Deep Dive'}
          </div>
          
          <button 
            onClick={(e) => { e.stopPropagation(); /* Add save logic here */ }}
            className="p-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-zinc-300 hover:text-white hover:bg-white/20 transition-all shadow-lg active:scale-90"
          >
            <Bookmark className="w-4 h-4" />
          </button>
        </div>

        <div className="relative z-20 mt-auto mx-4 mb-4 p-6 rounded-2xl bg-white/10 dark:bg-black/30 backdrop-blur-xl border border-white/20 dark:border-white/10 shadow-xl">
          <div className="flex items-center gap-3 mb-3 text-xs font-semibold text-zinc-200">
            <span>{authorName}</span>
            <span className="w-1 h-1 rounded-full bg-zinc-400" />
            <div className="flex items-center gap-1 text-zinc-300">
              <Clock className="w-3 h-3" />
              {resource.readTime || '5 min'}
            </div>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug mb-2 pr-10">
            {resource.title}
          </h3>

          <div className="overflow-hidden max-h-16 lg:max-h-0 lg:group-hover:max-h-16 transition-all duration-500">
            {/* MATCHED TO DB: resource.summary */}
            <p className="text-sm text-zinc-300 line-clamp-2">
              {resource.summary}
            </p>
          </div>

          <div className="absolute right-2 bottom-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-all duration-300">
            <div className="p-1.5 rounded bg-white text-black shadow-lg">
              <ExternalLink className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      <DeepDiveLightbox
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        resource={resource}
      />
    </>
  );
}