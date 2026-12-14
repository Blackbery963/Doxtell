import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutGrid, Search, X, Check, ChevronLeft } from "lucide-react";
import { Card, SectionHeader } from "./SharedUI";
import { toast } from "sonner";

const interestCategories = {
  Painting: ["Oil","Acrylic","Watercolor","Gouache","Ink","Encaustic"],
  Drawing: ["Charcoal","Graphite","Pastel","Colored Pencil","Sketch"],
  Digital: ["3D Modeling","Vector","Pixel Art","VFX","Generative"],
  Photo: ["Portrait","Landscape","Street","Analog","Macro","Aerial"],
  Design: ["Graphic","UI/UX","Product","Fashion","Typography"],
  Craft: ["Ceramics","Textiles","Woodworking","Sculpture"],
};

export default function InterestsStep({ selectedInterests, toggleInterest, clearInterests, onNext, onBack }) {
  const [activeTab, setActiveTab] = useState("Painting");
  const [search, setSearch] = useState("");
  const filteredTags = (interestCategories[activeTab] || []).filter(t => t.toLowerCase().includes(search.toLowerCase()));

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
      <Card className="p-4 sm:p-5">
        <SectionHeader icon={LayoutGrid} title="Art Interests" desc="Select topics to personalize your feed" />

        {/* Tab Pills */}
        <div className="flex overflow-x-auto no-scrollbar gap-2 pb-2 mb-4 snap-x">
          {Object.keys(interestCategories).map((cat) => (
            <button
              key={cat} onClick={() => { setActiveTab(cat); setSearch(""); }}
              className={`snap-start whitespace-nowrap px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
                activeTab === cat 
                  ? "bg-rose-800 text-white shadow-sm" 
                  : "bg-gray-100 dark:bg-white/[0.04] text-gray-600 dark:text-white/50 hover:bg-gray-200 dark:hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative mb-5">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={`Search in ${activeTab}…`}
            className="w-full bg-white dark:bg-white/[0.02] border border-gray-200 dark:border-white/10 rounded-xl pl-9 pr-9 py-2.5 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:border-rose-800/50 focus:ring-2 focus:ring-rose-800/10 transition-all shadow-sm"
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"><X size={14} /></button>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          <AnimatePresence>
            {filteredTags.map((tag) => {
              const on = selectedInterests.includes(tag);
              return (
                <motion.button
                  key={tag} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.15 }} 
                  onClick={() => toggleInterest(tag)} type="button"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition-all duration-200 ${
                    on ? "bg-rose-800 border-rose-800 text-white shadow-sm shadow-rose-800/20" : "bg-white dark:bg-white/[0.02] border-gray-200 dark:border-white/10 text-gray-600 dark:text-white/60 hover:border-rose-300 dark:hover:border-rose-800/50 hover:text-rose-800 dark:hover:text-rose-400"
                  }`}
                >
                  {on && <Check size={12} strokeWidth={3} />}
                  {tag}
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Selected Tags Display */}
        <AnimatePresence>
          {selectedInterests.length > 0 && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-6 pt-4 border-t border-gray-100 dark:border-white/5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-rose-800 dark:text-rose-400">Selected ({selectedInterests.length})</span>
                <button onClick={() => { clearInterests(); toast.success("All interests cleared"); }} className="text-xs text-gray-500 hover:text-red-500 font-bold transition-colors">Clear all</button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedInterests.map((tag) => (
                  <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 bg-zinc-100 dark:bg-white/10 text-zinc-800 dark:text-white text-[11px] font-bold rounded-md border border-gray-200 dark:border-white/10">
                    {tag}
                    <button onClick={() => toggleInterest(tag)} type="button" className="text-gray-400 hover:text-red-500 transition-colors"><X size={12} strokeWidth={3}/></button>
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3 pt-2">
        <button onClick={onBack} className="w-full sm:w-auto flex justify-center items-center gap-2 px-6 py-2.5 text-sm font-bold text-gray-600 dark:text-white/60 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 rounded-xl transition-colors">
          <ChevronLeft size={16} /> Back
        </button>
        <button onClick={onNext} className="w-full sm:w-auto flex justify-center items-center gap-2 px-6 py-2.5 bg-rose-900 hover:bg-rose-950 text-white text-sm font-bold rounded-xl transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
          Next <ChevronLeft size={16} className="rotate-180" />
        </button>
      </div>
    </motion.div>
  );
}