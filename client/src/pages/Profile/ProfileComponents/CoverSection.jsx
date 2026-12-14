// import React, { useState, useRef, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { SquarePen, ImagePlus, X, Check, Loader2 } from 'lucide-react';
// import { toast } from 'sonner'; 
// import { coverImages } from './coverImages'; // Ensure this path is correct
// import { getProfileInfo, updateCover } from '../../../service/profile.service';

// export default function CoverSection() {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const fileInputRef = useRef(null);
  
//   // States
//   const [currentCover, setCurrentCover] = useState(null); // The actual saved cover
//   const [previewCover, setPreviewCover] = useState(null); // The temp cover in the modal
//   const [selectedFile, setSelectedFile] = useState(null); // The physical file if uploaded
//   const [selectionType, setSelectionType] = useState('url'); // 'url' or 'file'
//   const [isSaving, setIsSaving] = useState(false);

//   // 1. Fetch initial cover on mount
//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         const data = await getProfileInfo();
//         if (data?.user?.coverImage) {
//           setCurrentCover(data.user.coverImage);
//         }
//       } catch (error) {
//         console.error("Failed to fetch profile info:", error);
//       }
//     };
//     fetchProfile();
//   }, []); // <-- Added empty array to prevent infinite loop

//   // 2. Handle opening the modal
//   const handleOpenModal = () => {
//     setPreviewCover(currentCover); // Reset preview to current saved cover
//     setSelectedFile(null);
//     setSelectionType('url');
//     setIsModalOpen(true);
//   };

//   // 3. Handle choosing a default image
//   const handleDefaultSelect = (url) => {
//     setPreviewCover(url);
//     setSelectionType('url');
//     setSelectedFile(null);
//   };

//   // 4. Handle uploading a custom file
//   const handleFileSelect = (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     if (!file.type.startsWith('image/')) {
//       toast.error("Please select a valid image file.");
//       return;
//     }

//     if (file.size > 5 * 1024 * 1024) {
//       toast.error("Image must be smaller than 5MB.");
//       return;
//     }

//     // Create a local URL just for previewing
//     setPreviewCover(URL.createObjectURL(file));
//     setSelectedFile(file);
//     setSelectionType('file');
//   };

//   // 5. Handle the actual SAVE action
//   const handleSaveCover = async () => {
//     // If they haven't changed anything, just close the modal
//     if (previewCover === currentCover) {
//       setIsModalOpen(false);
//       return;
//     }

//     setIsSaving(true);
//     const toastId = toast.loading("Saving cover photo...");

//     try {
//       const formData = new FormData();

//       if (selectionType === 'file' && selectedFile) {
//         // Appending the actual file object
//         formData.append('coverImage', selectedFile); 
//       } else if (selectionType === 'url' && previewCover) {
//         // Appending the string URL (Database will save this string)
//         formData.append('coverImageUrl', previewCover);
//       }

//       // Call your API service
//       const response = await updateCover(formData);
      
//       // Update the main UI with the finalized URL from the database
//       setCurrentCover(response.user.coverImage);
//       toast.success("Cover updated successfully!", { id: toastId });
//       setIsModalOpen(false);

