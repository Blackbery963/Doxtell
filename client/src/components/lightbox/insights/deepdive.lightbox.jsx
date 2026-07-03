// import React, { useEffect } from 'react';
// import { X, Clock, User, Share2, Bookmark } from 'lucide-react';

// export default function DeepDiveLightbox({ isOpen, onClose, resource }) {
//   // Prevent background scrolling when open
//   useEffect(() => {
//     if (isOpen) document.body.style.overflow = 'hidden';
//     else document.body.style.overflow = 'unset';
//     return () => { document.body.style.overflow = 'unset'; };
//   }, [isOpen]);

//   if (!isOpen || !resource) return null;

//   return (
//     <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
//       {/* Backdrop */}
//       <div 
//         className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
//         onClick={onClose}
//       />

//       {/* Modal Content */}
//       <div className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
        
//         {/* Header Actions */}
//         <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
//           <button className="p-2 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-md transition-colors">
//             <Bookmark className="w-4 h-4" />
//           </button>
//           <button className="p-2 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-md transition-colors">
//             <Share2 className="w-4 h-4" />
//           </button>
//           <button 
//             onClick={onClose}
//             className="p-2 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-md transition-colors ml-2"
//           >
//             <X className="w-5 h-5" />
//           </button>
//         </div>

//         {/* Scrollable Content */}
//         <div className="overflow-y-auto hide-scrollbar w-full h-full">
//           {/* Hero Image */}
//           <div className="w-full h-[40vh] sm:h-[50vh] relative">
//             <img 
//               src={resource.coverUrl} 
//               alt={resource.title} 
//               className="w-full h-full object-cover"
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/20 to-transparent" />
            
//             {/* Title & Meta over image */}
//             <div className="absolute bottom-0 left-0 w-full p-6 sm:p-10 text-white">
//               <div className="flex items-center gap-2 mb-3">
//                 <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold tracking-wider uppercase">
//                   {resource.type}
//                 </span>
//               </div>
//               <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
//                 {resource.title}
//               </h1>
//               <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-300">
//                 <div className="flex items-center gap-1.5">
//                   <User className="w-4 h-4" />
//                   {resource.author}
//                 </div>
//                 <div className="flex items-center gap-1.5">
//                   <Clock className="w-4 h-4" />
//                   {resource.readTime}
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Article Body */}
//           <div className="p-6 sm:p-10 max-w-3xl mx-auto prose dark:prose-invert prose-zinc">
//             <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed">
//               {resource.description}
//             </p>
            
//             {/* MOCK CONTENT - Replace with your actual database content */}
//             <h2>1. The Foundation of the Study</h2>
//             <p>Here you would map through your actual paragraphs. This lightbox gives plenty of breathing room for long-form reading, blockquotes, and inline visual assets.</p>
            
//             <img 
//               src="https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=2000&auto=format&fit=crop" 
//               alt="Diagram of study" 
//               className="rounded-xl my-8 w-full object-cover border border-zinc-200 dark:border-zinc-800"
//             />

//             <h2>2. Key Findings</h2>
//             <p>Users responded 40% faster to subtle micro-interactions than to static UI changes. The visual feedback loop created a sense of tactile response, even on glass screens.</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }





import React, { useEffect, useState, useRef } from 'react';
import { 
  X, Clock, User, Share2, Bookmark, 
  Quote, ArrowUpRight, Activity 
} from 'lucide-react';

