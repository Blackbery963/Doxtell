// import React, {useState} from 'react';
// import { Layers, BarChart, Clock, Play, Divide } from 'lucide-react';
// import PlaybookLightbox from '../lightbox/insights/playbook.lightbox.jsx'

// export default function PlaybookCard({ resource }) {
//   const [isLightBoxOpen, setIsLightboxOpen] = useState(false)

//   return (
//     <>
//     <div className="group flex flex-col h-[360px] p-2.5 bg-zinc-50 dark:bg-zinc-900/40 backdrop-blur-xl rounded-3xl border border-zinc-200 dark:border-zinc-800/60 cursor-pointer shadow-sm hover:shadow-xl hover:border-orange-500/30 hover:bg-orange-50/50 dark:hover:bg-orange-950/20 transition-all duration-500">
      
//       {/* Padded Image Window */}
//       <div onClick={() => setIsLightboxOpen(true)} className="relative h-[170px] w-full rounded-2xl overflow-hidden bg-zinc-200 dark:bg-zinc-800 flex-shrink-0">
        
//         {/* Image: Color on mobile, grayscale-to-color on desktop */}
//         <img 
//           src={resource.coverImage} 
//           alt={resource.mainTitle} 
//           className="absolute inset-0 w-full h-full object-cover grayscale-0 opacity-100 lg:grayscale lg:opacity-80 lg:group-hover:grayscale-0 lg:group-hover:scale-105 lg:group-hover:opacity-100 transition-all duration-700" 
//         />
        
//         {/* Step Count Badge */}
//         {resource.totalSteps && (
//           <div className="absolute top-3 left-3 z-20 bg-orange-500 text-white text-[10px] font-extrabold tracking-wide px-3 py-1.5 rounded-lg shadow-lg">
//             {resource.totalSteps} STEPS
//           </div>
//         )}

//         {/* Hover Action Button: Always visible on mobile, slides in on desktop */}
//         <div className="absolute bottom-3 right-3 z-20 bg-black/60 backdrop-blur-md border border-white/20 p-2.5 rounded-xl text-white opacity-100 translate-x-0 lg:opacity-0 lg:translate-x-4 lg:group-hover:opacity-100 lg:group-hover:translate-x-0 transition-all duration-500">
//           <Play className="w-4 h-4 fill-white" />
//         </div>
//       </div>

//       {/* Content Area */}
//       <div className="flex flex-col flex-1 px-4 py-5 bg-transparent">
        
//         {/* Badges */}
//         <div className="flex items-center gap-3 mb-3 text-[10px] font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
//           <div className="flex items-center gap-1 text-orange-600 dark:text-orange-500">
//             <Layers className="w-3.5 h-3.5"/> Playbook
//           </div>
//           <span className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
//           {/* <div className="flex items-center gap-1">
//             <BarChart className="w-3.5 h-3.5"/> {resource.difficulty || 'Intermediate'}
//           </div> */}
//         </div>

//         {/* Title */}
//         <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 leading-snug mb-2 lg:group-hover:text-orange-600 dark:lg:group-hover:text-orange-400 transition-colors line-clamp-2">
//           {resource.mainTitle}
//         </h3>

//         {/* Interactive Progress Footer */}
//         <div className="mt-auto">
//           <div className="flex justify-between items-end text-xs text-zinc-500 font-semibold mb-2">
//             <span className="uppercase tracking-wider">Est. Time</span>
//             <div className="flex items-center gap-1 text-zinc-900 dark:text-zinc-300">
//               <Clock className="w-3.5 h-3.5" /> {resource.readTime}
//             </div>
//           </div>
//           <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
//             {/* Progress Bar: Filled halfway on mobile, animates on desktop hover */}
//             <div className="h-full bg-gradient-to-r from-orange-500 to-amber-400 w-1/3 lg:w-[10%] lg:group-hover:w-full transition-all duration-1000 ease-out" />
//           </div>
//         </div>

