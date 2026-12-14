import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Calendar, Link2, Globe } from 'lucide-react'; // Swapped Rss for Globe (usually better for websites)

// Helper to clean up URLs (removes https:// and www.)
const formatUrl = (url) => {
  if (!url) return '';
  try {
    return new URL(url).hostname.replace('www.', '');
  } catch {
    return url;
  }
};

// Unified InfoRow for both static text and clickable links
const InfoRow = ({ icon: Icon, text, href }) => {
  const content = (
    <>
      <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center shrink-0 transition-colors">
        <Icon size={16} className="text-zinc-500 dark:text-zinc-400" />
      </div>
      <span className="truncate font-medium">{text}</span>
    </>
  );

  if (href) {
    return (
      <a 
        href={href} 
        target="_blank" 
        rel="noreferrer" 
        className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group"
      >
        <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 flex items-center justify-center shrink-0 transition-colors">
          <Icon size={16} className="text-zinc-500 dark:text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
        </div>
        <span className="truncate font-medium group-hover:underline">{text}</span>
      </a>
    );
  }

  return (
    <div className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
      {content}
    </div>
  );
};

export default function ProfileAboutModal({ isOpen, onClose, user, socialLinks = [] }) {
  // Filter out empty social links
  const activeSocials = socialLinks.filter(item => item?.url);
  const hasWebLinks = user?.portfolio || user?.website;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-0 font-Quicksand">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-zinc-900/40 dark:bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }} 
            animate={{ opacity: 1, scale: 1, y: 0 }} 
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-sm bg-white dark:bg-[#09090b] border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[85vh]"
          >
            {/* Header - Fixed at top */}
            <div className="flex justify-between items-center px-6 py-4 shrink-0">
              <h3 className="font-bold text-lg text-zinc-900 dark:text-white">More Information</h3>
              <button 
                onClick={onClose} 
                className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white bg-zinc-100/50 dark:bg-zinc-800/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 p-2 rounded-full transition-all"
              >
                <X size={18} strokeWidth={2.5} />
              </button>
            </div>
            
            {/* Scrollable Body */}
            <div className="p-4 space-y-5 overflow-y-auto no-scrollbar">
              
              {/* Group 1: Basic Info */}
              <div className="bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl p-4 space-y-4 border border-zinc-100 dark:border-zinc-800/50">
                <InfoRow icon={MapPin} text={user?.location || "Location not specified"} />
                <InfoRow 
                  icon={Calendar} 
                  text={`Joined ${user?.createdAt ? new Date(user.createdAt).getFullYear() : 'recently'}`} 
                />
              </div>

              {/* Group 2: Web Links (Only renders if they exist) */}
              {hasWebLinks && (
                <div className="bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl p-4 space-y-4 border border-zinc-100 dark:border-zinc-800/50">
                  {user?.portfolio && (
                    <InfoRow 
                      icon={Link2} 
                      text={formatUrl(user.portfolio)} 
                      href={user.portfolio} 
                    />
                  )}
                  {user?.website && (
                    <InfoRow 
                      icon={Globe} 
                      text={formatUrl(user.website)} 
                      href={user.website} 
                    />
                  )}
                </div>
              )}

              {/* Group 3: Socials (Only renders if active socials exist) */}
              {activeSocials.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3 px-1">
                    Connect
                  </h3>
                  <div className="flex items-center justify-around flex-wrap">
                    {activeSocials.map((item, index) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={index}
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          title={item.name}
                          className="p-3 rounded-full bg-zinc-50 dark:bg-zinc-900/80 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/50 transition-all hover:scale-105 active:scale-95 group"
                        >
                          <Icon size={18} className="text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
              
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}