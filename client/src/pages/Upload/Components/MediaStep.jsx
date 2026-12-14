
/**
 * FILE: MediaStep.jsx
 * PURPOSE: Step 1 of the upload flow. An empty frame on the wall that accepts
 * dropped or selected files; once filled, a framed viewer with a filmstrip
 * for choosing, editing, re-ordering (set cover) and removing media.
 */


import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Crop, Scissors, Star, Play, ImagePlus } from 'lucide-react';
import { getFilterStyle, FILTER_PRESETS } from './constants';

const MediaStep = ({ files, fileInputRef, handleFileSelect, addFiles, removeFile, openEditor, setCover }) => {
  const [activeId, setActiveId] = useState(null);
  const [dragging, setDragging] = useState(false);

  // Fallback to first file if activeId is null or removed
  const active = files.find((f) => f.id === activeId) || files[0];
  const isCover = active && active.id === files[0].id;

  const dropProps = {
    onDragOver: (e) => { e.preventDefault(); setDragging(true); },
    onDragLeave: () => setDragging(false),
    onDrop: (e) => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files); },
  };

  return (
    <div {...dropProps} className="w-full max-w-md mx-auto">
      {files.length === 0 ? (
        /* --- EMPTY STATE: Minimal & Organic --- */
        <motion.button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          whileTap={{ scale: 0.98 }}
          className={`relative w-full aspect-[4/5] sm:aspect-[5/4] rounded-[2rem] flex flex-col items-center justify-center text-center p-8 transition-all duration-500 overflow-hidden group
            ${dragging 
              ? 'bg-blue-500/10 dark:bg-blue-500/20 border-2 border-blue-500 shadow-inner' 
              : 'bg-zinc-50 dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600'
            }`}
        >
          {/* Subtle background glow effect on hover/drag */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent dark:via-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <motion.div
            animate={{ y: dragging ? -10 : 0, scale: dragging ? 1.1 : 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-colors shadow-sm
              ${dragging ? 'bg-blue-500 text-white shadow-blue-500/30' : 'bg-white dark:bg-zinc-800 text-zinc-400 dark:text-zinc-500'}`}
          >
            <ImagePlus size={28} strokeWidth={1.5} />
          </motion.div>
          <p className="text-xl font-medium tracking-tight text-zinc-800 dark:text-zinc-100 mb-2">
            {dragging ? 'Drop to add media' : 'Start your gallery'}
          </p>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-[200px]">
            Drag & drop images or videos here, or tap to browse.
          </p>
        </motion.button>
      ) : (
        /* --- POPULATED STATE: Modern Stage & Dock --- */
        <div className="space-y-6 flex flex-col items-center">
          
          {/* Main Stage */}
          <div className="relative w-full aspect-[4/5] sm:aspect-[5/4] rounded-[2rem] overflow-hidden bg-zinc-100 dark:bg-zinc-900 shadow-xl ring-1 ring-black/5 dark:ring-white/10">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 1.05, filter: 'blur(4px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.95, filter: 'blur(4px)' }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="absolute inset-0"
              >
                {active.type === 'video' ? (
                  <video 
                    src={active.url} 
                    autoPlay 
                    muted 
                    loop 
                    className="w-full h-full object-cover" 
                    style={{ filter: getFilterStyle(active.edits?.filters || FILTER_PRESETS.normal) }} 
                  />
                ) : (
                  <img 
                    src={active.url} 
                    alt="Active media" 
                    className="w-full h-full object-cover" 
                    style={{ filter: getFilterStyle(active.edits?.filters || FILTER_PRESETS.normal) }} 
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {/* Top Left Cover Badge */}
            {isCover && (
              <div className="absolute top-4 left-4 backdrop-blur-md bg-black/40 text-white/90 px-3 py-1 rounded-full text-xs font-medium tracking-wide flex items-center gap-1.5 shadow-sm">
                <Star size={12} className="fill-current" /> Cover
              </div>
            )}

            {/* Floating Action Dock (Glassmorphism) */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-1 p-1.5 rounded-2xl backdrop-blur-xl bg-white/70 dark:bg-black/60 shadow-lg ring-1 ring-black/5 dark:ring-white/10">
              <DockButton 
                icon={active.type === 'video' ? Scissors : Crop} 
                label="Edit" 
                onClick={() => openEditor(active)} 
              />
              {!isCover && (
                <DockButton 
                  icon={Star} 
                  label="Cover" 
                  onClick={() => setCover(active.id)} 
                />
              )}
              <div className="w-px h-5 mx-1 bg-black/10 dark:bg-white/10" />
              <DockButton 
                icon={Trash2} 
                label="Remove" 
                danger 
                onClick={() => removeFile(active.id)} 
              />
            </div>
          </div>

          {/* Minimal Filmstrip */}
          <div className="flex items-center gap-2.5 overflow-x-auto py-2 px-4 scrollbar-hide max-w-full justify-center w-full">
            <AnimatePresence initial={false}>
              {files.map((file) => {
                const selected = file.id === active.id;
                return (
                  <motion.button
                    layout
                    key={file.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    onClick={() => setActiveId(file.id)}
                    className={`relative flex-shrink-0 w-12 h-12 rounded-xl overflow-hidden transition-all duration-300
                      ${selected 
                        ? 'ring-2 ring-zinc-900 dark:ring-white scale-110 shadow-md' 
                        : 'ring-1 ring-black/5 dark:ring-white/10 opacity-60 hover:opacity-100 hover:scale-105'}`}
                  >
                    {file.type === 'video' ? (
                      <>
                        <video src={file.url} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                          <Play size={14} className="text-white fill-current drop-shadow-sm" />
                        </div>
                      </>
                    ) : (
                      <img src={file.url} alt="" className="w-full h-full object-cover" />
                    )}
                  </motion.button>
                );
              })}
            </AnimatePresence>
            
            {/* Add More Button inside the filmstrip */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex-shrink-0 w-12 h-12 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all"
            >
              <Plus size={18} />
            </button>
          </div>
        </div>
      )}
      
      {/* Hidden File Input */}
      <input ref={fileInputRef} type="file" multiple accept="image/*,video/*" className="hidden" onChange={handleFileSelect} />
    </div>
  );
};

// --- Helper Component for the Dock Buttons ---
const DockButton = ({ icon: Icon, label, danger, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors
      ${danger 
        ? 'text-red-600 hover:bg-red-500/10 dark:text-red-400' 
        : 'text-zinc-700 hover:bg-black/5 dark:text-zinc-200 dark:hover:bg-white/10'}`}
  >
    <Icon size={15} />
    <span className="sr-only sm:not-sr-only sm:text-xs">{label}</span>
  </button>
);

export default MediaStep;