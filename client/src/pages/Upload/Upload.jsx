// /**
//  * FILE: Upload.jsx
//  * PURPOSE: The main wrapper and orchestrator for the Upload feature.
//  * Holds the master state, handles navigation between Step 1 (Media) 
//  * and Step 2 (Details), fires important toast notifications, and manages 
//  * the final simulated API submission.
//  */

// import React, { useState, useRef } from 'react';
// import { ChevronRight, ChevronLeft, Trash2, User, Loader2, Check } from 'lucide-react';
// import { Link } from 'react-router-dom';
// import { toast, Toaster } from 'sonner';

// import MediaEditor from './Components/MediaEditor';
// import DetailsStep from './Components/DetailsStep';
// import MediaStep from './Components/MediaStep';
// import { useAuth } from '../../context/Auth.context';
// import Header from '../../components/common/Header';
// import { FILTER_PRESETS, MAX_TAGS, SUGGESTED_TAGS } from './Components/constants';
// import axios from 'axios';
// import { glassShell, glassSurface } from '../../components/common/glass.js';

// // ─── Upload Progress Modal ─────────────────────────────────────────────────────
// const UploadProgressModal = ({ isOpen, progress, currentFile, totalFiles, status }) => {
//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center px-4">
//       <div className={`${glassShell} rounded-[20px] p-6 max-w-md w-full`}>
        
//         {/* Status Icon */}
//         <div className="flex flex-col items-center gap-4 mb-6">
//           {status === 'uploading' && (
//             <div className={`w-16 h-16 rounded-full flex items-center justify-center ${glassSurface}`}>
//               <Loader2 size={28} className="text-zinc-900 dark:text-zinc-100 animate-spin" strokeWidth={1.8} />
//             </div>
//           )}
//           {status === 'success' && (
//             <div className={`w-16 h-16 rounded-full flex items-center justify-center ${glassSurface}`}>
//               <Check size={28} className="text-emerald-500" strokeWidth={2.2} />
//             </div>
//           )}
//           {status === 'error' && (
//             <div className={`w-16 h-16 rounded-full flex items-center justify-center ${glassSurface}`}>
//               <span className="text-2xl">⚠️</span>
//             </div>
//           )}
//         </div>

//         {/* Title */}
//         <h3 
//           className="text-[17px] font-bold text-center text-zinc-900 dark:text-zinc-100 mb-2"
//           style={{ fontFamily: "'Quicksand', sans-serif" }}
//         >
//           {status === 'uploading' && 'Publishing your work...'}
//           {status === 'success' && 'Published successfully!'}
//           {status === 'error' && 'Upload failed'}
//         </h3>

//         {/* Subtitle */}
//         <p 
//           className="text-[13px] text-center text-zinc-400 dark:text-zinc-500 mb-6"
//           style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}
//         >
//           {status === 'uploading' && 'Please wait while we upload your files...'}
//           {status === 'success' && 'Your artwork is now live for everyone to see.'}
//           {status === 'error' && 'Something went wrong. Please try again.'}
//         </p>

//         {/* Progress Section - only show during upload */}
//         {status === 'uploading' && (
//           <div className="space-y-4">
//             {/* File Counter */}
//             <div className="flex items-center justify-between text-[12px]">
//               <span 
//                 className="font-semibold text-zinc-500 dark:text-zinc-400"
//                 style={{ fontFamily: "'Quicksand', sans-serif" }}
//               >
//                 Uploading file {currentFile} of {totalFiles}
//               </span>
//               <span 
//                 className="font-bold text-zinc-900 dark:text-zinc-100"
//                 style={{ fontFamily: "'Quicksand', sans-serif" }}
//               >
//                 {Math.round(progress)}%
//               </span>
//             </div>

//             {/* Progress Bar */}
//             <div className="relative w-full h-2 rounded-full bg-zinc-200/60 dark:bg-zinc-800/60 overflow-hidden">
//               <div 
//                 className="absolute inset-y-0 left-0 bg-zinc-900 dark:bg-zinc-100 rounded-full transition-all duration-300 ease-out"
//                 style={{ width: `${progress}%` }}
//               />
//             </div>

