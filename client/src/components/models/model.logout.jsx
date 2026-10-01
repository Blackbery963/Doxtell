import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, X } from 'lucide-react';

export default function LogoutModel({ isOpen, onClose, onConfirm, isLoading }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={isLoading ? undefined : onClose}
          className="fixed inset-0 z-50 bg-black/40 dark:bg-black/60 backdrop-blur-md flex items-center justify-center p-4 font-['Quicksand']"
        >
          {/* Modal Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-100 bg-white dark:bg-[#121212] border border-gray-100 dark:border-white/10 rounded-[28px] p-7 shadow-2xl relative overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              disabled={isLoading}
              className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors disabled:opacity-50"
            >
              <X size={18} strokeWidth={2.5} />
            </button>

            <div className="flex flex-col items-center text-center mt-3">
              {/* Icon Circle with subtle pulse */}
              <div className="relative mb-5">
                <div className="absolute inset-0 bg-red-100 dark:bg-red-500/20 rounded-full animate-ping opacity-50" />
                <div className="relative w-16 h-16 bg-red-50 dark:bg-red-500/10 border-2 border-red-100 dark:border-red-500/20 rounded-full flex items-center justify-center">
                  <LogOut className="w-7 h-7 text-red-500 ml-1" strokeWidth={2.2} />
                </div>
              </div>

              {/* Text Content */}
              <h2 className="text-[22px] font-bold text-gray-900 dark:text-zinc-100 mb-2.5 tracking-tight">
                Leaving so soon?
              </h2>
              <p className="text-[14px] text-gray-500 dark:text-zinc-400 mb-8 font-medium leading-relaxed px-2">
                Are you sure you want to log out of Hearthen? You'll need to sign back in to access your studio.
              </p>

              {/* Action Buttons */}
              <div className="flex w-full gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={onClose}
                  disabled={isLoading}
                  className="flex-1 py-3.5 px-4 rounded-[16px] font-bold text-[14px] text-gray-700 dark:text-zinc-300 bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors disabled:opacity-50"
                >
                  Cancel
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={onConfirm}
                  disabled={isLoading}
                  className="flex-1 py-3.5 px-4 rounded-[16px] font-bold text-[14px] text-white bg-red-500 hover:bg-red-600 shadow-[0_4px_14px_0_rgba(239,68,68,0.25)] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Log Out <LogOut size={16} strokeWidth={2.5} />
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}