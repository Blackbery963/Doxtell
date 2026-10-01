import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Users, Plus, Compass, MoreHorizontal, Menu, X, ArrowRight } from 'lucide-react';

// === MOCK DATA ===
const MOCK_COMMUNITIES = [
  {
    id: 1,
    title: "Digital Canvas Creators",
    description: "A space to share digital artwork, techniques, and critique.",
    members: "12.4k",
    coverUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
    logoUrl: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Frontend Architects",
    description: "Discussing modern web UI, component design, and best practices.",
    members: "8.2k",
    coverUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000&auto=format&fit=crop",
    logoUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "The Sketchbook Society",
    description: "Daily sketching prompts and traditional media showcases.",
    members: "5.1k",
    coverUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2000&auto=format&fit=crop",
    logoUrl: "https://images.unsplash.com/photo-1599054456693-017e4bf3cb30?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Minimalist Design Hub",
    description: "Exploring the beauty of dark space, typography, and simplicity.",
    members: "19.3k",
    coverUrl: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=2000&auto=format&fit=crop",
    logoUrl: "https://images.unsplash.com/photo-1618005192384-a83a8bd57fbe?q=80&w=200&auto=format&fit=crop",
  }
];

const MY_COMMUNITIES = [
  { id: 101, name: "UI/UX Masters", logo: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=200&auto=format&fit=crop" },
  { id: 102, name: "React Developers", logo: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=200&auto=format&fit=crop" },
  { id: 103, name: "Indie Hackers", logo: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=200&auto=format&fit=crop" },
];

// ==========================================
// REUSABLE COMMUNITY CARD COMPONENT
// ==========================================
// const CommunityCard = ({ community }) => {
//   return (
//     <div className="group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950 transition-all duration-300 hover:border-zinc-600 hover:shadow-2xl hover:shadow-black/60 cursor-pointer aspect-[1.58/1]">
      
//       {/* Main Cover Image Background */}
//       <div className="absolute inset-0 z-0">
//         <img 
//           src={community.coverUrl} 
//           alt={community.title} 
//           className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
//         />
//         {/* Subtle dark overlay so the image isn't blindingly bright */}
//         <div className="absolute inset-0 bg-zinc-950/20 group-hover:bg-zinc-950/10 transition-colors duration-500" />
//       </div>

//       {/* Floating Member Badge (Top Right) */}
//       <div className="absolute top-4 right-4 z-20">
//         <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-xs font-semibold text-zinc-200 shadow-lg">
//           <Users className="w-3.5 h-3.5 text-zinc-300" />
//           {community.members}
//         </div>
//       </div>

//       {/* Glassmorphic Info Container (Bottom) */}
//       <div className="absolute bottom-0 left-0 right-0 z-20 bg-zinc-950/60 backdrop-blur-xl border-t border-white/10 p-4 sm:p-5 flex flex-col justify-end">
//         <div className="flex items-center gap-4 relative">
          
//           {/* Community Logo */}
//           <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden ring-1 ring-white/20 shadow-lg flex-shrink-0 group-hover:scale-105 group-hover:-translate-y-1 transition-transform duration-300 bg-zinc-900">
//             <img 
//               src={community.logoUrl} 
//               alt={`${community.title} logo`} 
//               className="w-full h-full object-cover"
//             />
//           </div>
          
//           {/* Text Information */}
//           <div className="flex-1 pr-10">
//             <h3 className="text-base sm:text-lg font-bold text-white tracking-tight leading-tight line-clamp-1 mb-0.5">
//               {community.title}
//             </h3>
//             <p className="text-xs sm:text-sm text-zinc-300 line-clamp-1">
//               {community.description}
//             </p>
//           </div>

//           {/* Interactive Arrow Cue */}
//           <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300 ease-out">
//             <div className="w-8 h-8 rounded-full bg-zinc-100 text-zinc-950 flex items-center justify-center shadow-lg">
//               <ArrowRight className="w-4 h-4" />
//             </div>
//           </div>
          
//         </div>
//       </div>

//     </div>
//   );
// };

const CommunityCard = ({ community }) => {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950 transition-all duration-300 hover:border-zinc-600 hover:shadow-2xl hover:shadow-black/60 cursor-pointer aspect-[1.58/1]">
      
      {/* Main Cover Image Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src={community.coverUrl} 
          alt={community.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {/* Subtle dark overlay so the image isn't blindingly bright */}
        <div className="absolute inset-0 bg-zinc-950/20 group-hover:bg-zinc-950/10 transition-colors duration-500" />
      </div>

      {/* Floating Member Badge (Top Right) */}
      <div className="absolute top-4 right-4 z-20">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-xs font-semibold text-zinc-200 shadow-lg">
          <Users className="w-3.5 h-3.5 text-zinc-300" />
          {community.members}
        </div>
      </div>

      {/* 
        Fading Frost Background Layer 
        Uses a mask-image to smoothly fade the blur and darkness into the cover image 
      */}
      <div className="absolute bottom-0 left-0 right-0 h-3/5 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent backdrop-blur-md mask-[linear-gradient(to_top,black_45%,transparent)] z-10 pointer-events-none" />

      {/* Info Content Container (Sits on top of the frost layer) */}
      <div className="absolute bottom-0 left-0 right-0 z-20 p-4 sm:p-5 pt-12 flex flex-col justify-end">
        <div className="flex items-center gap-4 relative">
          
          {/* Community Logo */}
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden ring-1 ring-white/20 shadow-lg flex-shrink-0 group-hover:scale-105 group-hover:-translate-y-1 transition-transform duration-300 bg-zinc-900">
            <img 
              src={community.logoUrl} 
              alt={`${community.title} logo`} 
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Text Information */}
          <div className="flex-1 pr-10">
            <h3 className="text-base sm:text-lg font-bold text-white tracking-tight leading-tight line-clamp-1 mb-0.5">
              {community.title}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 line-clamp-1">
              {community.description}
            </p>
          </div>

          {/* Interactive Arrow Cue */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-100  ">
            <div className="w-8 h-8 rounded-full bg-zinc-100 text-zinc-950 flex items-center justify-center shadow-lg">
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
          
        </div>
      </div>

    </div>
  );
};

// ==========================================
// MAIN HUB COMPONENT
// ==========================================
function CommunityHub() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Reusable Sidebar Content
  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-zinc-950 md:bg-transparent">
      <div className="p-4 space-y-1">
        <button className="flex items-center w-full gap-3 px-3 py-2.5 text-sm font-medium rounded-lg bg-zinc-100 text-zinc-950 transition-colors shadow-sm">
          <Compass className="w-4 h-4" />
          Explore All
        </button>
      </div>

      <div className="px-4 py-4 flex-1">
        <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3 px-3">
          My Communities
        </h3>
        <div className="space-y-1">
          {MY_COMMUNITIES.map((comm) => (
            <button key={comm.id} className="flex items-center w-full gap-3 px-3 py-2 text-sm font-medium rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 transition-colors group">
              <div className="w-6 h-6 rounded-md overflow-hidden bg-zinc-800 flex-shrink-0">
                <img src={comm.logo} alt={comm.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
              </div>
              <span className="truncate">{comm.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 mt-auto border-t border-zinc-900/50">
        <button className="flex items-center justify-center w-full gap-2 px-4 py-2.5 text-sm font-bold text-zinc-100 bg-zinc-900 border border-zinc-800 rounded-xl hover:bg-zinc-800 hover:border-zinc-700 active:scale-95 transition-all shadow-sm">
          <Plus className="w-4 h-4" />
          Create Community
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-zinc-800">
      
      {/* TOP NAVIGATION BAR */}
      <nav className="sticky top-0 z-40 flex items-center justify-between px-4 md:px-6 h-16 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 -ml-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-950 font-bold">
              H
            </div>
            <span className="text-xl font-bold tracking-tight text-zinc-100">Hub</span>
          </div>
        </div>

        <div className="flex-1 max-w-xl mx-4 lg:mx-8 hidden sm:block">
          <div className="relative flex items-center w-full group">
            <Search className="absolute left-3 w-4 h-4 text-zinc-500 group-focus-within:text-zinc-300 transition-colors" />
            <input 
              type="text" 
              placeholder="Search communities, topics, or people..." 
              className="w-full py-2 pl-10 pr-4 text-sm bg-zinc-900/50 border border-zinc-800 rounded-full text-zinc-100 placeholder:text-zinc-500 focus:bg-zinc-900 focus:border-zinc-700 focus:ring-2 focus:ring-zinc-800 outline-none transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="md:hidden p-2 text-zinc-400 hover:text-zinc-100 transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center cursor-pointer hover:ring-2 ring-zinc-700 transition-all">
            <span className="text-xs font-bold">AV</span>
          </div>
        </div>
      </nav>

      {/* MOBILE SIDEBAR OVERLAY */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 md:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-72 bg-zinc-950 border-r border-zinc-900 z-50 md:hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-zinc-900">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-950 font-bold">H</div>
                  <span className="text-xl font-bold tracking-tight">Hub</span>
                </div>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto">
                <SidebarContent />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* MAIN LAYOUT */}
      <div className="flex max-w-[1600px] mx-auto min-h-[calc(100vh-64px)]">
        
        {/* DESKTOP SIDEBAR */}
        <aside className="hidden md:block w-64 border-r border-zinc-900 flex-shrink-0 sticky top-16 h-[calc(100vh-64px)] overflow-y-auto">
          <SidebarContent />
        </aside>

        {/* CENTER CONTENT */}
        <main className="flex-1 py-2 px-2 sm:p-6 md:p-8 overflow-x-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8 md:mb-10">
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-100 mb-2">Explore Communities</h1>
              <p className="text-zinc-400 text-sm md:text-base">Discover and join new hubs tailored to your creative and technical interests.</p>
            </div>

            {/* COMMUNITIES GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 lg:gap-6 gap-3">
              {MOCK_COMMUNITIES.map((community) => (
                <CommunityCard key={community.id} community={community} />
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default CommunityHub;