//             {/* Upload Stats */}
//             <div className={`grid grid-cols-2 gap-2 p-3 rounded-[14px] ${glassSurface}`}>
//               <div className="text-center">
//                 <p 
//                   className="text-[11px] font-semibold text-zinc-400 dark:text-zinc-600 mb-0.5"
//                   style={{ fontFamily: "'Quicksand', sans-serif" }}
//                 >
//                   Completed
//                 </p>
//                 <p 
//                   className="text-[15px] font-bold text-zinc-900 dark:text-zinc-100"
//                   style={{ fontFamily: "'Quicksand', sans-serif" }}
//                 >
//                   {currentFile - 1}/{totalFiles}
//                 </p>
//               </div>
//               <div className="text-center">
//                 <p 
//                   className="text-[11px] font-semibold text-zinc-400 dark:text-zinc-600 mb-0.5"
//                   style={{ fontFamily: "'Quicksand', sans-serif" }}
//                 >
//                   Remaining
//                 </p>
//                 <p 
//                   className="text-[15px] font-bold text-zinc-900 dark:text-zinc-100"
//                   style={{ fontFamily: "'Quicksand', sans-serif" }}
//                 >
//                   {totalFiles - currentFile + 1}
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// // ─── Main Upload Component ─────────────────────────────────────────────────────
// const Upload = () => {
//   const [step, setStep] = useState(1);
//   const [files, setFiles] = useState([]);
//   const [editingFile, setEditingFile] = useState(null);
//   const [formData, setFormData] = useState({ title: '', description: '', price: '', isForSale: false, tags: [], isAwardWinning: false });
//   const [tagInput, setTagInput] = useState('');
  
//   // Upload progress state
//   const [uploadProgress, setUploadProgress] = useState({
//     isOpen: false,
//     progress: 0,
//     currentFile: 1,
//     totalFiles: 0,
//     status: 'uploading' // 'uploading' | 'success' | 'error'
//   });
  
//   const fileInputRef = useRef(null);
//   const { accessToken } = useAuth();

//   // --- Handlers ---
//   const handleFileSelect = (e) => {
//     if (e.target.files?.length) {
//       const newFiles = Array.from(e.target.files).map(file => ({
//         file,
//         url: URL.createObjectURL(file),
//         type: file.type.split('/')[0], 
//         id: Math.random().toString(36).substr(2, 9),
//         edits: { trim: { start: 0, end: 100 }, filters: FILTER_PRESETS.normal }
//       }));
//       setFiles(prev => [...prev, ...newFiles]);
//       toast.success(`${newFiles.length} file(s) added successfully`);
//     }
//   };

//   const saveEdits = (id, newUrl, newEdits) => {
//     setFiles(prev => prev.map(f => f.id === id ? { ...f, url: newUrl, edits: newEdits } : f));
//     setEditingFile(null);
//     toast.success('Edits saved successfully!');
//   };

//   const handleAddTag = (tagToAdd) => {
//     const cleanTag = tagToAdd.trim().toLowerCase().replace(/^#/, '');
//     if (!cleanTag) return;
//     if (formData.tags.includes(cleanTag)) {
//       return toast.error('Tag already added');
//     }
//     if (formData.tags.length >= MAX_TAGS) {
//       return toast.error(`You can only add up to ${MAX_TAGS} tags`);
//     }
//     setFormData(prev => ({ ...prev, tags: [...prev.tags, cleanTag] }));
//     setTagInput(''); 
//   };

//   const handleNextStepClick = () => {
//     if (files.length === 0) {
//       toast.error('Please select at least one media file to continue');
//       return;
//     }
//     setStep(2);
//   };

//   const handlePublish = async () => {
//     try {
//       if (!accessToken) throw new Error("Not logged in");

//       // Validation
//       if (files.length === 0) {
//         toast.error("Upload at least one artwork!");
//         return;
//       }
//       if (!formData.title.trim()) {
//         toast.error("Every masterpiece needs a title!");
//         return;
//       }
      
//       const price = Number(formData.price);
//       // If marked for sale, price must be greater than zero

//       if(formData.isForSale && (!price || price <= 0) ){
//         toast.error("Please set a valid price for your creation. Price must be greater than zero.");
//         return;
//       }

//       // Open progress modal
//       setUploadProgress({
//         isOpen: true,
//         progress: 0,
//         currentFile: 1,
//         totalFiles: files.length,
//         status: 'uploading'
//       });