//       </div>
//     </div>
//     <PlaybookLightbox 
//       isOpen={isLightBoxOpen}
//       onClose={() => setIsLightboxOpen(false)}
//       resource={resource}
//     />
//     </>
//   );
// }



// // import React, {useState} from 'react';
// // // Note: I removed 'Divide' from the imports since you weren't using it
// // import { Layers, BarChart, Clock, Play } from 'lucide-react'; 
// // // Fix your file path here if your file is actually named .lightbox.jsx
// // import PlaybookLightbox from '../lightbox/insights/playbook.lightbox.jsx'; 

// // export default function PlaybookCard({ resource }) {
// //   const [isLightBoxOpen, setIsLightboxOpen] = useState(false);

// //   return (
// //     <>
// //       {/* Added the onClick handler right here! */}
// //       <div 
// //         onClick={() => setIsLightboxOpen(true)} 
// //         className="group flex flex-col h-[360px] p-2.5 bg-zinc-50 dark:bg-zinc-900/40 backdrop-blur-xl rounded-3xl border border-zinc-200 dark:border-zinc-800/60 cursor-pointer shadow-sm hover:shadow-xl hover:border-orange-500/30 hover:bg-orange-50/50 dark:hover:bg-orange-950/20 transition-all duration-500"
// //       >
        
// //         {/* Padded Image Window */}
// //         <div className="relative h-[170px] w-full rounded-2xl overflow-hidden bg-zinc-200 dark:bg-zinc-800 flex-shrink-0">
          
// //           {/* Image */}
// //           <img 
// //             src={resource.coverUrl} 
// //             alt={resource.title} 
// //             className="absolute inset-0 w-full h-full object-cover grayscale-0 opacity-100 lg:grayscale lg:opacity-80 lg:group-hover:grayscale-0 lg:group-hover:scale-105 lg:group-hover:opacity-100 transition-all duration-700" 
// //           />
          
// //           {/* Step Count Badge */}
// //           {resource.stepsCount && (
// //             <div className="absolute top-3 left-3 z-20 bg-orange-500 text-white text-[10px] font-extrabold tracking-wide px-3 py-1.5 rounded-lg shadow-lg">
// //               {resource.stepsCount} STEPS
// //             </div>
// //           )}

// //           {/* Hover Action Button */}
// //           <div className="absolute bottom-3 right-3 z-20 bg-black/60 backdrop-blur-md border border-white/20 p-2.5 rounded-xl text-white opacity-100 translate-x-0 lg:opacity-0 lg:translate-x-4 lg:group-hover:opacity-100 lg:group-hover:translate-x-0 transition-all duration-500">
// //             <Play className="w-4 h-4 fill-white" />
// //           </div>
// //         </div>

// //         {/* Content Area */}
// //         <div className="flex flex-col flex-1 px-4 py-5 bg-transparent">
          
// //           {/* Badges */}
// //           <div className="flex items-center gap-3 mb-3 text-[10px] font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
// //             <div className="flex items-center gap-1 text-orange-600 dark:text-orange-500">
// //               <Layers className="w-3.5 h-3.5"/> Playbook
// //             </div>
// //             <span className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
// //             <div className="flex items-center gap-1">
// //               <BarChart className="w-3.5 h-3.5"/> {resource.difficulty || 'Intermediate'}
// //             </div>
// //           </div>

// //           {/* Title */}
// //           <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 leading-snug mb-2 lg:group-hover:text-orange-600 dark:lg:group-hover:text-orange-400 transition-colors line-clamp-2">
// //             {resource.title}
// //           </h3>

// //           {/* Interactive Progress Footer */}
// //           <div className="mt-auto">
// //             <div className="flex justify-between items-end text-xs text-zinc-500 font-semibold mb-2">
// //               <span className="uppercase tracking-wider">Est. Time</span>
// //               <div className="flex items-center gap-1 text-zinc-900 dark:text-zinc-300">
// //                 <Clock className="w-3.5 h-3.5" /> {resource.readTime}
// //               </div>
// //             </div>
// //             <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
// //               <div className="h-full bg-gradient-to-r from-orange-500 to-amber-400 w-1/3 lg:w-[10%] lg:group-hover:w-full transition-all duration-1000 ease-out" />
// //             </div>
// //           </div>

