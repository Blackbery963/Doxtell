// /**
//  * FILE: DetailsStep.jsx
//  * PURPOSE: Step 2 of the upload flow. Handles metadata collection like 
//  * title, description, smart tags, pricing, and stock.
//  */
// import React from 'react';
// import { Tag, X, Plus, Package, Store, TagIcon, IndianRupee } from 'lucide-react'; // Removed Trophy, added Package for stock
// import { MAX_TAGS, SUGGESTED_TAGS } from './constants';

// const DetailsStep = ({ formData, setFormData, tagInput, setTagInput, handleAddTag, handleRemoveTag, handleTagInputKeyDown }) => {
//   return (
//     <div className="animate-in fade-in slide-in-from-right-8 duration-500 max-w-2xl mx-auto space-y-10">
      
//       {/* Title Input */}
//       <div className="group relative pt-4">
//         <input
//           type="text" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})}
//           placeholder="Untitled Masterpiece"
//           className="w-full text-2xl font-serif bg-transparent border-0 border-b border-zinc-300 dark:border-zinc-700 focus:border-zinc-900 dark:focus:border-zinc-100 focus:ring-0 px-0 py-2 placeholder:text-zinc-300 dark:placeholder:text-zinc-600 text-zinc-900 dark:text-zinc-100 transition-all outline-none"
//         />
//         <label className="block text-xs text-zinc-400 mt-2 opacity-0 group-hover:opacity-100 transition-opacity absolute -top-1 left-0">Give your work a name *</label>
//       </div>

//       {/* Description Input */}
//       <div>
//         <textarea
//           value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}
//           placeholder="What is the story behind this piece? (Optional)" rows={3}
//           className="w-full bg-transparent outline-none border-none p-0 text-lg text-zinc-600 dark:text-zinc-300 placeholder:text-zinc-300 dark:placeholder:text-zinc-600 resize-none leading-relaxed"
//         />
//       </div>

//       {/* Tags Section */}
//       <div>
//         <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-4 flex justify-between items-center">
//           <div className='flex items-center justify-center gap-2'><TagIcon size={18}/><span> Tags & Categories</span>
//            </div>
//           <span className="font-normal lowercase tracking-normal">{formData.tags.length}/{MAX_TAGS}</span>
//         </label>
        
//         {formData.tags.length > 0 && (
//           <div className="flex flex-wrap gap-2 mb-3">
//             {formData.tags.map(tag => (
//               <div>
//               <span key={tag} className="animate-in zoom-in duration-200 flex items-center gap-1 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-3 py-1.5 rounded-full text-sm font-medium">
//                 #{tag}
//               </span>
//               <button onClick={() => handleRemoveTag(tag)} className="hover:text-red-400 transition-colors ml-"><X size={10} /></button>
//               </div>
//             ))}
//           </div>
//         )}

//         <div className="relative">
//           <input
//             type="text" value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={handleTagInputKeyDown}
//             placeholder={formData.tags.length < MAX_TAGS ? "Add a tag and press Enter or Comma..." : "Tag limit reached"}
//             disabled={formData.tags.length >= MAX_TAGS}
//             className="w-full bg-transparent border border-zinc-300 dark:border-zinc-700 rounded-lg px-4 py-3 text-sm focus:border-zinc-900 dark:focus:border-zinc-100 text-zinc-900 dark:text-zinc-100 transition-all outline-none disabled:opacity-50 disabled:cursor-not-allowed placeholder:text-zinc-400"
//           />
//           {tagInput.trim() && (
//             <button onClick={() => handleAddTag(tagInput)} className="absolute right-3 top-1/2 -translate-y-1/2 text-xs bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-3 py-1.5 rounded-md font-medium">Add</button>
//           )}
//         </div>