//       const uploadData = new FormData();
//       uploadData.append("title",          formData.title);
//       uploadData.append("description",    formData.description);
//       uploadData.append("isForSale",      String(formData.isForSale));
//       uploadData.append("isAwardWinning", String(formData.isAwardWinning));
//       uploadData.append("price",          String(formData.price || 0));
//       uploadData.append("stocks",         String(formData.isForSale ? 1 : 0)); // Default to 1 stock if for sale, otherwise 0
//       uploadData.append("tags",           JSON.stringify(formData.tags));
      
//       files.forEach((f) => uploadData.append("media", f.file));

//       // Upload with progress tracking
//         const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/post/create`, 
//         uploadData, 
//         {
//           headers: { 
//             Authorization: `Bearer ${accessToken}` 
//           },
//           onUploadProgress: (progressEvent) => {
//             const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
//             const currentFileIndex = Math.min(
//               Math.ceil((percentCompleted / 100) * files.length), 
//               files.length
//             );
            
//             setUploadProgress(prev => ({
//               ...prev,
//               progress: percentCompleted,
//               currentFile: currentFileIndex
//             }));
//           }
//         }
//       );

//       // Success state
//       setUploadProgress(prev => ({
//         ...prev,
//         progress: 100,
//         status: 'success'
//       }));

//       // Close modal after 2 seconds
//       setTimeout(() => {
//         setUploadProgress({ isOpen: false, progress: 0, currentFile: 1, totalFiles: 0, status: 'uploading' });
        
//         // Reset form
//         setFiles([]);
//         setFormData({ title: '', description: '', price: '', stocks:'', isForSale: false, tags: [], isAwardWinning: false });
//         setStep(1);
        
//         toast.success("Published successfully!");
//       }, 2000);

//       return res.data;

//     } catch (err) {
//       console.error(err);
      
//       // Error state
//       setUploadProgress(prev => ({
//         ...prev,
//         status: 'error'
//       }));

//       // Close modal after 3 seconds
//       setTimeout(() => {
//         setUploadProgress({ isOpen: false, progress: 0, currentFile: 1, totalFiles: 0, status: 'uploading' });
//       }, 3000);

//       const errorMessage = err?.response?.data?.message || err.message || "Something went wrong!";
//       toast.error(errorMessage);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans selection:bg-zinc-200 dark:selection:bg-zinc-700 relative">
//       <Toaster position="top-center" richColors theme="system" />
      
//       {/* Upload Progress Modal */}
//       <UploadProgressModal 
//         isOpen={uploadProgress.isOpen}
//         progress={uploadProgress.progress}
//         currentFile={uploadProgress.currentFile}
//         totalFiles={uploadProgress.totalFiles}
//         status={uploadProgress.status}
//       />
      
//       {editingFile && <MediaEditor file={editingFile} onClose={() => setEditingFile(null)} onSave={saveEdits} />}
      
//       <Header/>

//       <div className="max-w-4xl mx-auto px-6 py-10 pb-32 pt-24">
//         <div className="text-center mb-6">
//           <h1 className="text-2xl font-light tracking-tight mb-2">
//             {step === 1 ? 'Curate your gallery' : 'Tell the story behind your work'}
//           </h1>
//           <p className="text-zinc-500 dark:text-zinc-400 text-sm">
//             {step === 1 ? 'Start by selecting your masterpiece' : 'Add details to help people discover your work'}
//           </p>
//         </div>

//         <div className="flex items-center justify-between mb-4 px-1">
//           <div className="flex gap-2">
//              <div className={`h-1.5 w-6 rounded-full transition-colors ${step >= 1 ? 'bg-zinc-900 dark:bg-white' : 'bg-zinc-200 dark:bg-zinc-800'}`} />
//              <div className={`h-1.5 w-6 rounded-full transition-colors ${step >= 2 ? 'bg-zinc-900 dark:bg-white' : 'bg-zinc-200 dark:bg-zinc-800'}`} />
//           </div>
//           <button 
//             onClick={() => {
//               if (window.confirm("Discard current upload?")) {
//                 setFiles([]);
//                 setFormData({ title: '', description: '', price: '', isForSale: false, tags: [], isAwardWinning: false });
//                 setStep(1);
//                 toast.info('Draft discarded successfully');
//               }
//             }}
//             className="text-xs font-medium text-red-500 transition-colors uppercase tracking-wider flex items-center gap-1 justify-center"
//           >
//             <Trash2 size={12}/> Discard
//           </button>
//         </div>