//     } catch (error) {
//       console.error("Failed to upload cover:", error);
//       toast.error("Failed to update cover. Please try again.", { id: toastId });
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   return (
//     <>
//       {/* --- MAIN DISPLAY --- */}
//       <motion.div 
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="w-full h-48 md:h-64 lg:h-72 rounded-lg overflow-hidden relative bg-zinc-100 dark:bg-zinc-900 transition-colors duration-300 group"
//       >
//         {currentCover ? (
//           <img 
//             src={currentCover} 
//             alt="Cover" 
//             className="w-full h-full object-cover transition-transform duration-500"
//           />
//         ) : (
//           <div className="w-full h-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center">
//             <span className="text-zinc-400 dark:text-zinc-600 font-medium tracking-wide">No Cover Set</span>
//           </div>
//         )}
        
//         <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-80 dark:from-[#09090b] dark:opacity-60 transition-colors duration-300 pointer-events-none" />
        
//         <div 
//           onClick={handleOpenModal}
//           className="absolute bottom-4 right-4 p-2 border border-zinc-200/50 dark:border-zinc-700/50 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md rounded-full shadow-lg hover:scale-105 hover:bg-white dark:hover:bg-zinc-800 transition-all cursor-pointer z-10"
//         >
//           <ImagePlus size={18} className="text-zinc-800 dark:text-zinc-200" />
//         </div>
//       </motion.div>

//       {/* --- EDIT MODAL --- */}
//       <AnimatePresence>
//   {isModalOpen && (
//     <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-0">
//       {/* Blur Backdrop (Matched with ConnectionsModal) */}
//       <motion.div 
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         transition={{ duration: 0.2 }}
//         onClick={() => !isSaving && setIsModalOpen(false)}
//         className="absolute inset-0 bg-zinc-900/40 dark:bg-black/60 backdrop-blur-md"
//       />

//       {/* Modal Container */}
//       <motion.div 
//         initial={{ opacity: 0, scale: 0.95, y: 20 }}
//         animate={{ opacity: 1, scale: 1, y: 0 }}
//         exit={{ opacity: 0, scale: 0.95, y: 20 }}
//         transition={{ type: "spring", damping: 25, stiffness: 300 }}
//         className="relative w-full max-w-2xl bg-white dark:bg-[#09090b] border border-zinc-200/80 dark:border-zinc-800 rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[85vh]"
//       >
//         {/* Header */}
//         <div className="pt-6 pb-4 px-6 shrink-0 flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800/60">
//           <h3 className="font-bold text-xl text-zinc-900 dark:text-white">
//             Update Cover
//           </h3>
//           <button 
//             onClick={() => setIsModalOpen(false)}
//             disabled={isSaving}
//             className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white bg-zinc-100/50 dark:bg-zinc-800/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 p-2 rounded-full transition-all disabled:opacity-50"
//           >
//             <X size={20} strokeWidth={2.5} />
//           </button>
//         </div>

//         {/* Scrollable Content */}
//         <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
          
//           {/* Live Preview of Selection */}
//           <AnimatePresence mode="popLayout">
//             {previewCover && (
//               <motion.div 
//                 initial={{ opacity: 0, height: 0, marginBottom: 0 }}
//                 animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
//                 exit={{ opacity: 0, height: 0, marginBottom: 0 }}
//                 className="w-full h-36 sm:h-48 rounded-2xl overflow-hidden border border-zinc-200/80 dark:border-zinc-700/50 relative shadow-sm"
//               >
//                 <img 
//                   src={previewCover} 
//                   alt="Preview" 
//                   className="w-full h-full object-cover" 
//                 />
//                 <div className="absolute top-3 left-3 px-3 py-1.5 bg-zinc-900/60 dark:bg-black/60 backdrop-blur-md rounded-lg text-[11px] uppercase font-bold text-white tracking-wider flex items-center gap-1.5">
//                   <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div>
//                   Live Preview
//                 </div>
//               </motion.div>
//             )}
//           </AnimatePresence>

//           {/* Custom Upload Dropzone */}
//           <div className="mb-6">
//             <motion.div 
//               whileHover={{ scale: 1.01 }}
//               whileTap={{ scale: 0.98 }}
//               onClick={() => fileInputRef.current?.click()}
//               className="w-full group flex flex-col items-center justify-center py-8 border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-2xl bg-zinc-50/50 dark:bg-zinc-900/30 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 hover:border-zinc-400 dark:hover:border-zinc-500 cursor-pointer transition-colors"
//             >
//               <div className="w-12 h-12 mb-3 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center group-hover:bg-white dark:group-hover:bg-zinc-700 transition-colors shadow-sm">
//                 <ImagePlus size={24} className="text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors" />
//               </div>
//               <p className="text-sm font-bold text-zinc-900 dark:text-white">Upload from device</p>
//               <p className="text-xs text-zinc-500 mt-1">PNG, JPG or GIF up to 5MB</p>
//             </motion.div>
//             <input 
//               type="file" 
//               ref={fileInputRef} 
//               className="hidden" 
//               accept="image/*"
//               onChange={handleFileSelect}
//             />
//           </div>

//           <div className="relative flex items-center py-2 mb-6">
//             <div className="flex-grow border-t border-zinc-200 dark:border-zinc-800"></div>
//             <span className="flex-shrink-0 mx-4 text-[11px] font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
//               Or choose a default
//             </span>
//             <div className="flex-grow border-t border-zinc-200 dark:border-zinc-800"></div>
//           </div>

//           {/* Default Images Grid */}
//           <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
//             {coverImages.map((url, index) => {
//               const isSelected = previewCover === url;
//               return (
//                 <div 
//                   key={index}
//                   onClick={() => handleDefaultSelect(url)}
//                   className={`relative aspect-video rounded-xl overflow-hidden cursor-pointer transition-all duration-300 group ${
//                     isSelected 
//                       ? "ring-2 ring-offset-2 ring-zinc-900 dark:ring-white ring-offset-white dark:ring-offset-[#09090b]" 
//                       : "hover:opacity-90"
//                   }`}
//                 >
//                   <img 
//                     src={url} 
//                     alt={`Default ${index + 1}`} 
//                     className="w-full h-full object-cover" 
//                     loading="lazy" 
//                   />
                  
//                   {/* Hover Overlay */}
//                   {!isSelected && (
//                     <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
//                   )}

//                   {/* Selected State Overlay */}
//                   <AnimatePresence>
//                     {isSelected && (
//                       <motion.div 
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         exit={{ opacity: 0 }}
//                         className="absolute inset-0 bg-black/30 flex items-center justify-center backdrop-blur-[2px]"
//                       >
//                         <motion.div 
//                           initial={{ scale: 0 }}
//                           animate={{ scale: 1 }}
//                           exit={{ scale: 0 }}
//                           transition={{ type: "spring", bounce: 0.5 }}
//                           className="w-8 h-8 rounded-full bg-white dark:bg-zinc-900 text-black dark:text-white flex items-center justify-center shadow-xl"
//                         >
//                           <Check size={16} strokeWidth={4} />
//                         </motion.div>
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* Sticky Footer */}
//         <div className="p-4 sm:px-6 sm:py-5 border-t border-zinc-100 dark:border-zinc-800/60 bg-white dark:bg-[#09090b] flex justify-end gap-3 shrink-0">
//           <button 
//             onClick={() => setIsModalOpen(false)}
//             disabled={isSaving}
//             className="px-5 py-2.5 rounded-xl text-sm font-semibold text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors disabled:opacity-50"
//           >
//             Cancel
//           </button>
//           <button 
//             onClick={handleSaveCover}
//             disabled={isSaving || !previewCover}
//             className="px-6 py-2.5 rounded-xl text-sm font-bold bg-zinc-900 text-white dark:bg-white dark:text-black hover:scale-[1.02] active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none flex items-center gap-2 shadow-sm"
//           >
//             {isSaving && <Loader2 size={16} className="animate-spin" />}
//             {isSaving ? "Saving..." : "Save Cover"}
//           </button>
//         </div>

