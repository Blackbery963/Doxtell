import React, { useState, useEffect, useMemo } from 'react';
import { X, Search, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Improved mock data generator
const generateMockUsers = (count, prefix) => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `${prefix}_${i}`,
    username: `${prefix}_user${Math.floor(Math.random() * 1000)}`,
    name: `Amazing User ${i + 1}`,
    avatar: `https://ui-avatars.com/api/?name=${prefix}+${i + 1}&background=random&color=fff`,
    isFollowing: Math.random() > 0.4,
  }));
};

export default function ConnectionsModal({ isOpen, onClose, type = 'followers' }) {
  // State for active tab, initializing with the prop passed from parent
  const [activeTab, setActiveTab] = useState(type);
  const [searchQuery, setSearchQuery] = useState('');

  // Generate mock data for both lists only once when component mounts
  const [mockFollowers] = useState(() => generateMockUsers(15, 'fw'));
  const [mockFollowing] = useState(() => generateMockUsers(12, 'fl'));

  // Update active tab if the parent changes the prop
  useEffect(() => {
    if (isOpen) setActiveTab(type);
    setSearchQuery(''); // Reset search on open
  }, [isOpen, type]);

  // Filter users based on active tab and search query
  const displayedUsers = useMemo(() => {
    const activeList = activeTab === 'followers' ? mockFollowers : mockFollowing;
    if (!searchQuery) return activeList;
    
    return activeList.filter(user => 
      user.username.toLowerCase().includes(searchQuery.toLowerCase()) || 
      user.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeTab, searchQuery, mockFollowers, mockFollowing]);

  // Framer motion variants for the staggered list effect
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed font-Quicksand inset-0 z-[100] flex items-center justify-center p-4 sm:p-0">
          {/* Blur Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            transition={{ duration: 0.2 }} 
            className="absolute inset-0 bg-zinc-900/40 dark:bg-black/60 backdrop-blur-md" 
            onClick={onClose} 
          />
          
          {/* Modal Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }} 
            animate={{ opacity: 1, scale: 1, y: 0 }} 
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-md bg-white dark:bg-[#09090b] border border-zinc-200/80 dark:border-zinc-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] sm:max-h-[75vh]"
          >
            {/* Header & Tabs */}
            <div className="pt-6 pb-2 px-4 shrink-0 flex flex-col gap-4">
              <div className="flex justify-between items-center px-2">
                <h3 className="font-bold text-xl text-zinc-900 dark:text-white">
                  Connections
                </h3>
                <button 
                  onClick={onClose} 
                  className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white bg-zinc-100/50 dark:bg-zinc-800/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 p-2 rounded-full transition-all"
                >
                  <X size={20} strokeWidth={2.5} />
                </button>
              </div>

              {/* Animated Segmented Control (Tabs) */}
              <div className="flex relative bg-zinc-100/80 dark:bg-zinc-800/50 p-1 rounded-full">
                {['followers', 'following'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`relative flex-1 py-2 text-sm font-semibold capitalize rounded-full transition-colors z-10 ${
                      activeTab === tab 
                        ? 'text-zinc-900 dark:text-white' 
                        : 'text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300'
                    }`}
                  >
                    {activeTab === tab && (
                      <motion.div
                        layoutId="activeTabIndicator"
                        className="absolute inset-0 bg-white dark:bg-zinc-700 rounded-full shadow-sm border border-zinc-200/50 dark:border-zinc-600/50"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <div className="relative z-20 flex items-center justify-center gap-2">
                      {tab}
                      <span className="text-[11px] px-1 py-0.5 rounded-full bg-zinc-200/50 dark:bg-zinc-800 font-medium">
                        {tab === 'followers' ? mockFollowers.length : mockFollowing.length}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Search Bar */}
              <div className="relative mt-2">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input 
                  type="text"
                  placeholder="Search users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
              </div>
            </div>

            {/* Scrollable User List */}
            <div className="p-2 overflow-y-auto custom-scrollbar flex-1 mb-2">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeTab} // Changing key forces re-animation on tab switch
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                  exit="hidden"
                  className="flex flex-col gap-1"
                >
                  {displayedUsers.length > 0 ? (
                    displayedUsers.map((user) => (
                      <motion.div 
                        key={user.id} 
                        variants={itemVariants}
                        className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors group cursor-pointer"
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="relative">
                            <img 
                              src={user.avatar} 
                              alt={user.username} 
                              className="w-11 h-11 rounded-full object-cover border border-zinc-200 dark:border-zinc-700"
                            />
                            {/* Little online indicator dot just for UI flair */}
                            {Math.random() > 0.7 && (
                              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-[#09090b] rounded-full"></div>
                            )}
                          </div>
                          
                          <div className="flex flex-col text-left">
                            <div className="font-bold text-sm text-zinc-900 dark:text-white tracking-tight flex items-center gap-1">
                              {user.username}
                              {user.isFollowing && <Check size={14} className="text-blue-500" />}
                            </div>
                            <span className="text-xs text-zinc-500 dark:text-zinc-400 truncate max-w-[140px]">
                              {user.name}
                            </span>
                          </div>
                        </div>

                        {/* Smart Follow Button */}
                        <button 
                          className={`group/btn px-4 py-1.5 rounded-xl text-[13px] font-bold transition-all duration-300 ${
                            user.isFollowing 
                              ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-500 w-[95px]' 
                              : 'bg-zinc-900 dark:bg-white text-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 hover:scale-105 active:scale-95 w-[85px]'
                          }`}
                        >
                          {user.isFollowing ? (
                            <>
                              <span className="block group-hover/btn:hidden">Following</span>
                              {/* <span className="hidden group-hover/btn:block">Unfollow</span> */}
                            </>
                          ) : (
                            'Follow'
                          )}
                        </button>
                      </motion.div>
                    ))
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="flex flex-col items-center justify-center py-12 text-center"
                    >
                      <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-4">
                        <Search size={24} className="text-zinc-400" />
                      </div>
                      <p className="text-zinc-900 dark:text-white font-semibold mb-1">No users found</p>
                      <p className="text-sm text-zinc-500">Try searching for a different name.</p>
                    </motion.div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}