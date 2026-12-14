import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function ProfileLightbox({ isOpen, onClose, imageSrc, altText }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12">
          {/* Blurry Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-zinc-900/80 dark:bg-black/80 backdrop-blur-xl"
            onClick={onClose}
          />

          {/* Image Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }} 
            animate={{ opacity: 1, scale: 1, y: 0 }} 
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-3xl flex items-center justify-center z-10"
          >
            <img 
              src={imageSrc} 
              alt={altText} 
              className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl border border-white/10 dark:border-zinc-700/50"
            />

            {/* Floating Close Button */}
            <button 
              onClick={onClose} 
              className="absolute -top-12 right-0 md:-right-12 md:-top-0 p-2 text-zinc-300 hover:text-white bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-md transition-all border border-white/10"
            >
              <X size={24} />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}