//         <div className="w-full">
//            {step === 1 ? (
//              <MediaStep files={files} fileInputRef={fileInputRef} handleFileSelect={handleFileSelect} removeFile={(id) => setFiles(f => f.filter(x => x.id !== id))} openEditor={setEditingFile} />
//            ) : (
//              <DetailsStep formData={formData} setFormData={setFormData} tagInput={tagInput} setTagInput={setTagInput} handleAddTag={handleAddTag} handleRemoveTag={(t) => setFormData(p => ({...p, tags: p.tags.filter(x => x !== t)}))} handleTagInputKeyDown={(e) => { if(e.key === 'Enter' || e.key === ',') { e.preventDefault(); handleAddTag(tagInput); } }} />
//            )}
//         </div>
//       </div>

//       <div className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border-t border-zinc-200 dark:border-zinc-800 p-4 z-40">
//         <div className="max-w-4xl mx-auto flex justify-between items-center px-4">
//           {step === 2 ? (
//             <button onClick={() => setStep(1)} className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white flex items-center gap-2 text-sm font-medium">
//               <ChevronLeft size={16} /> Back
//             </button>
//           ) : <div/>}

//           {step === 1 ? (
//              <button 
//                onClick={handleNextStepClick}
//                className={`px-6 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 transition-all ${files.length > 0 ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:shadow-lg' : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400'}`}
//              >
//                Next Step <ChevronRight size={16} />
//              </button>
//           ) : (
//             <button 
//               onClick={handlePublish} 
//               disabled={uploadProgress.isOpen}
//               className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-8 py-2.5 rounded-lg text-sm font-medium hover:shadow-lg transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               {uploadProgress.isOpen ? (
//                 <>
//                   <Loader2 size={16} className="animate-spin" />
//                   Publishing...
//                 </>
//               ) : (
//                 <>
//                   Publish <ChevronRight size={16} />
//                 </>
//               )}
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Upload;


/**
 * FILE: Upload.jsx
 * PURPOSE: The main wrapper and orchestrator for the Upload feature.
 * Holds the master state, handles navigation between Step 1 (Media)
 * and Step 2 (Details), fires toast notifications, and manages the
 * final API submission with progress.
 */
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Trash2, Loader2, Check, AlertTriangle } from 'lucide-react';
import { toast, Toaster } from 'sonner';
import axios from 'axios';

import MediaEditor from './Components/MediaEditor';
import DetailsStep from './Components/DetailsStep';
import MediaStep from './Components/MediaStep';
import { ui, serif } from './Components/Frame';
import { useAuth } from '../../context/Auth.context';
import Header from '../../components/common/Header';
import { FILTER_PRESETS, MAX_TAGS } from './Components/constants';
import { glassShell, glassSurface } from '../../components/common/glass.js';

const EMPTY_FORM = { title: '', description: '', price: '', stock: '', isForSale: false, tags: [], isAwardWinning: false };
const IDLE_PROGRESS = { isOpen: false, progress: 0, currentFile: 1, totalFiles: 0, status: 'uploading' };