export default function DeepDiveLightbox({ isOpen, onClose, resource }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollRef = useRef(null);

  // Prevent background scrolling when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setScrollProgress(0); // Reset progress on open
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  // Track scrolling for the progress bar
  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    const totalScroll = scrollHeight - clientHeight;
    if (totalScroll > 0) {
      setScrollProgress((scrollTop / totalScroll) * 100);
    }
  };

  if (!isOpen || !resource) return null;

  // Mock gallery images (Fallback if your DB doesn't have a gallery array yet)
  const gallery = resource.gallery || [
    "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=1000&auto=format&fit=crop"
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-4 md:p-8">
      {/* ── BACKDROP ── */}
      <div 
        className="absolute inset-0 bg-zinc-900/60 dark:bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* ── MAIN MODAL CONTAINER ── */}
      <div className="relative w-full h-full max-w-6xl sm:rounded-[2rem] bg-white dark:bg-zinc-950 shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-300">
        
        {/* Reading Progress Bar */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-zinc-100 dark:bg-zinc-900 z-50">
          <div 
            className="h-full bg-zinc-900 dark:bg-zinc-100 transition-all duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        {/* Global Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 md:top-6 md:right-6 z-50 p-2.5 bg-white/50 dark:bg-black/50 hover:bg-zinc-200 dark:hover:bg-zinc-800 backdrop-blur-md text-zinc-900 dark:text-white rounded-full transition-all group"
        >
          <X className="w-5 h-5 group-hover:scale-110 transition-transform" />
        </button>

        {/* ── SCROLLABLE AREA ── */}
        <div 
          ref={scrollRef}
          onScroll={handleScroll}
          className="overflow-y-auto overflow-x-hidden hide-scrollbar w-full h-full scroll-smooth"
        >
          {/* Editorial Header */}
          <div className="max-w-4xl mx-auto px-6 pt-16 pb-12 md:pt-24 md:pb-16 text-center">
            <span className="inline-block px-3 py-1 mb-6 border border-zinc-200 dark:border-zinc-800 rounded-full text-xs font-bold tracking-widest uppercase text-zinc-500 dark:text-zinc-400">
              {resource.type}
            </span>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 mb-6 leading-[1.1]">
              {resource.title}
            </h1>
            <p className="text-lg md:text-2xl text-zinc-500 dark:text-zinc-400 font-medium max-w-2xl mx-auto leading-relaxed">
              {resource.description}
            </p>
          </div>

          {/* Massive Hero Image */}
          <div className="w-full px-4 md:px-8 max-w-6xl mx-auto mb-16">
            <div className="w-full aspect-video md:h-[60vh] rounded-2xl md:rounded-[2.5rem] overflow-hidden relative">
              <img 
                src={resource.coverUrl} 
                alt={resource.title} 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* ── CONTENT GRID (Sticky Sidebar + Prose) ── */}
          <div className="max-w-5xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-12 gap-12">
            
            {/* Left Sidebar (Sticky Metadata) */}
            <div className="hidden md:block md:col-span-3">
              <div className="sticky top-12 space-y-8">
                <div className="space-y-4 pb-6 border-b border-zinc-200 dark:border-zinc-800">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">Author</p>
                    <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100 font-medium">
                      <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                        <User className="w-4 h-4" />
                      </div>
                      {resource.author}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">Read Time</p>
                    <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300 text-sm">
                      <Clock className="w-4 h-4" />
                      {resource.readTime}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-sm font-medium transition-colors">
                    <Bookmark className="w-4 h-4" /> Save
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-sm font-medium transition-colors">
                    <Share2 className="w-4 h-4" /> Share
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column (Article Body) */}
            <div className="md:col-span-8 md:col-start-5 prose prose-lg dark:prose-invert prose-zinc max-w-none">
              
              {/* Mobile Metadata (Hidden on desktop) */}
              <div className="md:hidden flex flex-wrap items-center gap-4 py-4 mb-8 border-y border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <User className="w-4 h-4 text-zinc-400" /> {resource.author}
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-500">
                  <Clock className="w-4 h-4" /> {resource.readTime}
                </div>
                <div className="flex items-center gap-2 ml-auto">
                  <button className="p-2 bg-zinc-100 dark:bg-zinc-900 rounded-full"><Bookmark className="w-4 h-4" /></button>
                  <button className="p-2 bg-zinc-100 dark:bg-zinc-900 rounded-full"><Share2 className="w-4 h-4" /></button>
                </div>
              </div>

              <p className="text-xl leading-relaxed text-zinc-600 dark:text-zinc-400 font-serif">
                This study establishes the foundation for understanding how visual feedback loops shape user perception. By meticulously tracking micro-interactions across a broad demographic, we uncovered stark contrasts in retention and perceived latency.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-6">1. The Need for Tactile Feedback</h2>
              <p>
                In a digital landscape dominated by smooth glass screens, the lack of physical feedback removes a critical layer of user assurance. Our findings indicate that users rely heavily on immediate visual confirmation—such as state changes, micro-animations, or subtle color shifts—to bridge this tactile gap.
              </p>

              {/* Editorial Pull Quote */}
              <blockquote className="my-12 pl-6 border-l-4 border-zinc-900 dark:border-white">
                <p className="text-2xl italic font-serif text-zinc-900 dark:text-zinc-100">
                  "Users responded 40% faster to subtle micro-interactions than to static UI changes. The visual feedback loop created a sense of tactile response, even on glass screens."
                </p>
              </blockquote>

              <p>
                As seen in the data above, implementing a mere 100ms fade-in animation on interactive elements reduced perceived waiting times by nearly half. This optical illusion essentially "hides" the latency of network requests by keeping the user visually engaged.
              </p>

              {/* ── BENTO BOX GALLERY ── */}
              <div className="not-prose my-16">
                <div className="flex items-center gap-2 mb-4">
                  <Activity className="w-5 h-5 text-zinc-400" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-500">Visual Evidence & Heatmaps</h3>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[150px] md:auto-rows-[200px]">
                  {/* Large Hero Image in Grid */}
                  <div className="col-span-2 row-span-2 rounded-2xl overflow-hidden group relative">
                    <img src={gallery[0]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Gallery 1" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                  </div>
                  {/* Smaller Images */}
                  <div className="rounded-2xl overflow-hidden group relative">
                    <img src={gallery[1]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Gallery 2" />
                  </div>
                  <div className="rounded-2xl overflow-hidden group relative">
                    <img src={gallery[2]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Gallery 3" />
                  </div>
                  <div className="col-span-2 md:col-span-1 rounded-2xl overflow-hidden group relative">
                    <img src={gallery[3]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Gallery 4" />
                  </div>
                  <div className="col-span-2 rounded-2xl overflow-hidden group relative">
                    <img src={gallery[4]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 object-center" alt="Gallery 5" />
                  </div>
                </div>
              </div>

              <h2 className="text-2xl font-bold mt-12 mb-6">2. Implementation Strategy</h2>
              <p>
                Transitioning from theoretical research to practical application requires a structured playbook. Engineers should avoid over-animating; instead, focus on state transitions. For example, button presses, modal opens, and list reordering should feel physically grounded.
              </p>

              <ul className="space-y-4 my-8 list-none pl-0">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center flex-shrink-0 mt-1 text-sm font-bold">1</span>
                  <span><strong>Define the Core Flows:</strong> Identify the 3 most common actions users take in your app.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center flex-shrink-0 mt-1 text-sm font-bold">2</span>
                  <span><strong>Apply Easing Curves:</strong> Use `ease-out` for entering elements and `ease-in` for exiting ones.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center flex-shrink-0 mt-1 text-sm font-bold">3</span>
                  <span><strong>Measure Latency Changes:</strong> A/B test the animation versus instant state change to measure user drop-off.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}