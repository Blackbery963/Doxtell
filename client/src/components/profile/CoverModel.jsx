import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ImagePlus, X, Check, Loader2 } from 'lucide-react';
import { coverImages } from '../../pages/Profile/ProfileComponents/coverImages';



// Optimized Image Component with Skeleton Loader
const OptimizedImage = ({ url, isSelected, onClick, index }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.02 }} // slight stagger effect
      onClick={onClick}
      className={`relative aspect-video rounded-xl overflow-hidden cursor-pointer transition-all duration-300 group ${
        isSelected 
          ? "ring-2 ring-offset-2 ring-zinc-900 dark:ring-white ring-offset-white dark:ring-offset-[#09090b]" 
          : "hover:opacity-90"
      }`}
    >
      {/* Skeleton Loader - Shows while image is downloading */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
      )}
      
      <img 
        src={url} 
        alt={`Default ${index + 1}`} 
        className={`w-full h-full object-cover transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        loading="lazy" 
        onLoad={() => setIsLoaded(true)}
      />
      
      {/* Hover Overlay */}
      {!isSelected && (
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
      )}

      {/* Selected State Overlay */}
      <AnimatePresence>
        {isSelected && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/30 flex items-center justify-center backdrop-blur-[2px]"
          >
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="w-8 h-8 rounded-full bg-white dark:bg-zinc-900 text-black dark:text-white flex items-center justify-center shadow-xl"
            >
              <Check size={16} strokeWidth={4} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default function CoverModal({ 
  isOpen, 
  onClose, 
  previewCover, 
  isSaving, 
  handleDefaultSelect, 
  handleFileSelect, 
  handleSaveCover 
}) {
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-0">
      {/* Blur Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={() => !isSaving && onClose()}
        className="absolute inset-0 bg-zinc-900/40 dark:bg-black/60 backdrop-blur-md"
      />

      {/* Modal Container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative w-full max-w-2xl bg-white dark:bg-[#09090b] border border-zinc-200/80 dark:border-zinc-800 rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[85vh]"
      >
        {/* Header */}
        <div className="pt-6 pb-4 px-6 shrink-0 flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800/60">
          <h3 className="font-bold text-xl text-zinc-900 dark:text-white">
            Update Cover
          </h3>
          <button 
            onClick={onClose}
            disabled={isSaving}
            className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white bg-zinc-100/50 dark:bg-zinc-800/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 p-2 rounded-full transition-all disabled:opacity-50"
          >
            <X size={20} strokeWidth={2.5} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
          
          {/* Live Preview of Selection */}
          <AnimatePresence mode="popLayout">
            {previewCover && (
              <motion.div 
                initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                className="w-full h-36 rounded-2xl overflow-hidden border border-zinc-200/80 dark:border-zinc-700/50 relative shadow-sm"
              >
                <img 
                  src={previewCover} 
                  alt="Preview" 
                  className="w-full h-full object-cover" 
                />
                <div className="absolute top-3 left-3 px-3 py-1.5 bg-zinc-900/60 dark:bg-black/60 backdrop-blur-md rounded-lg text-[11px] uppercase font-bold text-white tracking-wider flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div>
                  Live Preview
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Custom Upload Dropzone */}
          <div className="mb-6">
            <motion.div 
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => fileInputRef.current?.click()}
              className="w-full group flex flex-col items-center justify-center py-8 border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-2xl bg-zinc-50/50 dark:bg-zinc-900/30 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 hover:border-zinc-400 dark:hover:border-zinc-500 cursor-pointer transition-colors"
            >
              <div className="w-12 h-12 mb-3 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center group-hover:bg-white dark:group-hover:bg-zinc-700 transition-colors shadow-sm">
                <ImagePlus size={24} className="text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors" />
              </div>
              <p className="text-sm font-bold text-zinc-900 dark:text-white">Upload from device</p>
              <p className="text-xs text-zinc-500 mt-1">PNG, JPG or GIF up to 5MB</p>
            </motion.div>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*"
              onChange={handleFileSelect}
            />
          </div>

          <div className="relative flex items-center py-2 mb-6">
            <div className="flex-grow border-t border-zinc-200 dark:border-zinc-800"></div>
            <span className="flex-shrink-0 mx-4 text-[11px] font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
              Or choose a default
            </span>
            <div className="flex-grow border-t border-zinc-200 dark:border-zinc-800"></div>
          </div>

          {/* Optimized Default Images Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 sm:gap-4">
            {coverImages.map((url, index) => (
              <OptimizedImage 
                key={index}
                index={index}
                url={url}
                isSelected={previewCover === url}
                onClick={() => handleDefaultSelect(url)}
              />
            ))}
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="p-4 sm:px-6 sm:py-5 border-t border-zinc-100 dark:border-zinc-800/60 bg-white dark:bg-[#09090b] flex justify-end gap-3 shrink-0">
          <button 
            onClick={onClose}
            disabled={isSaving}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button 
            onClick={handleSaveCover}
            disabled={isSaving || !previewCover}
            className="px-6 py-2.5 rounded-xl text-sm font-bold bg-zinc-900 text-white dark:bg-white dark:text-black hover:scale-[1.02] active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none flex items-center gap-2 shadow-sm"
          >
            {isSaving && <Loader2 size={16} className="animate-spin" />}
            {isSaving ? "Saving..." : "Save Cover"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}