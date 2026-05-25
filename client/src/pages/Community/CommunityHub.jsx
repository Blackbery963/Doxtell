import React, { useState } from 'react';
import { Search, Users, Plus, Compass, MoreHorizontal, Menu, X } from 'lucide-react';

// Mock Data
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

function CommunityHub() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-zinc-800">
      
      {/* TOP NAVIGATION BAR */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-4 md:px-6 py-3 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 rounded-lg transition-colors"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-950 font-bold">
              H
            </div>
            <span className="text-xl font-bold tracking-tight text-zinc-100 hidden sm:block">Hub</span>
          </div>
        </div>

        <div className="flex-1 max-w-xl mx-4 lg:mx-8">
          <div className="relative flex items-center w-full">
            <Search className="absolute left-3 w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search communities..." 
              className="w-full py-2 pl-10 pr-4 text-sm bg-zinc-900/50 border border-zinc-800 rounded-full text-zinc-100 placeholder:text-zinc-500 focus:bg-zinc-900 focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 outline-none transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-2.5 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 rounded-full transition-colors bg-zinc-900/30 border border-zinc-800">
            <Users className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* MAIN LAYOUT */}
      <div className="flex max-w-[1600px] mx-auto overflow-hidden">
        
        {/* LEFT SIDEBAR (TOGGLABLE) */}
        <aside 
          className={`transition-all duration-300 ease-in-out border-r border-zinc-900 min-h-[calc(100vh-65px)] overflow-hidden ${
            isSidebarOpen ? "w-64 opacity-100 px-4 py-6" : "w-0 opacity-0 p-0 border-none"
          }`}
        >
          <div className="space-y-6 w-56">
            <div className="space-y-1">
              {/* Active State Mode */}
              <button className="flex items-center w-full gap-3 px-3 py-2.5 text-sm font-medium rounded-lg bg-zinc-800 text-zinc-100 transition-colors shadow-sm">
                <Compass className="w-4 h-4" />
                Explore All
              </button>
            </div>

            <div className="pt-4 border-t border-zinc-900">
              <button className="flex items-center justify-center w-full gap-2 px-4 py-2.5 text-sm font-medium text-zinc-950 bg-zinc-100 rounded-xl hover:bg-white active:scale-95 transition-all shadow-sm">
                <Plus className="w-4 h-4" />
                Create Community
              </button>
            </div>
          </div>
        </aside>

        {/* CENTER CONTENT */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-100 mb-2">Explore Communities</h1>
            <p className="text-zinc-400">Discover and join new hubs tailored to your interests.</p>
          </div>

          {/* COMMUNITIES GRID - WIDE CARD LAYOUT */}
          <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-6">
            {MOCK_COMMUNITIES.map((community) => (
              <div 
                key={community.id} 
                className="group flex flex-col bg-zinc-900/40 rounded-2xl border border-zinc-800 overflow-hidden hover:border-zinc-700 hover:bg-zinc-900/80 transition-all duration-200 aspect-[16/9] sm:aspect-[21/9] lg:aspect-[16/9] relative"
              >
                {/* Background Cover Image (Top half) */}
                <div className="h-[45%] w-full relative overflow-hidden bg-zinc-800">
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/90 to-transparent z-10" />
                  <img 
                    src={community.coverUrl} 
                    alt="Cover" 
                    className="w-full h-full object-cover group-hover:scale-105 group-hover:opacity-80 transition-all duration-700 opacity-60"
                  />
                </div>

                {/* Card Content Container */}
                <div className="px-5 pb-5 flex-1 flex flex-col relative z-20">
                  
                  {/* Logo overlapping the cover */}
                  <div className="flex justify-between items-end -mt-8 mb-3">
                    <div className="w-16 h-16 rounded-xl bg-zinc-950 border-[3px] border-zinc-900 shadow-xl overflow-hidden flex-shrink-0">
                      <img 
                        src={community.logoUrl} 
                        alt={`${community.title} logo`} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <button className="p-1.5 text-zinc-500 hover:text-zinc-100 hover:bg-zinc-800 rounded-lg transition-colors mb-2">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Text Details */}
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-zinc-100 tracking-tight leading-tight mb-1.5">
                      {community.title}
                    </h3>
                    <p className="text-sm text-zinc-400 line-clamp-2 leading-relaxed">
                      {community.description}
                    </p>
                  </div>

                  {/* Footer / Members Info */}
                  <div className="mt-4 pt-4 border-t border-zinc-800/60 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                      <div className="flex items-center justify-center w-6 h-6 rounded-full bg-zinc-800 text-zinc-300">
                        <Users className="w-3 h-3" />
                      </div>
                      {community.members} members
                    </div>
                    <button className="text-xs font-semibold text-zinc-100 bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 rounded-lg transition-colors">
                      View Hub
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default CommunityHub;