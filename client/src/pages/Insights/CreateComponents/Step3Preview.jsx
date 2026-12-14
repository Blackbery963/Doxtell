/**
 * Step3Preview.jsx
 * ----------------------------------------------------------------
 * PURPOSE:
 * Third and final step of the Create Resource wizard — renders a
 * read-only preview of the resource exactly as it will appear to
 * readers, built from all the data collected in Steps 1 & 2.
 *
 * RESPONSIBLE FOR:
 *  - Cover image hero (or empty-state placeholder) with type badge
 *  - Title + Deep Dive contributor byline
 *  - Body rendering:
 *      • Deep Dive  -> formatted research text
 *      • Playbook   -> numbered step list
 *  - Gallery image grid preview
 *  - Tag chip list
 *
 * PROPS:
 *  resourceType, title, contributors, mainContent,
 *  steps, coverImage, galleryImages, tags
 *
 * NOTE: This is a purely presentational component — no handlers,
 * no local state. It only reads from the values the parent
 * (CreateInsight.jsx) has collected across Steps 1 & 2.
 * ----------------------------------------------------------------
 */

import React from 'react';

export default function Step3Preview({
  resourceType,
  title,
  contributors,
  mainContent,
  steps,
  coverImage,
  galleryImages,
  tags,
}) {
  return (
    <div className="animate-in fade-in slide-in-from-right-8 duration-500">

      <div className="flex items-center justify-between mb-6 pb-5
        border-b border-zinc-200 dark:border-zinc-800/60">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Review & Publish</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            How your {resourceType.toLowerCase()} will appear to readers.
          </p>
        </div>
      </div>

      {/* Preview Card */}
      <div className="border border-zinc-200 dark:border-zinc-800
        bg-white dark:bg-zinc-950
        rounded-2xl overflow-hidden shadow-lg dark:shadow-black/40">

        {/* Cover */}
        {coverImage ? (
          <div className="relative w-full h-56 sm:h-72">
            <img src={coverImage.preview} alt="Cover" className="w-full h-full object-cover" />
            {/* Strong readable gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            {/* Type badge over cover */}
            <div className="absolute bottom-5 left-6 flex gap-2">
              <span className="px-3 py-1
                bg-white dark:bg-zinc-100
                text-zinc-950
                text-[10px] font-bold uppercase tracking-wider rounded-md shadow-md">
                {resourceType}
              </span>
            </div>
          </div>
        ) : (
          <div className="w-full h-32
            bg-zinc-100 dark:bg-zinc-900
            border-b border-zinc-200 dark:border-zinc-800
            flex items-center justify-center">
            <span className="text-xs text-zinc-400 dark:text-zinc-600">No cover image</span>
          </div>
        )}

        <div className="p-6 sm:p-8">
          {!coverImage && (
            <span className="inline-block mb-4 px-3 py-1
              bg-zinc-100 dark:bg-zinc-800
              text-zinc-700 dark:text-zinc-300
              text-[10px] font-bold uppercase tracking-wider rounded-md">
              {resourceType}
            </span>
          )}

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl font-bold
            text-zinc-900 dark:text-zinc-100
            leading-tight mb-3">
            {title || "Untitled Document"}
          </h1>

          {resourceType === 'Deep Dive' && contributors && (
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6 pb-6
              border-b border-zinc-100 dark:border-zinc-800/60">
              By {contributors}
            </p>
          )}

          {/* Body */}
          <div className="mt-4">
            {resourceType === 'Deep Dive' ? (
              <p className="whitespace-pre-wrap leading-relaxed text-sm
                text-zinc-700 dark:text-zinc-300">
                {mainContent || "No content provided yet..."}
              </p>
            ) : (
              <div className="space-y-6">
                {steps.map((step, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-7 h-7 shrink-0 rounded-full
                      bg-zinc-100 dark:bg-zinc-800
                      border border-zinc-200 dark:border-zinc-700
                      flex items-center justify-center
                      text-xs font-bold text-zinc-700 dark:text-zinc-300">
                      {idx + 1}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 mb-1.5">
                        {step.title || "Untitled Step"}
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {step.content || "No description provided."}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Gallery preview */}
          {galleryImages.length > 0 && (
            <div className="mt-8">
              <p className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-3">
                Gallery
              </p>
              <div className="grid grid-cols-3 gap-2">
                {galleryImages.map((img, idx) => (
                  <div key={img.id} className="aspect-video rounded-lg overflow-hidden
                    border border-zinc-200 dark:border-zinc-800">
                    <img
                      src={img.url}
                      alt={`Gallery ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          {tags.length > 0 && (
            <div className="mt-8 pt-5 border-t border-zinc-100 dark:border-zinc-800/60 flex gap-2 flex-wrap">
              {tags.map(tag => (
                <span key={tag} className="text-xs font-medium px-2.5 py-1
                  text-zinc-500 dark:text-zinc-500
                  bg-zinc-100 dark:bg-zinc-900
                  rounded-md">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

