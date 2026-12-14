import React from 'react';
import { MapPin } from 'lucide-react';

const PreviewCreateJnl = ({
  cover, title, today, isTravel, location, weather, emotion, images, content, tags
}) => {
  return (
    <article className="mx-auto max-w-2xl w-full animate-in fade-in duration-300">
      {cover && (
        <img src={cover.url} alt="" className="mb-6 aspect-video w-full rounded-2xl object-cover shadow-sm border border-zinc-100 dark:border-zinc-800" />
      )}
      
      <h1 className="font-serif text-3xl sm:text-4xl font-bold leading-tight tracking-tight break-words">
        {title || 'Untitled'}
      </h1>
      
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-zinc-500 uppercase tracking-wide">
        <span>{today}</span>
        {isTravel && location && (
          <span className="inline-flex items-center gap-1 break-words">
            <MapPin size={12} className="shrink-0"/> 
            <span className="line-clamp-1">{location}</span>
          </span>
        )}
        {isTravel && weather && <span>{weather}</span>}
        {emotion && <span>{emotion}</span>}
      </div>
      
      {images.length > 1 && (
        <div className="mt-8 flex gap-3 overflow-x-auto pb-4 snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {images.slice(1).map((i) => (
            <img key={i.id} src={i.url} alt="" className="h-28 w-28 sm:h-32 sm:w-32 shrink-0 rounded-xl object-cover snap-center border border-zinc-200 dark:border-zinc-800" />
          ))}
        </div>
      )}
      
      <div className="mt-8 whitespace-pre-wrap font-serif text-lg leading-relaxed text-zinc-800 dark:text-zinc-200 break-words">
        {content}
      </div>
      
      {tags.length > 0 && (
        <div className="mt-10 flex flex-wrap gap-2 pt-6 border-t border-zinc-200 dark:border-zinc-800">
          {tags.map((t) => (
            <span key={t} className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400 break-all">
              #{t}
            </span>
          ))}
        </div>
      )}
    </article>
  );
};

export default PreviewCreateJnl;