// ─── Upload Progress Modal ─────────────────────────────────────────────────────
const UploadProgressModal = ({ isOpen, progress, currentFile, totalFiles, status }) => {
  const R = 44;
  const C = 2 * Math.PI * R;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center px-4"
        >
          <motion.div
            initial={{ scale: 0.94, y: 12 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className={`${glassShell} rounded-[24px] p-8 max-w-sm w-full text-center`}
          >
            <div className="relative w-28 h-28 mx-auto mb-6">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r={R} fill="none" strokeWidth="3" className="stroke-zinc-200 dark:stroke-zinc-800" />
                <circle
                  cx="50" cy="50" r={R} fill="none" strokeWidth="3" strokeLinecap="round"
                  className={status === 'error' ? 'stroke-red-500' : status === 'success' ? 'stroke-emerald-500' : 'stroke-zinc-900 dark:stroke-zinc-100'}
                  strokeDasharray={C}
                  strokeDashoffset={C * (1 - (status === 'uploading' ? progress : status === 'success' ? 100 : 100) / 100)}
                  style={{ transition: 'stroke-dashoffset 0.3s ease-out' }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                {status === 'uploading' && <span className="text-[20px] font-bold text-zinc-900 dark:text-zinc-100" style={ui}>{Math.round(progress)}%</span>}
                {status === 'success' && <Check size={30} className="text-emerald-500" strokeWidth={2.2} />}
                {status === 'error' && <AlertTriangle size={28} className="text-red-500" strokeWidth={2} />}
              </div>
            </div>

            <h3 className="text-[19px] font-semibold text-zinc-900 dark:text-zinc-100 mb-1.5" style={serif}>
              {status === 'uploading' && 'Hanging your work…'}
              {status === 'success' && 'Published'}
              {status === 'error' && 'Upload failed'}
            </h3>
            <p className="text-[13px] text-zinc-500 dark:text-zinc-400" style={ui}>
              {status === 'uploading' && `Uploading file ${Math.min(currentFile, totalFiles)} of ${totalFiles}`}
              {status === 'success' && 'Your artwork is now live for everyone to see.'}
              {status === 'error' && 'Check your connection and try publishing again.'}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// ─── Stepper ───────────────────────────────────────────────────────────────────
const Stepper = ({ step }) => (
  <div className="flex items-center gap-3" style={ui}>
    {['Select', 'Describe'].map((name, i) => {
      const n = i + 1;
      const reached = step >= n;
      return (
        <React.Fragment key={name}>
          {i > 0 && (
            <div className="relative w-10 sm:w-16 h-px bg-zinc-300 dark:bg-zinc-700 overflow-hidden">
              <motion.div className="absolute inset-0 bg-zinc-900 dark:bg-zinc-100 origin-left" animate={{ scaleX: step >= 2 ? 1 : 0 }} transition={{ duration: 0.4 }} />
            </div>
          )}
          <div className="flex items-center gap-2">
            <span className={`w-6 h-6 rounded-2xl text-[12px] px-2 pt-[3px] font-bold flex items-center justify-center transition-colors ${reached ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900' : 'border border-zinc-300 dark:border-zinc-700 text-zinc-400'}`}>
              {step > n ? <Check size={11} strokeWidth={3} /> : n}
            </span>
            <span className={`text-[13px] font-semibold transition-colors ${step === n ? 'text-zinc-900 dark:text-zinc-100' : 'text-zinc-400 dark:text-zinc-500'}`}>{name}</span>
          </div>
        </React.Fragment>
      );
    })}
  </div>
);


// ─── Main Upload Component ─────────────────────────────────────────────────────
const Upload = () => {
  const [step, setStep] = useState(1);
  const [files, setFiles] = useState([]);
  const [editingFile, setEditingFile] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [tagInput, setTagInput] = useState('');
  const [uploadProgress, setUploadProgress] = useState(IDLE_PROGRESS);

  const fileInputRef = useRef(null);
  const { accessToken } = useAuth();

  // --- Handlers ---
  const addFiles = (list) => {
    const picked = Array.from(list || []).filter((f) => /^(image|video)\//.test(f.type));
    if (!picked.length) return toast.error('Only images and videos can be added');
    const newFiles = picked.map((file) => ({
      file,
      url: URL.createObjectURL(file),
      type: file.type.split('/')[0],
      id: Math.random().toString(36).substr(2, 9),
      edits: { trim: { start: 0, end: 100 }, filters: FILTER_PRESETS.normal },
    }));
    setFiles((prev) => [...prev, ...newFiles]);
    toast.success(`${newFiles.length} file(s) added successfully`);
  };

  const handleFileSelect = (e) => {
    addFiles(e.target.files);
    e.target.value = ''; // allows re-selecting the same file
  };

  const removeFile = (id) => {
    setFiles((prev) => {
      const gone = prev.find((f) => f.id === id);
      if (gone) URL.revokeObjectURL(gone.url);
      return prev.filter((f) => f.id !== id);
    });
  };

  const setCover = (id) => {
    setFiles((prev) => {
      const picked = prev.find((f) => f.id === id);
      return picked ? [picked, ...prev.filter((f) => f.id !== id)] : prev;
    });
    toast.success('Cover updated');
  };

  const saveEdits = (id, newUrl, newEdits) => {
    setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, url: newUrl, edits: newEdits } : f)));
    setEditingFile(null);
    toast.success('Edits saved successfully!');
  };

  const resetAll = () => {
    files.forEach((f) => URL.revokeObjectURL(f.url));
    setFiles([]);
    setFormData(EMPTY_FORM);
    setTagInput('');
    setStep(1);
  };

  const handleAddTag = (tagToAdd) => {
    const cleanTag = tagToAdd.trim().toLowerCase().replace(/^#/, '');
    if (!cleanTag) return;
    if (formData.tags.includes(cleanTag)) return toast.error('Tag already added');
    if (formData.tags.length >= MAX_TAGS) return toast.error(`You can only add up to ${MAX_TAGS} tags`);
    setFormData((prev) => ({ ...prev, tags: [...prev.tags, cleanTag] }));
    setTagInput('');
  };

  const handleNextStepClick = () => {
    if (files.length === 0) return toast.error('Please select at least one media file to continue');
    setStep(2);
  };

  const handlePublish = async () => {
    try {
      if (!accessToken) throw new Error('Not logged in');
      if (files.length === 0) return toast.error('Upload at least one artwork!');
      if (!formData.title.trim()) return toast.error('Every masterpiece needs a title!');

      const price = Number(formData.price);
      if (formData.isForSale && (!price || price <= 0)) {
        return toast.error('Please set a valid price for your creation. Price must be greater than zero.');
      }

      setUploadProgress({ isOpen: true, progress: 0, currentFile: 1, totalFiles: files.length, status: 'uploading' });

      const uploadData = new FormData();
      uploadData.append('title', formData.title);
      uploadData.append('description', formData.description);
      uploadData.append('isForSale', String(formData.isForSale));
      uploadData.append('isAwardWinning', String(formData.isAwardWinning));
      uploadData.append('price', String(formData.price || 0));
      // Uses the stock the artist entered (defaults to 1 when for sale, 0 otherwise)
      uploadData.append('stocks', String(formData.isForSale ? Math.max(1, Number(formData.stock) || 1) : 0));
      uploadData.append('tags', JSON.stringify(formData.tags));
      files.forEach((f) => uploadData.append('media', f.file));

      const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/post/create`, uploadData, {
        headers: { Authorization: `Bearer ${accessToken}` },
        onUploadProgress: (e) => {
          if (!e.total) return;
          const pct = Math.round((e.loaded * 100) / e.total);
          setUploadProgress((prev) => ({
            ...prev,
            progress: pct,
            currentFile: Math.min(Math.ceil((pct / 100) * files.length) || 1, files.length),
          }));
        },
      });

      setUploadProgress((prev) => ({ ...prev, progress: 100, status: 'success' }));

      setTimeout(() => {
        setUploadProgress(IDLE_PROGRESS);
        resetAll();
        toast.success('Published successfully!');
      }, 2000);

      return res.data;
    } catch (err) {
      console.error(err);
      setUploadProgress((prev) => ({ ...prev, status: 'error' }));
      setTimeout(() => setUploadProgress(IDLE_PROGRESS), 3000);
      toast.error(err?.response?.data?.message || err.message || 'Something went wrong!');
    }
  };

  const handleDiscard = () => {
    if (window.confirm('Discard current upload?')) {
      resetAll();
      toast.info('Draft discarded successfully');
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 selection:bg-zinc-200 dark:selection:bg-zinc-700 relative">
      {/* gallery spotlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(0,0,0,0.05),transparent)] dark:bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(255,255,255,0.07),transparent)]" />

      <Toaster position="top-center" richColors theme="system" />
      <UploadProgressModal {...uploadProgress} />
      {editingFile && <MediaEditor file={editingFile} onClose={() => setEditingFile(null)} onSave={saveEdits} />}

      <Header />

      <main className="relative max-w-5xl mx-auto px-5 sm:px-8 pt-24 pb-36">
        {/* top row: stepper + discard */}
        <div className="flex items-center justify-between mb-10">
          <Stepper step={step} />
          <button onClick={handleDiscard} className="flex items-center gap-1.5 text-[12.5px] font-semibold text-zinc-400 hover:text-red-500 transition-colors" style={ui}>
            <Trash2 size={13} /> Discard
          </button>
        </div>

        {/* heading */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="text-center mb-10"
          >
            <h1 className="text-[32px] sm:text-[40px] leading-tight tracking-tight font-medium" style={serif}>
              {step === 1 ? 'Curate your gallery' : 'Tell the story behind your work'}
            </h1>
            <p className="text-[14px] text-zinc-500 dark:text-zinc-400 mt-2" style={ui}>
              {step === 1 ? 'Start by selecting your masterpiece' : 'Add details to help people discover your work'}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* steps */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: step === 1 ? -24 : 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: step === 1 ? 24 : -24 }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
          >
            {step === 1 ? (
              <MediaStep
                files={files} fileInputRef={fileInputRef} handleFileSelect={handleFileSelect} addFiles={addFiles}
                removeFile={removeFile} openEditor={setEditingFile} setCover={setCover}
              />
            ) : (
              <DetailsStep
                files={files} formData={formData} setFormData={setFormData} tagInput={tagInput} setTagInput={setTagInput}
                handleAddTag={handleAddTag}
                handleRemoveTag={(t) => setFormData((p) => ({ ...p, tags: p.tags.filter((x) => x !== t) }))}
                handleTagInputKeyDown={(e) => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); handleAddTag(tagInput); } }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* floating dock */}
      {/* <div className="fixed bottom-5 inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
        <div className={`${glassShell} pointer-events-auto rounded-full p-1.5 flex items-center gap-1`}>
          {step === 2 && (
            <button onClick={() => setStep(1)} className="flex items-center gap-1 pl-3 pr-4 py-2.5 rounded-full text-[13px] font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors" style={ui}>
              <ChevronLeft size={16} /> Back
            </button>
          )}
          {files.length > 0 && (
            <span className="px-4 text-[12.5px] text-zinc-400 dark:text-zinc-500 whitespace-nowrap">
              {files.length} {files.length === 1 ? 'piece' : 'pieces'}
            </span>
          )}
          {step === 1 ? (
            <button
              onClick={handleNextStepClick}
              className={`flex items-center gap-1.5 pl-6 pr-4 py-2.5 rounded-full text-[13px] font-semibold transition-all ${files.length > 0 ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 active:scale-95' : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400'}`}
              style={ui}
            >
              Next <ChevronRight size={16} />
            </button>
          ) : (
            <button
              onClick={handlePublish}
              disabled={uploadProgress.isOpen}
              className="flex items-center gap-1.5 pl-7 pr-5 py-2.5 rounded-full text-[13px] font-semibold bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={ui}
            >
              {uploadProgress.isOpen ? (<><Loader2 size={15} className="animate-spin" /> Publishing…</>) : (<>Publish <ChevronRight size={16} /></>)}
            </button>
          )}
        </div>
      </div> */}
      <div className="fixed bottom-5 inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
        <div className={`${glassShell} pointer-events-auto rounded-full p-1.5 flex items-center gap-1`}>
          {step === 2 && (
            <button
              onClick={() => setStep(1)}
              className="flex items-center gap-1 pl-3 pr-4 py-2.5 rounded-full text-[13px] font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
              style={ui}
            >
              <ChevronLeft size={16} /> Back
            </button>
          )}
          {files.length > 0 && (
            <span className="px-4 text-[12.5px] text-zinc-400 dark:text-zinc-500 whitespace-nowrap">
              {files.length} {files.length === 1 ? 'piece' : 'pieces'}
            </span>
          )}
          {step === 1 ? (
            <button
              onClick={handleNextStepClick}
              className={`flex items-center gap-1.5 pl-6 pr-4 py-2.5 rounded-full text-[13px] font-semibold transition-all ${
                files.length > 0
                  ? 'bg-[#5C1A24] hover:bg-[#4a1520] text-white shadow-sm shadow-[#5C1A24]/20 dark:bg-[#822637] dark:hover:bg-[#962d40] active:scale-95'
                  : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400'
              }`}
              style={ui}
            >
              Next <ChevronRight size={16} />
            </button>
          ) : (
            <button
              onClick={handlePublish}
              disabled={uploadProgress.isOpen}
              className="flex items-center gap-1.5 pl-7 pr-5 py-2.5 rounded-full text-[13px] font-semibold bg-[#5C1A24] hover:bg-[#4a1520] text-white shadow-sm shadow-[#5C1A24]/20 dark:bg-[#822637] dark:hover:bg-[#962d40] active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={ui}
            >
              {uploadProgress.isOpen ? (
                <>
                  <Loader2 size={15} className="animate-spin" /> Publishing…
                </>
              ) : (
                <>
                  Publish <ChevronRight size={16} />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Upload;
