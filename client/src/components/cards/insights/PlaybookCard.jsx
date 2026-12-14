// import React, { useState } from 'react';
// import { Layers, Clock, Play } from 'lucide-react';
// import PlaybookLightbox from '../lightbox/insights/playbook.lightbox'; // Adjust path if needed

// export default function PlaybookCard({ resource }) {
//   const [isLightBoxOpen, setIsLightboxOpen] = useState(false);

//   return (
//     <>
//       <div 
//         onClick={() => setIsLightboxOpen(true)}
//         className="group flex flex-col h-[360px] p-2.5 bg-zinc-50 dark:bg-zinc-900/40 backdrop-blur-xl rounded-3xl border border-zinc-200 dark:border-zinc-800/60 cursor-pointer shadow-sm hover:shadow-xl hover:border-orange-500/30 hover:bg-orange-50/50 dark:hover:bg-orange-950/20 transition-all duration-500"
//       >
        
//         {/* Padded Image Window */}
//         <div className="relative h-[170px] w-full rounded-2xl overflow-hidden bg-zinc-200 dark:bg-zinc-800 flex-shrink-0">
          
//           <img 
//             src={resource.coverImage?.url || resource.coverImage} 
//             alt={resource.mainTitle} 
//             className="absolute inset-0 w-full h-full object-cover grayscale-0 opacity-100 lg:grayscale lg:opacity-80 lg:group-hover:grayscale-0 lg:group-hover:scale-105 lg:group-hover:opacity-100 transition-all duration-700" 
//           />
          
//           {/* Step Count Badge */}
//           {resource.totalSteps && (
//             <div className="absolute top-3 left-3 z-20 bg-orange-500 text-white text-[10px] font-extrabold tracking-wide px-3 py-1.5 rounded-lg shadow-lg">
//               {resource.totalSteps} STEPS
//             </div>
//           )}

//           {/* Hover Action Button */}
//           <div className="absolute bottom-3 right-3 z-20 bg-black/60 backdrop-blur-md border border-white/20 p-2.5 rounded-xl text-white opacity-100 translate-x-0 lg:opacity-0 lg:translate-x-4 lg:group-hover:opacity-100 lg:group-hover:translate-x-0 transition-all duration-500">
//             <Play className="w-4 h-4 fill-white" />
//           </div>
//         </div>

//         {/* Content Area */}
//         <div className="flex flex-col flex-1 px-4 py-5 bg-transparent">
          
//           <div className="flex items-center gap-3 mb-3 text-[10px] font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
//             <div className="flex items-center gap-1 text-orange-600 dark:text-orange-500">
//               <Layers className="w-3.5 h-3.5"/> Playbook
//             </div>
//             <span className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
//           </div>

//           <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 leading-snug mb-2 lg:group-hover:text-orange-600 dark:lg:group-hover:text-orange-400 transition-colors line-clamp-2">
//             {resource.mainTitle}
//           </h3>

//           <div className="mt-auto">
//             <div className="flex justify-between items-end text-xs text-zinc-500 font-semibold mb-2">
//               <span className="uppercase tracking-wider">Est. Time</span>
//               <div className="flex items-center gap-1 text-zinc-900 dark:text-zinc-300">
//                 <Clock className="w-3.5 h-3.5" /> {resource.readTime}
//               </div>
//             </div>
//             <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
//               <div className="h-full bg-gradient-to-r from-orange-500 to-amber-400 w-1/3 lg:w-[10%] lg:group-hover:w-full transition-all duration-1000 ease-out" />
//             </div>
//           </div>
//         </div>
//       </div>

//       <PlaybookLightbox 
//         isOpen={isLightBoxOpen}
//         onClose={() => setIsLightboxOpen(false)}
//         resource={resource}
//       />
//     </>
//   );
// }


import React, { useState } from 'react';
import { Layers, Clock, Play, ArrowRight, Divide, ChevronsRight, ChevronUp } from 'lucide-react';
import PlaybookLightbox from '../../lightbox/insights/playbook.lightbox';

export default function PlaybookCard({ resource }) {
  const [isLightBoxOpen, setIsLightboxOpen] = useState(false);

  return (
    <>
      <div 
        onClick={() => setIsLightboxOpen(true)}
        className="group relative flex h-[300px] flex-col cursor-pointer overflow-hidden rounded-[24px] border border-zinc-200/80 bg-white p-2 shadow-sm transition-all duration-500 hover:shadow-xl hover:shadow-zinc-200/50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:shadow-black/50"
      >
        {/* Top Inset Image */}
        <div className="relative h-[140px] w-full shrink-0 overflow-hidden rounded-[18px] bg-zinc-100 dark:bg-zinc-900">
          <img 
            src={resource.coverImage?.url || resource.coverImage} 
            alt={resource.mainTitle || resource.title} 
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
          />
          <div className="absolute inset-0 rounded-[18px] ring-1 ring-inset ring-black/5 dark:ring-white/10" />

          {/* Floating Play Button overlapping the border */}
          {/* <div className="absolute -bottom-4 right-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-zinc-900 text-white shadow-lg transition-transform duration-300 ease-out group-hover:scale-110 dark:bg-white dark:text-zinc-900">
            <Play size={16} className="ml-0.5 fill-current" />
          </div> */}
        </div>

        {/* Bottom Content Area */}
        <div className="flex flex-1 flex-col px-3 py-4">
          
          <div className="mb-2 flex items-center gap-2">
            <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              <Layers size={12} /> Playbook
            </div>
            {resource.totalSteps && (
              <>
                <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="text-[10px] font-bold text-zinc-400">{resource.totalSteps} Steps</span>
              </>
            )}
          </div>

          <h3 className="mb-1 text-base font-bold leading-tight tracking-tight text-zinc-900 line-clamp-2 transition-colors group-hover:text-zinc-600 dark:text-white dark:group-hover:text-zinc-300">
            {resource.mainTitle || resource.title}
          </h3>

          <div className="mt-auto flex items-center justify-between border-t border-zinc-100 pt-3 dark:border-zinc-800/60">
            <span className="flex items-center gap-1 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              <Clock size={12} /> {resource.readTime || '10 min'}
            </span>
            
            <div className="flex items-center gap-1 text-xs font-bold text-zinc-900 transition-transform group-hover:translate-x-1 dark:text-white">
              Open <ChevronUp size={14} />
            </div>
          </div>
        </div>
      </div>

      <PlaybookLightbox isOpen={isLightBoxOpen} onClose={() => setIsLightboxOpen(false)} resource={resource} />
    </>
  );
}