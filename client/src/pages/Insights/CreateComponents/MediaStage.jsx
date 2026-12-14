import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ImagePlus, Plus, X, Star } from 'lucide-react';

export default function MediaStage({
  mediaItems,
  activeCoverId,
  onSelectCover,
  onRemoveMedia,
  onAddFiles,
  onInputChange,
  mediaInputRef,
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [viewedId, setViewedId] = useState(activeCoverId);

  useEffect(() => {
    if (!mediaItems.length) {
      setViewedId(null);
      return;
    }
    const exists = mediaItems.some((item) => item.id === inspectedIdFallback(viewedId));
    if (!exists) {
      setViewedId(activeCoverId || mediaItems[0].id);
    }
  }, [mediaItems, activeCoverId, viewedId]);

  const inspectedIdFallback = (id) => id;

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.length) {
      onAddFiles(e.dataTransfer.files);
    }
  };

  // Keep active cover first in thumbnail strip
  const orderedMedia = [...mediaItems].sort((a, b) => {
    if (a.id === activeCoverId) return -1;
    if (b.id === activeCoverId) return 1;
    return 0;
  });

  const currentItem =
    orderedMedia.find((item) => item.id === viewedId) || orderedMedia[0] || null;
  const isCurrentCover = currentItem?.id === activeCoverId;

  return (
    <div className="space-y-3">
      {/* Subtle Top Label */}
      <div className="flex items-center justify-between px-0.5">
        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          Cover & Visuals
        </span>
        <span className="text-[11px] text-zinc-400 dark:text-zinc-500 tabular-nums">
          {mediaItems.length} / 7
        </span>
      </div>

      <input
        type="file"
        ref={mediaInputRef}
        onChange={onInputChange}
        accept="image/*"
        multiple
        className="hidden"
      />

      {/* Main Glassy Frame (Clean 4:3 Rectangular / Near-Square Stage) */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`rounded-2xl overflow-hidden transition-all
          bg-white/75 dark:bg-zinc-900/45 backdrop-blur-xl
          border ${
            isDragging
              ? 'border-zinc-900 dark:border-zinc-100 ring-2 ring-zinc-900/10 dark:ring-white/10'
              : 'border-zinc-200/80 dark:border-zinc-800/80'
          }`}
      >
        {!currentItem ? (
          <button
            type="button"
            onClick={() => mediaInputRef.current?.click()}
            className="w-full aspect-[4/3] flex flex-col items-center justify-center gap-2.5 p-6 text-center
              text-zinc-500 dark:text-zinc-400
              hover:text-zinc-900 dark:hover:text-zinc-100
              hover:bg-zinc-100/50 dark:hover:bg-zinc-900/60 transition-all group"
          >
            <div
              className="w-11 h-11 rounded-2xl
              bg-zinc-100 dark:bg-zinc-800/80
              border border-zinc-200/80 dark:border-zinc-700/70
              flex items-center justify-center
              group-hover:scale-105 transition-transform"
            >
              <ImagePlus className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                Add cover & gallery images
              </p>
              <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
                Drop files here or click to browse (up to 7)
              </p>
            </div>
          </button>
        ) : (
          <div>
            {/* Primary Rectangular Viewport */}
            <div className="relative aspect-[4/3] w-full bg-zinc-950 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentItem.id}
                  src={currentItem.url}
                  alt="Selected visual"
                  initial={{ opacity: 0.35, scale: 1.01 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.35 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />

              {/* Top-left Cover Indicator / Action */}
              <div className="absolute top-3 left-3 flex items-center gap-2">
                {isCurrentCover ? (
                  <div
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg
                    bg-white/95 text-zinc-950
                    text-[10px] font-bold uppercase tracking-wider shadow-xs"
                  >
                    <Star className="w-3 h-3 fill-current" />
                    Cover
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelectCover(currentItem.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg
                      bg-black/65 hover:bg-black/85 backdrop-blur-md
                      border border-white/20 text-white
                      text-[10px] font-semibold tracking-wide transition-colors"
                  >
                    <Star className="w-2.5 h-2.5" />
                    Set as Cover
                  </button>
                )}
              </div>

              {/* Top-right Remove */}
              <button
                type="button"
                onClick={() => onRemoveMedia(currentItem.id)}
                aria-label="Remove image"
                className="absolute top-3 right-3 p-1.5 rounded-lg
                  bg-black/60 hover:bg-black/85 backdrop-blur-md
                  border border-white/15 text-white/85 hover:text-white transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              {/* Bottom Filename */}
              {currentItem.name && (
                <p className="absolute bottom-2.5 left-3.5 right-3.5 text-[11px] text-white/75 truncate">
                  {currentItem.name}
                </p>
              )}
            </div>

            {/* Thumbnail Strip Directly Below */}
            <div
              className="p-3 bg-zinc-100/70 dark:bg-zinc-950/70
              border-t border-zinc-200/80 dark:border-zinc-800/80
              grid grid-cols-4 gap-2"
            >
              {orderedMedia.map((item, idx) => {
                const isCover = item.id === activeCoverId;
                const isSelected = item.id === currentItem.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setViewedId(item.id)}
                    className={`relative aspect-square rounded-lg overflow-hidden transition-all
                      ${
                        isSelected
                          ? 'opacity-100 ring-2 ring-zinc-900 dark:ring-zinc-100'
                          : 'opacity-65 hover:opacity-100 border border-zinc-200/80 dark:border-zinc-800'
                      }`}
                  >
                    <img
                      src={item.url}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    {isCover && (
                      <span
                        className="absolute bottom-1 left-1 px-1 rounded
                        bg-zinc-950/85 text-white
                        text-[8px] font-bold uppercase tracking-wider"
                      >
                        Cover
                      </span>
                    )}
                  </button>
                );
              })}

              {mediaItems.length < 7 && (
                <button
                  type="button"
                  onClick={() => mediaInputRef.current?.click()}
                  aria-label="Add more images"
                  className="aspect-square rounded-lg
                    border border-dashed border-zinc-300 dark:border-zinc-800
                    hover:border-zinc-400 dark:hover:border-zinc-600
                    bg-white/60 dark:bg-zinc-900/40
                    flex flex-col items-center justify-center gap-0.5
                    text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span className="text-[10px] font-medium">Add</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}