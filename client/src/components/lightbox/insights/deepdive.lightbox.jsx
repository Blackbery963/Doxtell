import React, { useEffect, useState, useRef } from 'react';
import { 
  X, Clock, User, Share2, Bookmark, Activity 
} from 'lucide-react';

export default function DeepDiveLightbox({ isOpen, onClose, resource }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setScrollProgress(0);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    const totalScroll = scrollHeight - clientHeight;
    if (totalScroll > 0) setScrollProgress((scrollTop / totalScroll) * 100);
  };

  if (!isOpen || !resource) return null;

  const authorName = typeof resource.author === 'object' 
    ? resource.author?.name || resource.author?.username 
    : resource.author || 'Unknown Author';

  // Safeguard array
  const gallery = resource.galleryImages || [];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-4 md:p-8">
      <div 
        className="absolute inset-0 bg-zinc-900/60 dark:bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full h-full max-w-6xl sm:rounded-[2rem] bg-white dark:bg-zinc-950 shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-300">
        
        {/* Reading Progress */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-zinc-100 dark:bg-zinc-900 z-50">
          <div 
            className="h-full bg-zinc-900 dark:bg-zinc-100 transition-all duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 md:top-6 md:right-6 z-50 p-2.5 bg-white/50 dark:bg-black/50 hover:bg-zinc-200 dark:hover:bg-zinc-800 backdrop-blur-md text-zinc-900 dark:text-white rounded-full transition-all group"
        >
          <X className="w-5 h-5 group-hover:scale-110 transition-transform" />
        </button>

        <div 
          ref={scrollRef}
          onScroll={handleScroll}
          className="overflow-y-auto overflow-x-hidden hide-scrollbar w-full h-full scroll-smooth"
        >
          {/* Header */}
          <div className="max-w-4xl mx-auto px-6 pt-16 pb-12 md:pt-24 md:pb-16 text-center">
            <span className="inline-block px-3 py-1 mb-6 border border-zinc-200 dark:border-zinc-800 rounded-full text-xs font-bold tracking-widest uppercase text-zinc-500 dark:text-zinc-400">
              {resource.type || 'Deep Dive'}
            </span>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 mb-6 leading-[1.1]">
              {resource.title}
            </h1>
            <p className="text-lg md:text-2xl text-zinc-500 dark:text-zinc-400 font-medium max-w-2xl mx-auto leading-relaxed">
              {resource.summary}
            </p>
          </div>

          {/* Hero Image */}
          <div className="w-full px-4 md:px-8 max-w-6xl mx-auto mb-16">
            <div className="w-full aspect-video md:h-[60vh] rounded-2xl md:rounded-[2.5rem] overflow-hidden relative border border-zinc-200 dark:border-zinc-800">
              <img 
                src={resource.coverImage?.url || resource.coverImage} 
                alt={resource.title} 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content Layout */}
          <div className="max-w-5xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-12 gap-12">
            
            {/* Sidebar Metadata */}
            <div className="hidden md:block md:col-span-3">
              <div className="sticky top-12 space-y-8">
                <div className="space-y-4 pb-6 border-b border-zinc-200 dark:border-zinc-800">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">Author</p>
                    <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100 font-medium">
                      <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                        <User className="w-4 h-4" />
                      </div>
                      {authorName}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">Read Time</p>
                    <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300 text-sm">
                      <Clock className="w-4 h-4" />
                      {resource.readTime}
                    </div>
                  </div>
                  {/* Tags mapping (if any exist) */}
                  {resource.tags && resource.tags.length > 0 && (
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2 mt-4">Tags</p>
                      <div className="flex flex-wrap gap-1.5">
                        {resource.tags.map(tag => (
                          <span key={tag} className="px-2 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 text-[10px] font-medium rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Main Article Content */}
            <div className="md:col-span-8 md:col-start-5 prose prose-lg dark:prose-invert prose-zinc max-w-none">
              
              {/* Mobile Meta */}
              <div className="md:hidden flex flex-wrap items-center gap-4 py-4 mb-8 border-y border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <User className="w-4 h-4 text-zinc-400" /> {authorName}
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-500">
                  <Clock className="w-4 h-4" /> {resource.readTime}
                </div>
              </div>

              {/* REAL CONTENT RENDERING */}
              <div className="whitespace-pre-wrap font-serif text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
                {resource.content}
              </div>

              {/* DYNAMIC GALLERY */}
              {gallery.length > 0 && (
                <div className="not-prose my-16 pt-8 border-t border-zinc-200 dark:border-zinc-800">
                  <div className="flex items-center gap-2 mb-6">
                    <Activity className="w-5 h-5 text-zinc-400" />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-500">Visual Evidence & Gallery</h3>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[150px] md:auto-rows-[200px]">
                    {gallery.map((imgUrl, index) => (
                      <div 
                        key={index} 
                        className={`rounded-2xl overflow-hidden group relative border border-zinc-200 dark:border-zinc-800
                          ${index === 0 && gallery.length > 2 ? 'col-span-2 row-span-2' : ''}
                        `}
                      >
                        <img 
                          src={imgUrl?.url} 
                          alt={`Gallery asset ${index + 1}`} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}