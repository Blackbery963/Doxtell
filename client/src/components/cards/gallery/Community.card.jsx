import React, { useState } from "react";
import { Plus, Check } from "lucide-react";
import { motion } from "framer-motion";

const CommunityCard = ({ item }) => {
  const [joined, setJoined] = useState(false);

  return (
    <div className="flex flex-col rounded-2xl p-5 bg-zinc-900 text-white dark:bg-zinc-950 border border-zinc-800 relative overflow-hidden group">
      {/* Decorative background circle */}
      <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full border-[10px] border-emerald-900/30 group-hover:border-emerald-500/20 transition-colors duration-500" />
      
      <div className="flex items-center gap-1.5 text-xs text-zinc-400">
        <span className="relative flex w-2 h-2">
          <span className="animate-ping absolute inset-0 rounded-full bg-emerald-500/50" />
          <span className="relative w-2 h-2 rounded-full bg-emerald-500" />
        </span>
        {item.live || "0"} online now
      </div>
      
      <div className="mt-5 mb-6 relative z-10">
        <h3 className="font-serif text-2xl leading-tight text-zinc-100">{item.title}</h3>
        <p className="text-sm text-zinc-400 mt-2 leading-relaxed line-clamp-2">{item.blurb}</p>
      </div>
      
      <div className="flex items-center justify-between pt-4 border-t border-zinc-800 relative z-10">
        <div className="flex items-center">
          {item.people?.slice(0, 3).map((p, i) => (
            <span key={i} className="w-7 h-7 -ml-2 first:ml-0 rounded-full bg-zinc-800 border-2 border-zinc-900 text-[9px] font-semibold grid place-items-center uppercase" style={{ zIndex: 9 - i }}>
              {p}
            </span>
          ))}
          <span className="ml-3 text-[11px] text-zinc-400">{item.author}</span>
        </div>
        
        <motion.button 
          whileTap={{ scale: 0.95 }}
          onClick={() => setJoined(!joined)} 
          className={`text-xs font-semibold px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${joined ? 'bg-emerald-900/50 text-emerald-400 border border-emerald-800/50' : 'bg-zinc-100 text-zinc-900 hover:bg-emerald-500 hover:text-white border border-transparent'}`}
        >
          {joined ? <><Check size={14} /> Joined</> : <><Plus size={14} /> Join</>}
        </motion.button>
      </div>
    </div>
  );
};

export default CommunityCard;