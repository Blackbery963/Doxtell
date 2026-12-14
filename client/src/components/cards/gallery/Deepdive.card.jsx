import React from "react";
import { BookOpen, Clock3 } from "lucide-react";

const DeepdiveCard = ({ item }) => {
  return (
    <div className="flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors group">
      <div className="h-1.5 w-full bg-gradient-to-r from-teal-500 to-emerald-500" />
      <div className="p-5">
        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400 mb-3">
          <BookOpen size={12} /> {item.subType || "Playbook"}
        </div>
        <h3 className="font-serif text-xl text-zinc-900 dark:text-zinc-100 leading-snug group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
          {item.title}
        </h3>
        <p className="text-sm text-zinc-500 mt-2 mb-6 leading-relaxed line-clamp-3">
          {item.blurb}
        </p>
        <div className="flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-800 text-xs text-zinc-500 font-medium">
          <span className="flex items-center gap-2">
             <div className="w-5 h-5 rounded-full bg-zinc-200 dark:bg-zinc-800" />
             {item.author}
          </span>
          <span className="flex items-center gap-1"><Clock3 size={14} />{item.time || "5 min read"}</span>
        </div>
      </div>
    </div>
  );
};

export default DeepdiveCard;