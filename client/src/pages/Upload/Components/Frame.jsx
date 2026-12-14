/**
 * FILE: Frame.jsx
 * PURPOSE: The signature element of the Upload page. Renders any image/video
 * as a framed piece with a mat board and an inset bevel, so the upload
 * feels like hanging work on a gallery wall instead of filling a form.
 * Used by MediaStep (large view) and DetailsStep (live preview).
 */
import React from 'react';
import { getFilterStyle, FILTER_PRESETS } from './constants';

export const ui = { fontFamily: "'Quicksand', sans-serif" };
export const serif = { fontFamily: "'Playfair Display', serif" };

const Frame = ({ file, aspect = 'aspect-[4/5]', fit = 'object-contain', className = '', children }) => (
  <div
    className={`relative rounded-3xl bg-white dark:bg-zinc-900 p-[clamp(10px,2.4vw,22px)]
      shadow-[0_0_0_1px_rgba(0,0,0,0.07),0_1px_0_rgba(255,255,255,0.8)_inset,0_40px_60px_-36px_rgba(0,0,0,0.45)]
      dark:shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_40px_60px_-36px_rgba(0,0,0,0.9)] ${className}`}
  >
    {/* the nail the frame hangs from */}
    <span className="absolute -top-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />

    <div
      className={`relative w-full rounded-3xl ${aspect} overflow-hidden bg-zinc-100 dark:bg-zinc-800
        shadow-[inset_0_2px_8px_rgba(0,0,0,0.28)] ring-1 ring-black/10 dark:ring-white/10`}
    >
      {file ? (
        file.type === 'video' ? (
          <video
            key={file.id}
            src={file.url}
            muted
            loop
            playsInline
            autoPlay
            className={`w-full h-full ${fit} bg-black`}
            style={{ filter: getFilterStyle(file.edits?.filters || FILTER_PRESETS.normal) }}
          />
        ) : (
          <img key={file.id} src={file.url} alt="" className={`w-full h-full ${fit}`} />
        )
      ) : null}
      {children}
    </div>
  </div>
);

export default Frame;