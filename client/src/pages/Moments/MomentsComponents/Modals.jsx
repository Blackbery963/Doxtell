import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Edit3, MapPin, Cloud, Smile, AlignLeft, Hash } from 'lucide-react';

export const DeleteModal = ({ isOpen, onClose, onConfirm, entry }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose} className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-2xl flex flex-col items-center text-center"
        >
          <div className="w-12 h-12 rounded-full bg-red-50 dark:bg-red-950/30 flex items-center justify-center mb-4">
            <Trash2 className="text-red-500 w-6 h-6" />
          </div>
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Delete Entry?</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
            Are you sure you want to delete <span className="font-medium text-zinc-900 dark:text-zinc-300">"{entry?.title}"</span>? This action cannot be undone.
          </p>
          <div className="flex w-full gap-3">
            <button onClick={onClose} className="flex-1 py-2.5 rounded-xl font-medium text-sm bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors">
              Cancel
            </button>
            <button onClick={onConfirm} className="flex-1 py-2.5 rounded-xl font-medium text-sm bg-red-500 hover:bg-red-600 text-white transition-colors shadow-lg shadow-red-500/20">
              Delete
            </button>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

export const EditBottomSheet = ({ isOpen, onClose, entry, onSave }) => {
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    weather: '',
    vibe: '',
    description: '',
    tags: []
  });

  const [tagInput, setTagInput] = useState('');

  // Sync state when entry changes
  useEffect(() => {
    if (entry && isOpen) {
      setFormData({
        title: entry.title || '',
        location: entry.location || '',
        weather: entry.weather || '',
        vibe: entry.vibe || '',
        description: entry.description || '',
        tags: entry.tags || []
      });
      setTagInput('');
    }
  }, [entry, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTagKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const newTag = tagInput.trim().replace(/^#/, '');
      if (newTag && !formData.tags.includes(newTag)) {
        setFormData(prev => ({ ...prev, tags: [...prev.tags, newTag] }));
        setTagInput('');
      }
    } else if (e.key === 'Backspace' && !tagInput && formData.tags.length > 0) {
      setFormData(prev => ({ ...prev, tags: prev.tags.slice(0, -1) }));
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData(prev => ({ ...prev, tags: prev.tags.filter(t => t !== tagToRemove) }));
  };

  const handleSaveChanges = () => {
    if (onSave) {
      onSave({ ...entry, ...formData });
    }
    onClose();
  };

  const isTravelLog = entry?.diaryType === 'Travel_Log';

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex flex-col justify-end">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} className="absolute inset-0 bg-zinc-950/40 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-2xl mx-auto bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-t-3xl lg:rounded-3xl p-6 lg:p-8 lg:mb-[5%] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] h-[90vh] lg:h-[75vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6 shrink-0">
              <div>
                <h3 className="text-xl font-serif font-medium text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Edit3 size={20} className="text-zinc-400" /> Edit Entry
                </h3>
                <p className="text-xs text-zinc-500 mt-1">Making changes to your moment</p>
              </div>
              <button onClick={onClose} className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Form Content */}
            <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden flex flex-col gap-6 pb-4">
               
               {/* Title Field */}
               <div>
                  <input 
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Entry Title"
                    className="w-full bg-transparent font-serif text-3xl font-bold leading-tight tracking-tight outline-none placeholder:text-zinc-300 dark:placeholder:text-zinc-700 text-zinc-900 dark:text-zinc-100"
                  />
               </div>

               {/* Meta Data Grid */}
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 {/* Only show Location and Weather if it's a travel log */}
                 {isTravelLog && (
                   <>
                     <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 focus-within:border-zinc-400 dark:focus-within:border-zinc-600 transition-colors">
                       <MapPin size={16} className="text-zinc-400 shrink-0" />
                       <input 
                         name="location"
                         value={formData.location}
                         onChange={handleChange}
                         placeholder="Location"
                         className="bg-transparent text-sm w-full outline-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
                       />
                     </div>

                     <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 focus-within:border-zinc-400 dark:focus-within:border-zinc-600 transition-colors">
                       <Cloud size={16} className="text-zinc-400 shrink-0" />
                       <input 
                         name="weather"
                         value={formData.weather}
                         onChange={handleChange}
                         placeholder="Weather"
                         className="bg-transparent text-sm w-full outline-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
                       />
                     </div>
                   </>
                 )}

                 <div className={`flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 focus-within:border-zinc-400 dark:focus-within:border-zinc-600 transition-colors ${!isTravelLog ? 'sm:col-span-2' : ''}`}>
                   <Smile size={16} className="text-zinc-400 shrink-0" />
                   <input 
                     name="vibe"
                     value={formData.vibe}
                     onChange={handleChange}
                     placeholder="Vibe / Emotion"
                     className="bg-transparent text-sm w-full outline-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
                   />
                 </div>
               </div>

               {/* Rich Text Editor / Description */}
               <div className="flex flex-col flex-1 min-h-[250px] rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 p-4 focus-within:border-zinc-400 dark:focus-within:border-zinc-600 transition-colors">
                 <div className="flex items-center gap-2 mb-3 text-zinc-500">
                   <AlignLeft size={16} />
                   <span className="text-xs font-semibold uppercase tracking-wider">Story</span>
                 </div>
                 <textarea
                   name="description"
                   value={formData.description}
                   onChange={handleChange}
                   placeholder="Write your thoughts..."
                   className="w-full flex-1 resize-none bg-transparent font-serif text-base leading-relaxed outline-none text-zinc-800 dark:text-zinc-200 placeholder:text-zinc-400"
                 />
               </div>

               {/* Tags */}
               <div className="flex flex-wrap items-center gap-2 px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 focus-within:border-zinc-400 dark:focus-within:border-zinc-600 transition-colors">
                 <Hash size={16} className="text-zinc-400 shrink-0" />
                 {formData.tags.map(tag => (
                   <div key={tag} className="inline-flex items-center gap-1.5 rounded-md bg-zinc-200/60 dark:bg-zinc-800 px-2.5 py-1 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                     {tag}
                     <button type="button" onClick={() => removeTag(tag)} className="opacity-60 hover:opacity-100">
                       <X size={12} />
                     </button>
                   </div>
                 ))}
                 <input
                   value={tagInput}
                   onChange={(e) => setTagInput(e.target.value)}
                   onKeyDown={handleTagKeyDown}
                   placeholder={formData.tags.length === 0 ? "Add tags (press Enter)..." : "Add more..."}
                   className="flex-1 min-w-[120px] bg-transparent text-sm outline-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
                 />
               </div>
            </div>

            {/* Footer / Save Button */}
            <div className="pt-4 mt-auto border-t border-zinc-200 dark:border-zinc-800 shrink-0">
               <button 
                 onClick={handleSaveChanges}
                 disabled={!formData.title.trim()}
                 className="w-full py-3.5 rounded-xl bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950 font-semibold hover:scale-[1.01] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none transition-all shadow-md"
               >
                 Save Changes
               </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};