//         {/* Suggested Tags */}
//         <div className="mt-4 flex flex-wrap items-center gap-2">
//           <span className="text-xs text-zinc-400 mr-1">Suggestions:</span>
//           {SUGGESTED_TAGS.filter(t => !formData.tags.includes(t)).slice(0, 6).map((tag) => (
//             <button key={tag} onClick={() => handleAddTag(tag)} className="text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 border border-zinc-200 dark:border-zinc-800 rounded-full px-3 py-1.5 transition-colors bg-zinc-50 dark:bg-zinc-900/50 flex items-center gap-1">
//               <Plus size={12} /> {tag}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Pricing & Stock Section */}
//       <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800">
        
//         {/* Toggle For Sale */}
//         <div className="flex items-center justify-between">
//           <div className="flex items-center gap-2">
//              <Store size={18} className="text-zinc-400" />
//              <span className="text-zinc-700 dark:text-zinc-300 font-medium">For Sale?</span>
//           </div>
//           <div onClick={() => setFormData({...formData, isForSale: !formData.isForSale})} className={`w-10 h-5 rounded-full p-0.5 cursor-pointer transition-colors ${formData.isForSale ? 'bg-zinc-900 dark:bg-zinc-100' : 'bg-zinc-200 dark:bg-zinc-700'}`}>
//             <div className={`w-4 h-4 bg-white dark:bg-zinc-900 rounded-full shadow-sm transition-transform ${formData.isForSale ? 'translate-x-5' : 'translate-x-0'}`} />
//           </div>
//         </div>

//         {/* Price and Stock Inputs (Visible only if For Sale is true) */}
//         {formData.isForSale && (
//           <div className="mt-6 flex flex-col sm:flex-row gap-8 animate-in slide-in-from-top-2">
            
//             {/* Price Input */}
//             <div className="flex-1">
//               <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2 flex items-center gap-1"><IndianRupee size={14}/>Price</label>
//               <div className="flex items-baseline gap-1">
//                 {/* <span className="text-2xl text-zinc-400 font-light"><IndianRupee/></span> */}
//                 <input 
//                   type="number" 
//                   min="0"
//                   value={formData.price} 
//                   onChange={(e) => setFormData({...formData, price: e.target.value})} 
//                   placeholder="0" 
//                   className="w-full bg-transparent outline-none scrollbar-hidden border-none p-0 text-3xl font-light focus:ring-0 text-zinc-900 dark:text-white placeholder:text-zinc-200" 
//                 />
//               </div>
//             </div>

//             {/* Stock Input */}
//             <div className="flex-1">
//               <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2  flex items-center gap-1">
//                 <Package size={14} /> Available Stock
//               </label>
//               <div className="flex items-baseline gap-1">
//                 <input 
//                   type="number" 
//                   min="1"
//                   value={formData.stock || ''} 
//                   onChange={(e) => setFormData({...formData, stock: e.target.value})} 
//                   placeholder="1" 
//                   className="w-full bg-transparent outline-none border-none p-0 text-3xl font-light focus:ring-0 text-zinc-900 dark:text-white placeholder:text-zinc-200" 
//                 />
//               </div>
//             </div>

//           </div>
//         )}
//       </div>
      
//     </div>
//   );
// };

// export default DetailsStep;

/**
 * FILE: DetailsStep.jsx
 * PURPOSE: Step 2 of the upload flow. A split layout: the framed cover with a
 * live "wall label" (updates as you type) on the left, the metadata form on
 * the right — title, story, tags, and sale details (price + stock).
 */
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, IndianRupee } from 'lucide-react';
import Frame, { ui, serif } from './Frame';
import { MAX_TAGS, SUGGESTED_TAGS } from './constants';

const label = 'text-[12.5px] font-semibold text-zinc-500 dark:text-zinc-400';

