import React from 'react';
import { Compass, LibraryBig, Bookmark, ChevronDown, X, ImagePlus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = ({ 
  activeTab, setActiveTab, 
  setCategory, 
  isMobileMenuOpen, setIsMobileMenuOpen,
  selectedSidebarId, setSelectedSidebarId,
  myEntries, onEditClick, onDeleteClick 
}) => {
  
  const resetFeed = () => {
    setSelectedSidebarId(null);
    setCategory('all');
    setIsMobileMenuOpen(false);
  };

  return (
<aside className={`
  fixed lg:static inset-y-0 left-0 z-50 lg:z-0 w-72 h-[100dvh] lg:h-full shrink-0
  border-r border-zinc-200/60 dark:border-zinc-800/60 
  bg-white/95 dark:bg-zinc-950/95 backdrop-blur-3xl
  transition-transform duration-400 ease-out
  ${isMobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0 lg:shadow-none'}
  flex flex-col
`}>
      {/* Mobile Header */}
      <div className="flex items-center justify-between p-5 lg:hidden border-b border-zinc-200 dark:border-zinc-800">
        <span className="text-sm font-bold tracking-wide uppercase text-zinc-900 dark:text-zinc-100">Menu</span>
        <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:scale-105 transition-transform">
          <X size={18} />
        </button>
      </div>

      <nav className="p-4 space-y-2 overflow-y-auto [&::-webkit-scrollbar]:hidden flex-1">
        <NavButton 
          active={activeTab === 'explore'} 
          onClick={() => { setActiveTab('explore'); resetFeed(); }} 
          icon={<Compass size={18} />} label="Explore Diaries" 
        />

        <div>
          <button 
            onClick={() => setActiveTab(activeTab === 'my-entries' ? 'explore' : 'my-entries')}
            className={`flex w-full items-center justify-between px-3 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'my-entries' ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white' : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900/50'
            }`}
          >
            <div className="flex items-center gap-3"><LibraryBig size={18} /> My Entries</div>
            <ChevronDown size={14} className={`transition-transform duration-300 ${activeTab === 'my-entries' ? 'rotate-180' : ''}`} />
          </button>
          
          <AnimatePresence>
            {activeTab === 'my-entries' && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }} 
                animate={{ height: 'auto', opacity: 1 }} 
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden ml-4 pl-3 border-l-2 border-zinc-100 dark:border-zinc-800 mt-2 space-y-1"
              >
                {myEntries.map((entry) => (
                  <div 
                    key={entry._id}
                    onClick={() => { setSelectedSidebarId(entry._id); setIsMobileMenuOpen(false); }}
                    className={`group flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
                      selectedSidebarId === entry._id ? 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-900 dark:text-white' : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-900/30'
                    }`}
                  >
                    <span className="truncate text-xs font-medium pr-2">{entry.title}</span>
                    
                    {/* Hover Actions for Desktop / Always visible slightly on mobile */}
                    <div className="flex items-center gap-1 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={(e) => { e.stopPropagation(); onEditClick(entry); }} 
                        className="p-1.5 hover:bg-white dark:hover:bg-zinc-700 rounded-md text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
                      >
                        <ImagePlus size={12} />
                      </button>
                      <button 
                        onClick={(e) => { e.stopPropagation(); onDeleteClick(entry); }} 
                        className="p-1.5 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-md text-zinc-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <NavButton 
          active={activeTab === 'saved'} 
          onClick={() => { setActiveTab('saved'); resetFeed(); }} 
          icon={<Bookmark size={18} />} label="Saved Entries" 
        />
      </nav>
    </aside>
  );
};

const NavButton = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex w-full items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all ${
      active ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white' : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 hover:text-zinc-900 dark:hover:text-zinc-200'
    }`}
  >
    {icon} {label}
  </button>
);

export default Sidebar;