// //         </div>
// //       </div>
      
// //       {/* Lightbox Component */}
// //       <PlaybookLightbox 
// //         isOpen={isLightBoxOpen}
// //         onClose={() => setIsLightboxOpen(false)}
// //         resource={resource}
// //       />
// //     </>
// //   );
// // }



import React, { useState } from 'react';
import { Layers, Clock, Play } from 'lucide-react';
import PlaybookLightbox from '../lightbox/insights/playbook.lightbox'; // Adjust path if needed

export default function PlaybookCard({ resource }) {
  const [isLightBoxOpen, setIsLightboxOpen] = useState(false);

  return (
    <>
      <div 
        onClick={() => setIsLightboxOpen(true)}
        className="group flex flex-col h-[360px] p-2.5 bg-zinc-50 dark:bg-zinc-900/40 backdrop-blur-xl rounded-3xl border border-zinc-200 dark:border-zinc-800/60 cursor-pointer shadow-sm hover:shadow-xl hover:border-orange-500/30 hover:bg-orange-50/50 dark:hover:bg-orange-950/20 transition-all duration-500"
      >
        
        {/* Padded Image Window */}
        <div className="relative h-[170px] w-full rounded-2xl overflow-hidden bg-zinc-200 dark:bg-zinc-800 flex-shrink-0">
          
          <img 
            src={resource.coverImage?.url || resource.coverImage} 
            alt={resource.mainTitle} 
            className="absolute inset-0 w-full h-full object-cover grayscale-0 opacity-100 lg:grayscale lg:opacity-80 lg:group-hover:grayscale-0 lg:group-hover:scale-105 lg:group-hover:opacity-100 transition-all duration-700" 
          />
          
          {/* Step Count Badge */}
          {resource.totalSteps && (
            <div className="absolute top-3 left-3 z-20 bg-orange-500 text-white text-[10px] font-extrabold tracking-wide px-3 py-1.5 rounded-lg shadow-lg">
              {resource.totalSteps} STEPS
            </div>
          )}

          {/* Hover Action Button */}
          <div className="absolute bottom-3 right-3 z-20 bg-black/60 backdrop-blur-md border border-white/20 p-2.5 rounded-xl text-white opacity-100 translate-x-0 lg:opacity-0 lg:translate-x-4 lg:group-hover:opacity-100 lg:group-hover:translate-x-0 transition-all duration-500">
            <Play className="w-4 h-4 fill-white" />
          </div>
        </div>

        {/* Content Area */}
        <div className="flex flex-col flex-1 px-4 py-5 bg-transparent">
          
          <div className="flex items-center gap-3 mb-3 text-[10px] font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            <div className="flex items-center gap-1 text-orange-600 dark:text-orange-500">
              <Layers className="w-3.5 h-3.5"/> Playbook
            </div>
            <span className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          </div>

          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 leading-snug mb-2 lg:group-hover:text-orange-600 dark:lg:group-hover:text-orange-400 transition-colors line-clamp-2">
            {resource.mainTitle}
          </h3>

          <div className="mt-auto">
            <div className="flex justify-between items-end text-xs text-zinc-500 font-semibold mb-2">
              <span className="uppercase tracking-wider">Est. Time</span>
              <div className="flex items-center gap-1 text-zinc-900 dark:text-zinc-300">
                <Clock className="w-3.5 h-3.5" /> {resource.readTime}
              </div>
            </div>
            <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-orange-500 to-amber-400 w-1/3 lg:w-[10%] lg:group-hover:w-full transition-all duration-1000 ease-out" />
            </div>
          </div>
        </div>
      </div>

      <PlaybookLightbox 
        isOpen={isLightBoxOpen}
        onClose={() => setIsLightboxOpen(false)}
        resource={resource}
      />
    </>
  );
}