//       </motion.div>
//     </div>
//   )}
// </AnimatePresence>
      
//     </>
//   );
// }


import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ImagePlus } from 'lucide-react';
import { toast } from 'sonner'; 
import { getProfileInfo, updateCover } from '../../../service/profile.service';
import CoverModal from '../../../components/profile/CoverModel';

export default function CoverSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [currentCover, setCurrentCover] = useState(null); 
  const [previewCover, setPreviewCover] = useState(null); 
  const [selectedFile, setSelectedFile] = useState(null); 
  const [selectionType, setSelectionType] = useState('url'); 
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getProfileInfo();
        if (data?.user?.coverImage) {
          setCurrentCover(data.user.coverImage);
        }
      } catch (error) {
        console.error("Failed to fetch profile info:", error);
      }
    };
    fetchProfile();
  }, []);

  const handleOpenModal = () => {
    setPreviewCover(currentCover);
    setSelectedFile(null);
    setSelectionType('url');
    setIsModalOpen(true);
  };

  const handleDefaultSelect = (url) => {
    setPreviewCover(url);
    setSelectionType('url');
    setSelectedFile(null);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error("Please select a valid image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be smaller than 5MB.");
      return;
    }

    setPreviewCover(URL.createObjectURL(file));
    setSelectedFile(file);
    setSelectionType('file');
  };

  const handleSaveCover = async () => {
    if (previewCover === currentCover) {
      setIsModalOpen(false);
      return;
    }

    setIsSaving(true);
    const toastId = toast.loading("Saving cover photo...");

    try {
      const formData = new FormData();

      if (selectionType === 'file' && selectedFile) {
        formData.append('coverImage', selectedFile); 
      } else if (selectionType === 'url' && previewCover) {
        formData.append('coverImageUrl', previewCover);
      }

      const response = await updateCover(formData);
      
      setCurrentCover(response.user.coverImage);
      toast.success("Cover updated successfully!", { id: toastId });
      setIsModalOpen(false);

    } catch (error) {
      console.error("Failed to upload cover:", error);
      toast.error("Failed to update cover. Please try again.", { id: toastId });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      {/* MAIN DISPLAY */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full h-48 md:h-64 lg:h-72 rounded-lg overflow-hidden relative bg-zinc-100 dark:bg-zinc-900 transition-colors duration-300 group"
      >
        {currentCover ? (
          <img 
            src={currentCover} 
            alt="Cover" 
            className="w-full h-full object-cover transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center">
            <span className="text-zinc-400 dark:text-zinc-600 font-medium tracking-wide">No Cover Set</span>
          </div>
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-80 dark:from-[#09090b] dark:opacity-60 transition-colors duration-300 pointer-events-none" />
        
        <div 
          onClick={handleOpenModal}
          className="absolute bottom-4 right-4 p-2 border border-zinc-200/50 dark:border-zinc-700/50 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md rounded-full shadow-lg hover:scale-105 hover:bg-white dark:hover:bg-zinc-800 transition-all cursor-pointer z-10"
        >
          <ImagePlus size={18} className="text-zinc-800 dark:text-zinc-200" />
        </div>
      </motion.div>

      {/* EDIT MODAL RENDERED VIA NEW COMPONENT */}
      <AnimatePresence>
        {isModalOpen && (
          <CoverModal 
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            previewCover={previewCover}
            isSaving={isSaving}
            handleDefaultSelect={handleDefaultSelect}
            handleFileSelect={handleFileSelect}
            handleSaveCover={handleSaveCover}
          />
        )}
      </AnimatePresence>
    </>
  );
}