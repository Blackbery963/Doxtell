
/**
 * Step2Visual.jsx
 * ----------------------------------------------------------------
 * PURPOSE:
 * Second step of the Create Resource wizard — handles all visual
 * media uploads for the resource being created.
 *
 * RESPONSIBLE FOR:
 *  - Cover image upload, preview, change, and removal
 *  - Content gallery: upload up to 6 images, preview grid,
 *    per-image removal, and an "add more" tile when under the limit
 *
 * PROPS:
 *  resourceType                          - used only for helper copy text
 *  coverImage, handleImageUpload,
 *  setCoverImage, fileInputRef           - cover image state + handlers
 *  galleryImages, handleGalleryUpload,
 *  removeGalleryImage, galleryInputRef   - gallery state + handlers
 *
 * NOTE: All file state (objectURLs, arrays) is owned by the parent
 * (CreateInsight.jsx). This component only renders UI and triggers
 * the handlers passed down via props.
 * ----------------------------------------------------------------
 */

import React from 'react';
import { ImagePlus, Plus, X, Sparkles } from 'lucide-react';

export default function Step2Visual({
  resourceType,
  coverImage,
  setCoverImage,
  handleImageUpload,
  fileInputRef,
  galleryImages,
  handleGalleryUpload,
  removeGalleryImage,
  galleryInputRef,
}) {
  return (
    <div className="animate-in fade-in slide-in-from-right-8 duration-500 space-y-8">

      {/* Cover Image */}
      <div>
        <label className="block text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-3">
          Cover Image
        </label>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleImageUpload}
          accept="image/*"
          className="hidden"
        />
        {coverImage ? (
          <div className="relative w-full h-[220px] rounded-2xl overflow-hidden group
            border border-zinc-200 dark:border-zinc-800">
            <img src={coverImage.preview} alt="Cover" className="w-full h-full object-cover" />
            {/* Hover overlay */}
            <div className="absolute inset-0
              bg-black/0 group-hover:bg-black/50
              backdrop-blur-0 group-hover:backdrop-blur-sm
              flex items-center justify-center gap-3
              opacity-0 group-hover:opacity-100
              transition-all duration-300">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 text-xs font-semibold text-white bg-black/60 rounded-lg
                  border border-white/20 hover:bg-black/80 transition-colors backdrop-blur-sm">
                Change
              </button>
              <button
                onClick={() =>
                  URL.revokeObjectURL(coverImage.preview),
                   setCoverImage(null)}
                className="p-2 text-red-400 bg-black/60 rounded-lg
                  border border-white/20 hover:bg-black/80 transition-colors backdrop-blur-sm">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full h-[180px] flex flex-col items-center justify-center gap-3 rounded-2xl
              border-2 border-dashed
              border-zinc-300 dark:border-zinc-800
              hover:border-zinc-400 dark:hover:border-zinc-600
              bg-zinc-50 dark:bg-zinc-900/20
              hover:bg-zinc-100 dark:hover:bg-zinc-900/40
              text-zinc-400 dark:text-zinc-500
              hover:text-zinc-600 dark:hover:text-zinc-300
              transition-all"
          >
            <div className="w-12 h-12 rounded-full
              bg-white dark:bg-zinc-900
              border border-zinc-200 dark:border-zinc-800
              flex items-center justify-center">
              <ImagePlus className="w-5 h-5" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium">Upload cover image</p>
              <p className="text-xs opacity-60 mt-0.5">Recommended: 1600 × 840px</p>
            </div>
          </button>
        )}
      </div>

      {/* Gallery */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
            Content Gallery
            <span className="ml-1.5 font-normal normal-case tracking-normal text-zinc-400 dark:text-zinc-600">
              ({galleryImages.length}/6 images)
            </span>
          </label>
          {galleryImages.length < 6 && (
            <button
              onClick={() => galleryInputRef.current?.click()}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium
                text-zinc-600 dark:text-zinc-400
                bg-zinc-100 dark:bg-zinc-900
                border border-zinc-200 dark:border-zinc-800
                rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800
                hover:text-zinc-900 dark:hover:text-zinc-100
                transition-all"
            >
              <Plus className="w-3.5 h-3.5" /> Add Images
            </button>
          )}
        </div>
        <input
          type="file"
          ref={galleryInputRef}
          onChange={handleGalleryUpload}
          accept="image/*"
          multiple
          className="hidden"
        />

        {galleryImages.length === 0 ? (
          <button
            onClick={() => galleryInputRef.current?.click()}
            className="w-full h-40 flex flex-col items-center justify-center gap-3 rounded-2xl
              border-2 border-dashed
              border-zinc-300 dark:border-zinc-800
              hover:border-zinc-400 dark:hover:border-zinc-600
              bg-zinc-50 dark:bg-zinc-900/20
              hover:bg-zinc-100 dark:hover:bg-zinc-900/40
              text-zinc-400 dark:text-zinc-500
              hover:text-zinc-600 dark:hover:text-zinc-300
              transition-all"
          >
            <Sparkles className="w-6 h-6 opacity-50" />
            <div className="text-center">
              <p className="text-sm font-medium">Add up to 6 gallery images</p>
              <p className="text-xs opacity-60 mt-0.5">Help readers visualize your content</p>
            </div>
          </button>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            {galleryImages.map((img, index) => (
              <div
                key={img.id}
                className="relative aspect-video rounded-xl overflow-hidden group
                  border border-zinc-200 dark:border-zinc-800"
              >
                <img
                  src={img.url}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Image number badge */}
                <div className="absolute top-1.5 left-1.5 w-5 h-5 rounded-full
                  bg-black/60 backdrop-blur-sm
                  flex items-center justify-center
                  text-[10px] font-bold text-white">
                  {index + 1}
                </div>
                {/* Remove button */}
                <button
                  onClick={() => removeGalleryImage(img.id)}
                  className="absolute top-1.5 right-1.5
                    p-1 rounded-full
                    bg-black/60 backdrop-blur-sm
                    text-white/80 hover:text-white
                    opacity-0 group-hover:opacity-100
                    transition-all"
                >
                  <X className="w-3 h-3" />
                </button>
                {/* Bottom gradient + filename */}
                <div className="absolute bottom-0 inset-x-0
                  bg-gradient-to-t from-black/70 to-transparent
                  py-2 px-2
                  opacity-0 group-hover:opacity-100
                  transition-opacity">
                  <p className="text-[9px] text-white/70 truncate">{img.name}</p>
                </div>
              </div>
            ))}

            {/* Add more slot */}
            {galleryImages.length < 6 && (
              <button
                onClick={() => galleryInputRef.current?.click()}
                className="aspect-video rounded-xl flex flex-col items-center justify-center
                  border-2 border-dashed
                  border-zinc-300 dark:border-zinc-800
                  hover:border-zinc-400 dark:hover:border-zinc-600
                  bg-zinc-50 dark:bg-zinc-900/20
                  hover:bg-zinc-100 dark:hover:bg-zinc-900/40
                  text-zinc-400 dark:text-zinc-600
                  hover:text-zinc-600 dark:hover:text-zinc-400
                  transition-all gap-1"
              >
                <Plus className="w-4 h-4" />
                <span className="text-[10px] font-medium">Add more</span>
              </button>
            )}
          </div>
        )}
        <p className="mt-2 text-xs text-zinc-400 dark:text-zinc-600">
          Gallery images help readers visualize your {resourceType === 'Deep Dive' ? 'research and findings' : 'step-by-step process'}.
        </p>
      </div>

    </div>
  );
}