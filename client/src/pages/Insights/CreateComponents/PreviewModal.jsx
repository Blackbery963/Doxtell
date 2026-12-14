import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Loader2 } from 'lucide-react';

export default function PreviewModal({
  isOpen,
  onClose,
  onPublish,
  isPublishing,
  resourceType,
  title,
  summary,
  readTime,
  mainContent,
  steps,
  coverImage,
  galleryImages,
  tags,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Frosted Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-zinc-950/60 backdrop-blur-md"
          />

          {/* Glass Reader Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[86vh] flex flex-col
              rounded-3xl overflow-hidden
              bg-white/95 dark:bg-zinc-950/90 backdrop-blur-2xl
              border border-zinc-200/80 dark:border-zinc-800/80
              shadow-2xl"
          >
            {/* Modal Top Bar */}
            <div
              className="flex items-center justify-between px-5 py-3.5
              border-b border-zinc-200/70 dark:border-zinc-800/70
              bg-zinc-50/70 dark:bg-zinc-900/50"
            >
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Reader Preview
              </span>

              <div className="flex items-center gap-2">
                {/* <button
                  type="button"
                  onClick={onPublish}
                  disabled={isPublishing}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold
                    bg-zinc-900 dark:bg-zinc-100
                    text-white dark:text-zinc-950
                    hover:bg-zinc-800 dark:hover:bg-white
                    transition-colors disabled:opacity-50"
                >
                  {isPublishing ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" />
                  )}
                  <span>{isPublishing ? 'Publishing...' : 'Publish'}</span>
                </button> */}
                <button
                  type="button"
                  onClick={onPublish}
                  disabled={isPublishing}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold
                    bg-[#5C1A24] dark:bg-[#822637]
                    text-white
                    hover:bg-[#4a1520] dark:hover:bg-[#962d40]
                    shadow-sm shadow-[#5C1A24]/20
                    transition-all active:scale-95
                    disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isPublishing ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" />
                  )}
                  <span>{isPublishing ? 'Publishing...' : 'Publish'}</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-white
                    hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Article Content */}
            <div className="overflow-y-auto">
              {coverImage && (
                <div className="relative aspect-[16/9] max-h-64 w-full overflow-hidden">
                  <img
                    src={coverImage.preview}
                    alt="Cover preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute bottom-4 left-6 flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-white text-zinc-950 text-[10px] font-bold uppercase tracking-wider">
                      {resourceType}
                    </span>
                    {readTime && (
                      <span className="text-xs text-white/85 font-medium">
                        {readTime}
                      </span>
                    )}
                  </div>
                </div>
              )}

              <div className="p-6 sm:p-8">
                {!coverImage && (
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className="px-2.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-[10px] font-bold uppercase tracking-wider">
                      {resourceType}
                    </span>
                    {readTime && (
                      <span className="text-xs text-zinc-400 dark:text-zinc-500">
                        {readTime}
                      </span>
                    )}
                  </div>
                )}

                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 leading-tight">
                  {title?.trim() || 'Untitled'}
                </h2>

                {resourceType === 'Deep Dive' && summary?.trim() && (
                  <p className="mt-3 text-sm sm:text-base text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {summary}
                  </p>
                )}

                <div className="my-6 border-t border-zinc-100 dark:border-zinc-800/80" />

                {resourceType === 'Deep Dive' ? (
                  <p className="whitespace-pre-wrap text-sm sm:text-[15px] leading-[1.8] text-zinc-700 dark:text-zinc-300">
                    {mainContent?.trim() || 'No content provided yet...'}
                  </p>
                ) : (
                  <div className="space-y-5">
                    {steps.map((step, idx) => (
                      <div key={step.id || idx} className="flex gap-3.5">
                        <span
                          className="w-6 h-6 shrink-0 rounded-full mt-0.5
                          bg-zinc-100 dark:bg-zinc-800
                          text-[11px] font-bold text-zinc-700 dark:text-zinc-300
                          flex items-center justify-center tabular-nums"
                        >
                          {idx + 1}
                        </span>
                        <div>
                          <h3 className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-100">
                            {step.title?.trim() || `Step ${idx + 1}`}
                          </h3>
                          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed whitespace-pre-wrap">
                            {step.content?.trim() || 'No description provided.'}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {galleryImages.length > 0 && (
                  <div className="mt-7 grid grid-cols-3 gap-2">
                    {galleryImages.map((img, idx) => (
                      <div
                        key={img.id}
                        className="aspect-video rounded-lg overflow-hidden border border-zinc-200/80 dark:border-zinc-800"
                      >
                        <img
                          src={img.url}
                          alt={`Gallery ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {tags.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-0.5 rounded-md
                          bg-zinc-100 dark:bg-zinc-800/80
                          text-zinc-500 dark:text-zinc-400"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}