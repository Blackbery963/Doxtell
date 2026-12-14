import React from "react";
import { Cloud, MapPin, Calendar, TrendingUp } from "lucide-react";

const OthersCard = ({ item }) => {
  // Weather Variant
  if (item.type === "weather") {
    return (
      <div className="rounded-2xl p-5 bg-gradient-to-br from-sky-50 to-zinc-50 dark:from-sky-950/20 dark:to-zinc-900 border border-sky-100 dark:border-sky-900/30 flex flex-col justify-between">
        <div className="flex items-center justify-between text-sky-600 dark:text-sky-400 mb-4">
          <Cloud size={20} />
          <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"><MapPin size={12} />{item.city}</span>
        </div>
        <div>
          <div className="font-serif text-5xl text-sky-950 dark:text-sky-100">{item.temp}</div>
          <p className="text-sm text-sky-700/80 dark:text-sky-300/80 mt-2 leading-relaxed">{item.condition}</p>
        </div>
      </div>
    );
  }

  // History Variant
  if (item.type === "history") {
    return (
      <div className="rounded-2xl p-5 bg-amber-50/50 dark:bg-amber-950/10 border border-amber-200/50 dark:border-amber-900/30 flex flex-col justify-between relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-5 transform translate-x-2 -translate-y-2 group-hover:scale-110 transition-transform duration-700 text-amber-900 dark:text-amber-500">
          <Calendar size={100} />
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-amber-500 uppercase tracking-wider mb-4">
          <Calendar size={14} /> On this day
        </div>
        <div className="relative z-10">
          <div className="font-serif text-3xl text-amber-900 dark:text-amber-100">{item.year}</div>
          <p className="text-sm text-amber-800/80 dark:text-amber-200/80 mt-2 leading-relaxed">{item.event}</p>
        </div>
      </div>
    );
  }

  // Fallback / Insight Variant
  return (
    <div className="rounded-2xl p-5 bg-zinc-100 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 flex flex-col justify-between">
      <div className="flex items-center gap-2 text-xs font-bold text-zinc-500 uppercase tracking-wider mb-5">
        <TrendingUp size={14} /> {item.title || "Insight"}
      </div>
      <div>
        <div className="font-serif text-4xl text-zinc-900 dark:text-white leading-none">{item.value}</div>
        <div className="text-xs font-medium mt-2 text-zinc-500">{item.delta}</div>
      </div>
    </div>
  );
};

export default OthersCard;