const DetailsStep = ({ files, formData, setFormData, tagInput, setTagInput, handleAddTag, handleRemoveTag, handleTagInputKeyDown }) => {
  const set = (patch) => setFormData((p) => ({ ...p, ...patch }));
  const priceNum = Number(formData.price);

  return (
    <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 md:gap-14 items-start">
      {/* ── Left: framed cover + live label ── */}
      <div className="md:sticky md:top-28 max-w-sm w-full mx-auto md:max-w-none">
        <Frame file={files[0]} aspect="aspect-[4/5]" fit="object-cover" />

        <div className="mx-auto mt-6 w-[88%] border-l border-zinc-300 dark:border-zinc-700 pl-4 min-h-[88px]">
          <p
            className={`text-[19px] leading-tight break-words ${formData.title.trim() ? 'text-zinc-900 dark:text-zinc-100 font-semibold' : 'text-zinc-300 dark:text-zinc-600 italic'}`}
            style={serif}
          >
            {formData.title.trim() || 'Untitled'}
          </p>
          {formData.description.trim() && (
            <p className="text-[12.5px] italic text-zinc-500 dark:text-zinc-400 mt-1.5 line-clamp-3 leading-relaxed" style={serif}>
              {formData.description}
            </p>
          )}
          {formData.tags.length > 0 && (
            <p className="text-[11.5px] text-zinc-400 dark:text-zinc-500 mt-2 break-words" style={ui}>
              {formData.tags.map((t) => `#${t}`).join('  ')}
            </p>
          )}
          <p className="text-[12.5px] font-semibold text-zinc-700 dark:text-zinc-300 mt-2 flex items-center" style={ui}>
            {formData.isForSale && priceNum > 0 ? (
              <>
                <IndianRupee size={12} strokeWidth={2.4} />
                {priceNum.toLocaleString('en-IN')}
                <span className="font-medium text-zinc-400 ml-2">{formData.stock || 1} available</span>
              </>
            ) : (
              <span className="font-medium text-zinc-400">Not for sale</span>
            )}
          </p>
        </div>
      </div>

      {/* ── Right: form ── */}
      <div className="space-y-9">
        {/* Title */}
        <div>
          <label htmlFor="title" className={label} style={ui}>Title</label>
          <input
            id="title"
            type="text"
            value={formData.title}
            onChange={(e) => set({ title: e.target.value })}
            placeholder="Give your work a name"
            maxLength={100}
            className="w-full mt-1 text-[30px] bg-transparent border-0 border-b border-zinc-300 dark:border-zinc-700 focus:border-zinc-900 dark:focus:border-zinc-100 focus:ring-0 px-0 py-2 placeholder:text-zinc-300 dark:placeholder:text-zinc-700 text-zinc-900 dark:text-zinc-100 transition-colors outline-none"
            style={serif}
          />
        </div>

        {/* Story */}
        <div>
          <label htmlFor="story" className={label} style={ui}>Story <span className="font-normal text-zinc-400">(optional)</span></label>
          <textarea
            id="story"
            value={formData.description}
            onChange={(e) => set({ description: e.target.value })}
            placeholder="What was on your mind while making this?"
            rows={3}
            className="w-full mt-1 bg-transparent outline-none border-0 border-b border-zinc-200 dark:border-zinc-800 focus:border-zinc-900 dark:focus:border-zinc-100 focus:ring-0 px-0 py-2 text-[16px] italic text-zinc-600 dark:text-zinc-300 placeholder:text-zinc-300 dark:placeholder:text-zinc-700 resize-none leading-relaxed transition-colors"
            style={serif}
          />
        </div>

        {/* Tags */}
        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="tags" className={label} style={ui}>Tags</label>
            <span className="text-[12px] text-zinc-400" style={ui}>{formData.tags.length}/{MAX_TAGS}</span>
          </div>

          <div className="mt-2 flex flex-wrap gap-2 min-h-[8px]">
            <AnimatePresence initial={false}>
              {formData.tags.map((tag) => (
                <motion.div
                  layout
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex items-center flex-row gap-1.5 pl-3 pr-1.5 py-1 rounded-full text-[13px] font-medium bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900"
                  style={ui}
                >
                  #{tag}
                  <button onClick={() => handleRemoveTag(tag)} aria-label={`Remove ${tag}`} className="w-5 h-5 rounded-full flex items-center justify-center hover:bg-white/20 dark:hover:bg-black/10 transition-colors">
                    <X size={11} />
                  </button>
                </motion.div>

              ))}

            </AnimatePresence>
          </div>

          <div className="relative mt-3">
            <input
              id="tags"
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagInputKeyDown}
              disabled={formData.tags.length >= MAX_TAGS}
              placeholder={formData.tags.length < MAX_TAGS ? 'Type a tag, then press Enter or comma' : 'Tag limit reached'}
              className="w-full bg-transparent border border-zinc-300 dark:border-zinc-700 rounded-xl px-4 py-3 text-[14px] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-zinc-900 dark:focus:border-zinc-100 transition-colors outline-none disabled:opacity-50 disabled:cursor-not-allowed"
              style={ui}
            />
            {tagInput.trim() && (
              <button onClick={() => handleAddTag(tagInput)} className="absolute right-2 top-1/2 -translate-y-1/2 text-[12px] font-semibold bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-3 py-1.5 rounded-lg" style={ui}>
                Add
              </button>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {SUGGESTED_TAGS.filter((t) => !formData.tags.includes(t)).slice(0, 6).map((tag) => (
              <button
                key={tag}
                onClick={() => handleAddTag(tag)}
                disabled={formData.tags.length >= MAX_TAGS}
                className="flex items-center gap-1 text-[12px] text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 border border-dashed border-zinc-300 dark:border-zinc-700 rounded-full px-3 py-1.5 transition-colors disabled:opacity-40"
                style={ui}
              >
                <Plus size={11} /> {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Sale */}
        <div>
          <span className={label} style={ui}>Availability</span>
          <div className="mt-2 relative grid grid-cols-2 p-1 rounded-full bg-zinc-200/60 dark:bg-zinc-800/70 max-w-xs">
            {[{ v: false, t: 'Display only' }, { v: true, t: 'For sale' }].map((o) => {
              const on = formData.isForSale === o.v;
              return (
                <button key={o.t} onClick={() => set({ isForSale: o.v })} className="relative z-10 py-2 text-[13px] font-semibold" style={ui}>
                  {on && (
                    <motion.span
                      layoutId="sale-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-zinc-900 dark:bg-zinc-100"
                    />
                  )}
                  <span className={`relative ${on ? 'text-white dark:text-zinc-900' : 'text-zinc-500 dark:text-zinc-400'}`}>{o.t}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence initial={false}>
            {formData.isForSale && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
                className="overflow-hidden"
              >
                <div className="pt-6 grid grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="price" className={label} style={ui}>Price</label>
                    <div className="flex items-center gap-1 border-b border-zinc-300 dark:border-zinc-700 focus-within:border-zinc-900 dark:focus-within:border-zinc-100 transition-colors">
                      <IndianRupee size={20} strokeWidth={1.6} className="text-zinc-400" />
                      <input
                        id="price" type="number" min="0" value={formData.price}
                        onChange={(e) => set({ price: e.target.value })}
                        placeholder="0"
                        className="w-full bg-transparent outline-none border-none focus:ring-0 p-0 py-2 text-3xl font-light text-zinc-900 dark:text-white placeholder:text-zinc-300 dark:placeholder:text-zinc-700"
                        style={serif}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="stock" className={label} style={ui}>Available stock</label>
                    <div className="border-b border-zinc-300 dark:border-zinc-700 focus-within:border-zinc-900 dark:focus-within:border-zinc-100 transition-colors">
                      <input
                        id="stock" type="number" min="1" value={formData.stock || ''}
                        onChange={(e) => set({ stock: e.target.value })}
                        placeholder="1"
                        className="w-full bg-transparent outline-none border-none focus:ring-0 p-0 py-2 text-3xl font-light text-zinc-900 dark:text-white placeholder:text-zinc-300 dark:placeholder:text-zinc-700"
                        style={serif}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default DetailsStep;