// // // import React, { useState } from 'react';
// // // import { motion, AnimatePresence } from 'framer-motion';
// // // import { useNavigate, Link } from 'react-router-dom';
// // // import { 
// // //   ArrowRight, 
// // //   ArrowLeft, 
// // //   Image as ImageIcon, 
// // //   Upload, 
// // //   Plus, 
// // //   X, 
// // //   Shield, 
// // //   CheckCircle2,
// // //   Globe,
// // //   Lock,
// // //   Camera,
// // //   User,
// // //   HeartHandshake,
// // //   Tag
// // // } from 'lucide-react';
// // // import { Toaster, toast } from 'sonner';
// // // import { createCommunity } from '../../service/community.service';
// // // import BrandLogo from '../../components/common/BrandLogo';


// // // const CreateCommunityPage = () => {
// // //   const navigate = useNavigate();
// // //   const [step, setStep] = useState(1);
// // //   const [isSubmitting, setIsSubmitting] = useState(false);

// // //   // New state specifically for the tag input field
// // //   const [tagInput, setTagInput] = useState('');

// // //   const [formData, setFormData] = useState({
// // //     name: '',
// // //     description: '',
// // //     tags: [], // Added tags array
// // //     cover: null,      
// // //     coverPreview: '', 
// // //     logo: null,     
// // //     logoPreview: '', 
// // //     privacy: 'public',
// // //     rules: ['Be respectful to fellow artists', 'No AI-generated content without tags'],
// // //   });

// // //   // --- Handlers ---

// // //   const handleChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setFormData((prev) => ({ ...prev, [name]: value }));
// // //   };

// // //   const handleFileChange = (e, field) => {
// // //     const file = e.target.files[0];
// // //     if (file) {
// // //       const previewUrl = URL.createObjectURL(file);
// // //       setFormData((prev) => ({
// // //         ...prev,
// // //         [field]: file,
// // //         [`${field}Preview`]: previewUrl
// // //       }));
// // //     }
// // //   };

// // //   // --- Tag Handlers ---
// // //   const handleTagAdd = (e) => {
// // //     if (e.key === 'Enter') {
// // //       e.preventDefault();
// // //       const newTag = tagInput.trim().toLowerCase();
      
// // //       if (newTag && formData.tags.length < 5) {
// // //         if (!formData.tags.includes(newTag)) {
// // //           setFormData((prev) => ({ ...prev, tags: [...prev.tags, newTag] }));
// // //         } else {
// // //           toast.info('Tag already added');
// // //         }
// // //         setTagInput(''); // Clear input after adding
// // //       } else if (formData.tags.length >= 5) {
// // //         toast.warning('Maximum of 5 tags allowed');
// // //       }
// // //     }
// // //   };

// // //   const removeTag = (indexToRemove) => {
// // //     setFormData((prev) => ({
// // //       ...prev,
// // //       tags: prev.tags.filter((_, index) => index !== indexToRemove)
// // //     }));
// // //   };

// // //   // --- Rule Handlers ---
// // //   const handleRuleChange = (index, value) => {
// // //     const newRules = [...formData.rules];
// // //     newRules[index] = value;
// // //     setFormData((prev) => ({ ...prev, rules: newRules }));
// // //   };

// // //   const addRule = () => {
// // //     setFormData((prev) => ({ ...prev, rules: [...prev.rules, ''] }));
// // //   };

// // //   const removeRule = (index) => {
// // //     setFormData((prev) => ({
// // //       ...prev,
// // //       rules: prev.rules.filter((_, i) => i !== index),
// // //     }));
// // //   };

// // //   // --- Validation & Navigation ---

// // //   const validateStep = () => {
// // //     if (step === 1) {
// // //       if (!formData.logo) {
// // //         toast.error('A community logo is required');
// // //         return false;
// // //       }

// // //       if (!formData.name.trim()) {
// // //         toast.error('Community name is required');
// // //         return false;
// // //       }
// // //       if (!formData.description.trim()) {
// // //         toast.error('Community description is required');
// // //         return false;
// // //       }
// // //       if (!formData.coverPreview) {
// // //         toast.info('Adding a cover image is recommended!');
// // //       }
// // //     }
// // //     if (step === 2) {
// // //       const validRules = formData.rules.filter(rule => rule.trim() !== '');
// // //       if (validRules.length === 0) {
// // //         toast.error('Please add at least one community rule');
// // //         return false;
// // //       }
// // //     }
// // //     return true;
// // //   };

// // //   const nextStep = () => {
// // //     if (validateStep()) setStep((prev) => prev + 1);
// // //   };

// // //   const prevStep = () => setStep((prev) => prev - 1);

// // // const handleSubmit = async () => {
// // //   // ✅ Check all required fields
// // //   if (!formData.name || formData.name.trim() === "") {
// // //     toast.error("Community name is required");
// // //     return;
// // //   }

// // //   if (!formData.description || formData.description.trim() === "") {
// // //     toast.error("Community description is required");
// // //     return;
// // //   }

// // //   if (!formData.logo) {
// // //     toast.error("Please upload a community logo before launching.");
// // //     return;
// // //   }

// // //   if (!validateStep()) return; 

// // //   setIsSubmitting(true);
// // //   const toastId = toast.loading('Launching your community...');

// // //   try {
// // //     const payload = {
// // //       name: formData.name.trim(),
// // //       description: formData.description.trim(),
// // //       privacy: formData.privacy,
// // //       tags: formData.tags,
// // //       rules: formData.rules,
// // //       logo: formData.logo,
// // //       coverImage: formData.cover || null
// // //     }

// // //     const response = await createCommunity(payload);
// // //     toast.success('Community published successfully!', { id: toastId });
    
// // //     const slug = formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
// // //     navigate(`/community/${slug}`);
    
// // //   } catch (error) {
// // //     console.error('Error creating community:', error);
// // //     const errorMessage = error.message || 'Failed to create community. Please try again.';
// // //     toast.error(errorMessage, { id: toastId });
// // //   } finally {
// // //     setIsSubmitting(false);
// // //   }
// // // };

// // //   return (
// // //     <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100 font-sans selection:bg-zinc-200 dark:selection:bg-zinc-800">
// // //       <Toaster position="top-center" richColors theme="system" />
      
// // //       {/* Navbar with Logo and Icons */}
// // //       <header>
// // //         <nav className="fixed top-0 h-16 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-black/80 backdrop-blur-md z-50 flex items-center justify-between px-6">
// // //           <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
// // //             <BrandLogo/>
            
// // //             <div className="flex items-center gap-5 text-zinc-500">
// // //               <Link to="/community" className="hover:text-black dark:hover:text-white transition-colors" title="Communities">
// // //                 <HeartHandshake size={20} />
// // //               </Link>
// // //               <Link to="/profile" className="hover:text-black dark:hover:text-white transition-colors" title="Account">
// // //                 <User size={20} />
// // //               </Link>
// // //             </div>
// // //           </div>
// // //         </nav>
// // //       </header>

// // //       <div className="max-w-2xl mx-auto pt-32 pb-20 px-6">
        
// // //         {/* Progress Indicator */}
// // //         <div className="flex gap-2 mb-12">
// // //           {[1, 2, 3].map((i) => (
// // //             <div 
// // //               key={i} 
// // //               className={`h-1 flex-1 rounded-full transition-all duration-500 ${
// // //                 step >= i ? 'bg-zinc-900 dark:bg-white' : 'bg-zinc-200 dark:bg-zinc-800'
// // //               }`} 
// // //             />
// // //           ))}
// // //         </div>

// // //         <div>
// // //           <AnimatePresence mode="wait">
            
// // //             {/* --- STEP 1: IDENTITY --- */}
// // //             {step === 1 && (
// // //               <motion.div
// // //                 key="step1"
// // //                 initial={{ opacity: 0, x: 20 }}
// // //                 animate={{ opacity: 1, x: 0 }}
// // //                 exit={{ opacity: 0, x: -20 }}
// // //                 className="space-y-8"
// // //               >
// // //                 <div>
// // //                   <h1 className="text-3xl font-bold tracking-tight mb-2">Community Identity</h1>
// // //                   <p className="text-zinc-500">Define the visual look and feel of your new space.</p>
// // //                 </div>

// // //                 {/* Cover Image Upload */}
// // //                 <div className="space-y-2">
// // //                   <label className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Cover Image</label>
// // //                   <div className="relative group h-48 w-full bg-zinc-100 dark:bg-zinc-900 border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-xl overflow-hidden transition-colors hover:border-zinc-400 dark:hover:border-zinc-500">
// // //                     {formData.coverPreview ? (
// // //                       <div className="w-full h-full relative">
// // //                         <img src={formData.coverPreview} alt="Cover" className="w-full h-full object-cover" />
// // //                         <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
// // //                           <p className="text-white font-medium flex items-center gap-2"><Camera size={20}/> Change Cover</p>
// // //                         </div>
// // //                       </div>
// // //                     ) : (
// // //                       <div className="flex flex-col items-center justify-center h-full text-zinc-400 pointer-events-none">
// // //                         <ImageIcon size={32} className="mb-2" />
// // //                         <span className="text-sm font-medium text-zinc-600 dark:text-zinc-300">Click to upload cover</span>
// // //                         <span className="text-xs mt-1">1200 x 400 recommended</span>
// // //                       </div>
// // //                     )}
// // //                     <input
// // //                       type="file"
// // //                       accept="image/*"
// // //                       onChange={(e) => handleFileChange(e, 'cover')} 
// // //                       className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
// // //                     />
// // //                   </div>
// // //                 </div>

// // //                 <div className="flex flex-col sm:flex-row gap-6 items-start">
// // //                   {/* Logo/Avatar Upload */}
// // //                   <div className="space-y-2 shrink-0">
// // //                     <label className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Logo</label>
// // //                     <div className="relative group w-24 h-24 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center overflow-hidden">
// // //                       {formData.logoPreview ? (
// // //                         <div className="w-full h-full relative">
// // //                           <img src={formData.logoPreview} alt="Logo" className="w-full h-full object-cover" />
// // //                           <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
// // //                             <Upload size={16} className="text-white" />
// // //                           </div>
// // //                         </div>
// // //                       ) : (
// // //                         <div className="pointer-events-none">
// // //                           <Upload size={24} className="text-zinc-400" />
// // //                         </div>
// // //                       )}
// // //                       <input
// // //                         type="file"
// // //                         accept="image/*"
// // //                         onChange={(e) => handleFileChange(e, 'logo')}
// // //                         className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
// // //                       />
// // //                     </div>
// // //                   </div>

// // //                   <div className="flex-1 space-y-6 w-full">
// // //                     {/* Name */}
// // //                     <div className="space-y-2">
// // //                       <label className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Name</label>
// // //                       <input
// // //                         type="text"
// // //                         name="name"
// // //                         value={formData.name}
// // //                         onChange={handleChange}
// // //                         placeholder="e.g. Minimalist Designers"
// // //                         className="w-full text-2xl font-bold bg-transparent border-b border-zinc-300 dark:border-zinc-700 py-2 focus:outline-none focus:border-black dark:focus:border-white placeholder:text-zinc-300 dark:placeholder:text-zinc-700 transition-colors"
// // //                         onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); nextStep(); } }}
// // //                       />
// // //                     </div>

// // //                     {/* Description */}
// // //                     <div className="space-y-2">
// // //                       <label className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Description</label>
// // //                       <textarea
// // //                         name="description"
// // //                         value={formData.description}
// // //                         onChange={handleChange}
// // //                         rows={3}
// // //                         placeholder="What is this community about?"
// // //                         className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-3 text-sm focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition-all resize-none"
// // //                       />
// // //                     </div>

// // //                     {/* Tags Section */}
// // //                     <div className="space-y-2">
// // //                       <div className="flex justify-between items-center">
// // //                         <label className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Tags</label>
// // //                         <span className="text-xs text-zinc-400">{formData.tags.length}/5</span>
// // //                       </div>
                      
// // //                       {/* Display added tags */}
// // //                       {formData.tags.length > 0 && (
// // //                         <div className="flex flex-wrap gap-2 mb-3">
// // //                           {formData.tags.map((tag, index) => (
// // //                             <span 
// // //                               key={index} 
// // //                               className="bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 px-3 py-1 rounded-md text-sm flex items-center gap-1.5 transition-colors"
// // //                             >
// // //                               #{tag}
// // //                               <button 
// // //                                 type="button" 
// // //                                 onClick={() => removeTag(index)}
// // //                                 className="hover:text-red-500 focus:outline-none"
// // //                               >
// // //                                 <X size={14} />
// // //                               </button>
// // //                             </span>
// // //                           ))}
// // //                         </div>
// // //                       )}

// // //                       {/* Tag Input */}
// // //                       <input
// // //                         type="text"
// // //                         value={tagInput}
// // //                         onChange={(e) => setTagInput(e.target.value)}
// // //                         onKeyDown={handleTagAdd}
// // //                         disabled={formData.tags.length >= 5}
// // //                         placeholder={formData.tags.length >= 5 ? "Maximum tags reached" : "Press Enter to add tags (e.g. painting, modern)"}
// // //                         className="w-full bg-transparent border-b border-zinc-300 dark:border-zinc-700 py-2 text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors disabled:opacity-50"
// // //                       />
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //               </motion.div>
// // //             )}

// // //             {/* --- STEP 2: GUIDELINES --- */}
// // //             {step === 2 && (
// // //               <motion.div
// // //                 key="step2"
// // //                 initial={{ opacity: 0, x: 20 }}
// // //                 animate={{ opacity: 1, x: 0 }}
// // //                 exit={{ opacity: 0, x: -20 }}
// // //                 className="space-y-8"
// // //               >
// // //                 <div>
// // //                   <h1 className="text-3xl font-bold tracking-tight mb-2">Guidelines & Privacy</h1>
// // //                   <p className="text-zinc-500">Set the rules and visibility of your space.</p>
// // //                 </div>

// // //                 <div className="grid grid-cols-2 gap-4">
// // //                   <button
// // //                     type="button"
// // //                     onClick={() => setFormData(prev => ({ ...prev, privacy: 'public' }))}
// // //                     className={`p-4 rounded-xl border flex flex-col items-center text-center gap-2 transition-all ${
// // //                       formData.privacy === 'public' 
// // //                         ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-black' 
// // //                         : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:border-zinc-400'
// // //                     }`}
// // //                   >
// // //                     <Globe size={24} />
// // //                     <span className="font-medium">Public</span>
// // //                   </button>
// // //                   <button
// // //                     type="button"
// // //                     onClick={() => setFormData(prev => ({ ...prev, privacy: 'private' }))}
// // //                     className={`p-4 rounded-xl border flex flex-col items-center text-center gap-2 transition-all ${
// // //                       formData.privacy === 'private' 
// // //                         ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-black' 
// // //                         : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:border-zinc-400'
// // //                     }`}
// // //                   >
// // //                     <Lock size={24} />
// // //                     <span className="font-medium">Private</span>
// // //                   </button>
// // //                 </div>

// // //                 <div className="space-y-4">
// // //                   <div className="flex justify-between items-center">
// // //                     <label className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Community Rules</label>
// // //                   </div>
                  
// // //                   {formData.rules.map((rule, index) => (
// // //                     <motion.div 
// // //                       key={index}
// // //                       initial={{ opacity: 0, y: 10 }}
// // //                       animate={{ opacity: 1, y: 0 }}
// // //                       className="flex gap-2"
// // //                     >
// // //                       <div className="flex items-center justify-center w-8 h-10 text-zinc-400 font-mono text-sm">
// // //                         {index + 1}.
// // //                       </div>
// // //                       <input
// // //                         type="text"
// // //                         value={rule}
// // //                         onChange={(e) => handleRuleChange(index, e.target.value)}
// // //                         placeholder="Enter a rule..."
// // //                         className="flex-1 bg-transparent border-b border-zinc-200 dark:border-zinc-800 py-2 focus:outline-none focus:border-zinc-900 dark:focus:border-white transition-colors"
// // //                         onKeyDown={(e) => { 
// // //                           if (e.key === 'Enter') {
// // //                             e.preventDefault();
// // //                             addRule();
// // //                           }
// // //                         }}
// // //                       />
// // //                       <button 
// // //                         type="button"
// // //                         onClick={() => removeRule(index)}
// // //                         className="text-zinc-400 hover:text-red-500 transition-colors px-2"
// // //                       >
// // //                         <X size={18} />
// // //                       </button>
// // //                     </motion.div>
// // //                   ))}
                  
// // //                   <button
// // //                     type="button"
// // //                     onClick={addRule}
// // //                     className="flex items-center gap-2 text-sm font-medium text-zinc-900 dark:text-white hover:opacity-70 transition-opacity mt-4 pl-10"
// // //                   >
// // //                     <Plus size={16} /> Add Rule
// // //                   </button>
// // //                 </div>
// // //               </motion.div>
// // //             )}

// // //             {/* --- STEP 3: REVIEW --- */}
// // //             {step === 3 && (
// // //               <motion.div
// // //                 key="step3"
// // //                 initial={{ opacity: 0, x: 20 }}
// // //                 animate={{ opacity: 1, x: 0 }}
// // //                 exit={{ opacity: 0, x: -20 }}
// // //                 className="space-y-8"
// // //               >
// // //                 <div>
// // //                   <h1 className="text-3xl font-bold tracking-tight mb-2">Review & Publish</h1>
// // //                   <p className="text-zinc-500">Take a final look before launching your community.</p>
// // //                 </div>

// // //                 <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden bg-white dark:bg-black shadow-lg">
// // //                   <div className="h-48 w-full bg-zinc-100 dark:bg-zinc-900 relative">
// // //                      {formData.coverPreview && <img src={formData.coverPreview} className="w-full h-full object-cover" alt="Cover" />}
// // //                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
// // //                   </div>
                  
// // //                   <div className="px-6 pb-6 -mt-10 relative">
// // //                     <div className="flex justify-between items-end">
// // //                       <div className="flex gap-4 items-end">
// // //                         <div className="w-24 h-24 rounded-xl bg-white dark:bg-zinc-900 p-1 shadow-md">
// // //                           {formData.logoPreview ? (
// // //                             <img src={formData.logoPreview} className="w-full h-full rounded-lg object-cover bg-zinc-200" alt="Avatar" />
// // //                           ) : (
// // //                             <div className="w-full h-full bg-zinc-100 dark:bg-zinc-800 rounded-lg flex items-center justify-center text-2xl">🎨</div>
// // //                           )}
// // //                         </div>
// // //                         <div className="mb-2">
// // //                            <h2 className="text-2xl font-bold text-white drop-shadow-md font-Quicksand">{formData.name}</h2>
// // //                            <div className="text-zinc-200 text-sm drop-shadow-md flex items-center justify-start gap-3 mt-1">
// // //                              <div className="flex items-center gap-1">
// // //                                {formData.privacy === 'public' ? <Globe size={12}/> : <Lock size={12}/>} 
// // //                                {formData.privacy.charAt(0).toUpperCase() + formData.privacy.slice(1)} Group
// // //                              </div>
// // //                            </div>
// // //                         </div>
// // //                       </div>
// // //                     </div>
                    
// // //                     <div className="mt-6 space-y-4">
// // //                       <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed whitespace-pre-wrap">
// // //                         {formData.description}
// // //                       </p>

// // //                       {/* Display Tags in Preview */}
// // //                       {formData.tags.length > 0 && (
// // //                         <div className="flex flex-wrap items-center gap-2">
// // //                           <Tag size={16} className="text-zinc-400 mr-1" />
// // //                           {formData.tags.map((tag, index) => (
// // //                             <span 
// // //                               key={index} 
// // //                               className="bg-zinc-100 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 px-2.5 py-1 rounded-md text-xs font-medium"
// // //                             >
// // //                               #{tag}
// // //                             </span>
// // //                           ))}
// // //                         </div>
// // //                       )}
                      
// // //                       <div className="bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-lg border border-zinc-100 dark:border-zinc-800 mt-4">
// // //                         <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2 flex items-center gap-2">
// // //                           <Shield size={12} /> Community Rules
// // //                         </h3>
// // //                         <ul className="list-disc list-inside text-sm text-zinc-600 dark:text-zinc-400 space-y-1">
// // //                           {formData.rules.filter(r => r.trim()).map((r, i) => (
// // //                             <li key={i}>{r}</li>
// // //                           ))}
// // //                         </ul>
// // //                       </div>
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //               </motion.div>
// // //             )}

// // //           </AnimatePresence>
          
// // //           {/* Form Actions */}
// // //           <div className="mt-12 flex justify-between items-center gap-4 pt-6 border-t border-zinc-200 dark:border-zinc-800">
// // //              {/* Back Button */}
// // //              {step > 1 && (
// // //                <button 
// // //                 type="button" 
// // //                 onClick={prevStep}
// // //                 disabled={isSubmitting}
// // //                 className="px-6 py-2 rounded-lg font-medium border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-600 dark:text-zinc-300 transition-colors flex items-center gap-2 disabled:opacity-50"
// // //                >
// // //                  <ArrowLeft size={18} /> Back
// // //                </button>
// // //              )}

// // //              {/* Dynamic spacing to keep Next button on the right if Back is missing */}
// // //              {step === 1 && <div />}

// // //              {/* Continue Button (Steps 1 & 2) vs Submit Button (Step 3) */}
// // //              {step < 3 ? (
// // //                <button 
// // //                 type="button" 
// // //                 onClick={nextStep}
// // //                 className="bg-zinc-900 dark:bg-white text-white dark:text-black px-6 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
// // //                >
// // //                  Continue <ArrowRight size={18} />
// // //                </button>
// // //              ) : (
// // //                <button 
// // //                 type="button" 
// // //                 onClick={handleSubmit}
// // //                 disabled={isSubmitting}
// // //                 className="bg-black dark:bg-white text-white dark:text-black px-6 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center gap-2 disabled:opacity-50"
// // //                >
// // //                  {isSubmitting ? 'Creating...' : 'Create Community'} 
// // //                  {!isSubmitting && <CheckCircle2 size={18} />}
// // //                </button>
// // //              )}
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default CreateCommunityPage;



// // import React, { useState } from 'react';
// // import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
// // import { useNavigate, Link } from 'react-router-dom';
// // import {
// //   ArrowRight, ArrowLeft, ImagePlus, Plus, X, Shield, Check,
// //   Globe, Lock, Camera, User, HeartHandshake, Hash, Users,
// // } from 'lucide-react';
// // import { Toaster, toast } from 'sonner';
// // import { createCommunity } from '../../service/community.service';
// // import BrandLogo from '../../components/common/BrandLogo';
// // import Header from '../../components/common/Header'

// // /* ------------------------------------------------------------------ */
// // /* TOKENS                                                             */
// // /* ------------------------------------------------------------------ */

// // const serif = { fontFamily: "'Playfair Display', Georgia, serif" };

// // const STEPS = [
// //   { id: 1, label: 'Identity' },
// //   { id: 2, label: 'Charter' },
// //   { id: 3, label: 'Launch' },
// // ];

// // const glass =
// //   'border border-zinc-200/80 bg-white/70 backdrop-blur-2xl backdrop-saturate-150 dark:border-zinc-800/80 dark:bg-zinc-900/60';

// // const primaryBtn =
// //   'inline-flex items-center gap-2 rounded-full bg-[#5C1A24] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#4a1520] active:scale-95 disabled:opacity-50 dark:bg-[#7a2535] dark:hover:bg-[#8c2c3f]';

// // const ghostBtn =
// //   'inline-flex items-center gap-2 rounded-full border border-zinc-200 px-5 py-2.5 text-sm font-bold text-zinc-600 transition hover:bg-zinc-100 active:scale-95 disabled:opacity-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900';

// // const labelCls = 'text-[13px] font-bold text-zinc-500 dark:text-zinc-400';

// // /* ------------------------------------------------------------------ */
// // /* LIVE PREVIEW - mirrors the card shown in the Community Hub         */
// // /* ------------------------------------------------------------------ */

// // function LivePreview({ data }) {
// //   const isPublic = data.privacy === 'public';

// //   return (
// //     <div className="overflow-hidden rounded-[1.75rem] border border-zinc-200/80 bg-white shadow-xl shadow-zinc-300/30 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-none">
// //       <div className="relative h-36 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
// //         {data.coverPreview ? (
// //           <img src={data.coverPreview} alt="Cover preview" className="h-full w-full object-cover" />
// //         ) : (
// //           <div className="absolute inset-0 bg-gradient-to-br from-zinc-200 via-zinc-100 to-[#e9d3d6] [background-size:16px_16px] dark:from-zinc-800 dark:via-zinc-800 dark:to-[#3a1a20]" />
// //         )}
// //         <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-bold text-zinc-900 backdrop-blur-md">
// //           {isPublic ? <Globe size={11} /> : <Lock size={11} />}
// //           {isPublic ? 'Public' : 'Private'}
// //         </span>
// //       </div>

// //       <div className="px-5 pb-5">
// //         <div className="-mt-8 mb-3 flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-zinc-100 shadow-sm dark:border-zinc-900 dark:bg-zinc-800">
// //           {data.logoPreview ? (
// //             <img src={data.logoPreview} alt="Logo preview" className="h-full w-full object-cover" />
// //           ) : (
// //             <Users size={22} className="text-zinc-400" />
// //           )}
// //         </div>

// //         <h3
// //           style={serif}
// //           className={`line-clamp-1 text-xl font-bold leading-tight ${
// //             data.name.trim() ? 'text-zinc-900 dark:text-white' : 'text-zinc-300 dark:text-zinc-600'
// //           }`}
// //         >
// //           {data.name.trim() || 'Your community name'}
// //         </h3>

// //         <p
// //           className={`mt-1.5 line-clamp-2 min-h-[2.5rem] text-sm ${
// //             data.description.trim() ? 'text-zinc-500 dark:text-zinc-400' : 'text-zinc-300 dark:text-zinc-600'
// //           }`}
// //         >
// //           {data.description.trim() || 'A line or two about what members will share here.'}
// //         </p>

// //         <div className="mt-3 flex min-h-[1.75rem] flex-wrap gap-1.5">
// //           {data.tags.map((tag) => (
// //             <span
// //               key={tag}
// //               className="flex items-center gap-1 rounded-md bg-zinc-100 px-2 py-1 text-[11px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
// //             >
// //               <Hash size={10} />
// //               {tag}
// //             </span>
// //           ))}
// //         </div>

// //         <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800/60">
// //           <span className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
// //             <Users size={14} /> 1 member
// //           </span>
// //           <span className="rounded-full bg-zinc-100 px-4 py-1.5 text-xs font-bold text-zinc-900 dark:bg-zinc-800 dark:text-white">
// //             View
// //           </span>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // /* ------------------------------------------------------------------ */
// // /* PAGE                                                               */
// // /* ------------------------------------------------------------------ */

// // const CreateCommunityPage = () => {
// //   const navigate = useNavigate();
// //   const [step, setStep] = useState(1);
// //   const [isSubmitting, setIsSubmitting] = useState(false);
// //   const [tagInput, setTagInput] = useState('');

// //   const [formData, setFormData] = useState({
// //     name: '',
// //     description: '',
// //     tags: [],
// //     cover: null,
// //     coverPreview: '',
// //     logo: null,
// //     logoPreview: '',
// //     privacy: 'public',
// //     rules: ['Be respectful to fellow artists', 'No AI-generated content without tags'],
// //   });

// //   /* ---------------- Handlers ---------------- */

// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData((prev) => ({ ...prev, [name]: value }));
// //   };

// //   const handleFileChange = (e, field) => {
// //     const file = e.target.files[0];
// //     if (!file) return;
// //     const previewUrl = URL.createObjectURL(file);
// //     setFormData((prev) => {
// //       if (prev[`${field}Preview`]) URL.revokeObjectURL(prev[`${field}Preview`]);
// //       return { ...prev, [field]: file, [`${field}Preview`]: previewUrl };
// //     });
// //     e.target.value = '';
// //   };

// //   const clearFile = (field) => {
// //     setFormData((prev) => {
// //       if (prev[`${field}Preview`]) URL.revokeObjectURL(prev[`${field}Preview`]);
// //       return { ...prev, [field]: null, [`${field}Preview`]: '' };
// //     });
// //   };

// //   const handleTagAdd = (e) => {
// //     if (e.key !== 'Enter') return;
// //     e.preventDefault();
// //     const newTag = tagInput.trim().toLowerCase();

// //     if (newTag && formData.tags.length < 5) {
// //       if (!formData.tags.includes(newTag)) {
// //         setFormData((prev) => ({ ...prev, tags: [...prev.tags, newTag] }));
// //       } else {
// //         toast.info('Tag already added');
// //       }
// //       setTagInput('');
// //     } else if (formData.tags.length >= 5) {
// //       toast.warning('Maximum of 5 tags allowed');
// //     }
// //   };

// //   const removeTag = (indexToRemove) =>
// //     setFormData((prev) => ({ ...prev, tags: prev.tags.filter((_, i) => i !== indexToRemove) }));

// //   const handleRuleChange = (index, value) => {
// //     const newRules = [...formData.rules];
// //     newRules[index] = value;
// //     setFormData((prev) => ({ ...prev, rules: newRules }));
// //   };

// //   const addRule = () => setFormData((prev) => ({ ...prev, rules: [...prev.rules, ''] }));

// //   const removeRule = (index) =>
// //     setFormData((prev) => ({ ...prev, rules: prev.rules.filter((_, i) => i !== index) }));

// //   /* ---------------- Validation & navigation ---------------- */

// //   const validateStep = () => {
// //     if (step === 1) {
// //       if (!formData.logo) {
// //         toast.error('A community logo is required');
// //         return false;
// //       }
// //       if (!formData.name.trim()) {
// //         toast.error('Community name is required');
// //         return false;
// //       }
// //       if (!formData.description.trim()) {
// //         toast.error('Community description is required');
// //         return false;
// //       }
// //       if (!formData.coverPreview) {
// //         toast.info('Adding a cover image is recommended!');
// //       }
// //     }
// //     if (step === 2) {
// //       const validRules = formData.rules.filter((rule) => rule.trim() !== '');
// //       if (validRules.length === 0) {
// //         toast.error('Please add at least one community rule');
// //         return false;
// //       }
// //     }
// //     return true;
// //   };

// //   const nextStep = () => {
// //     if (validateStep()) setStep((prev) => prev + 1);
// //   };

// //   const prevStep = () => setStep((prev) => prev - 1);

// //   const handleSubmit = async () => {
// //     if (!formData.name || formData.name.trim() === '') {
// //       toast.error('Community name is required');
// //       return;
// //     }
// //     if (!formData.description || formData.description.trim() === '') {
// //       toast.error('Community description is required');
// //       return;
// //     }
// //     if (!formData.logo) {
// //       toast.error('Please upload a community logo before launching.');
// //       return;
// //     }
// //     if (!validateStep()) return;

// //     setIsSubmitting(true);
// //     const toastId = toast.loading('Launching your community...');

// //     try {
// //       const payload = {
// //         name: formData.name.trim(),
// //         description: formData.description.trim(),
// //         privacy: formData.privacy,
// //         tags: formData.tags,
// //         rules: formData.rules,
// //         logo: formData.logo,
// //         coverImage: formData.cover || null,
// //       };

// //       const response = await createCommunity(payload);
// //       toast.success('Community published successfully!', { id: toastId });

// //       // The dashboard route fetches by id, so prefer the id returned by the API
// //       const created = response?.community || response?.data || response;
// //       const newId = created?._id || created?.id;
// //       const slug = formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
// //       navigate(`/community/${newId || slug}`);
// //     } catch (error) {
// //       console.error('Error creating community:', error);
// //       const errorMessage = error.message || 'Failed to create community. Please try again.';
// //       toast.error(errorMessage, { id: toastId });
// //     } finally {
// //       setIsSubmitting(false);
// //     }
// //   };

// //   /* ---------------- Derived ---------------- */

// //   const cleanRules = formData.rules.filter((r) => r.trim());
// //   const checklist = [
// //     { label: 'Logo', done: !!formData.logo },
// //     { label: 'Name', done: !!formData.name.trim() },
// //     { label: 'Description', done: !!formData.description.trim() },
// //     { label: 'Cover image', done: !!formData.coverPreview, optional: true },
// //     { label: 'Tags', done: formData.tags.length > 0, optional: true },
// //     { label: `${cleanRules.length} ${cleanRules.length === 1 ? 'rule' : 'rules'}`, done: cleanRules.length > 0 },
// //   ];

// //   /* ---------------- Render ---------------- */

// //   return (
// //     <MotionConfig reducedMotion="user">
// //       <div className="min-h-screen bg-zinc-50 font-Quicksand text-zinc-900 selection:bg-zinc-200 dark:bg-[#09090b] dark:text-zinc-100 dark:selection:bg-zinc-800">
// //         <Toaster position="top-center" richColors theme="system" />

// //         {/* Header */}
// //         {/* <header className={`fixed inset-x-0 top-0 z-50 h-16 border-x-0 border-t-0 ${glass}`}>
// //           <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-between px-5 sm:px-6">
// //             <BrandLogo />
// //             <div className="flex items-center gap-5 text-zinc-500">
// //               <Link to="/community" className="transition-colors hover:text-black dark:hover:text-white" title="Communities">
// //                 <HeartHandshake size={20} />
// //               </Link>
// //               <Link to="/profile" className="transition-colors hover:text-black dark:hover:text-white" title="Account">
// //                 <User size={20} />
// //               </Link>
// //             </div>
// //           </div>
// //         </header> */}
// //         <Header/>

// //         <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-32 pt-28 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-14 lg:pb-20">
// //           {/* ---------------- Editor ---------------- */}
// //           <div>
// //             {/* Stepper */}
// //             <ol className="mb-10 flex gap-3" aria-label="Progress">
// //               {STEPS.map((s) => (
// //                 <li key={s.id} className="flex flex-1 flex-col gap-2">
// //                   <span className="h-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
// //                     <motion.span
// //                       className="block h-full rounded-full bg-[#5C1A24] dark:bg-[#9c3a4a]"
// //                       initial={false}
// //                       animate={{ width: step >= s.id ? '100%' : '0%' }}
// //                       transition={{ duration: 0.5, ease: 'easeOut' }}
// //                     />
// //                   </span>
// //                   <button
// //                     type="button"
// //                     disabled={s.id > step || isSubmitting}
// //                     onClick={() => setStep(s.id)}
// //                     aria-current={step === s.id ? 'step' : undefined}
// //                     className={`w-fit text-left text-[13px] font-bold transition-colors ${
// //                       step === s.id
// //                         ? 'text-zinc-900 dark:text-white'
// //                         : s.id < step
// //                         ? 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
// //                         : 'cursor-default text-zinc-300 dark:text-zinc-700'
// //                     }`}
// //                   >
// //                     {s.label}
// //                   </button>
// //                 </li>
// //               ))}
// //             </ol>

// //             <AnimatePresence mode="wait">
// //               {/* ---------- STEP 1: IDENTITY ---------- */}
// //               {step === 1 && (
// //                 <motion.section
// //                   key="step1"
// //                   initial={{ opacity: 0, x: 16 }}
// //                   animate={{ opacity: 1, x: 0 }}
// //                   exit={{ opacity: 0, x: -16 }}
// //                   transition={{ duration: 0.25 }}
// //                 >
// //                   <h1 style={serif} className="text-3xl font-bold tracking-tight sm:text-4xl">
// //                     Give your community a face
// //                   </h1>
// //                   <p className="mt-2 max-w-md text-zinc-500">
// //                     Add a cover and logo, then name it. The card on the right updates as you type.
// //                   </p>

// //                   {/* Cover + logo, laid out like the final card */}
// //                   <div className="mt-8">
// //                     <div className="group relative h-44 w-full overflow-hidden rounded-3xl border-2 border-dashed border-zinc-300 bg-zinc-100 transition-colors hover:border-[#5C1A24]/60 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-[#9c3a4a]/70 sm:h-52">
// //                       {formData.coverPreview ? (
// //                         <>
// //                           <img src={formData.coverPreview} alt="Cover" className="h-full w-full object-cover" />
// //                           <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/45 opacity-0 transition-opacity group-hover:opacity-100">
// //                             <p className="flex items-center gap-2 text-sm font-semibold text-white">
// //                               <Camera size={18} /> Change cover
// //                             </p>
// //                           </div>
// //                         </>
// //                       ) : (
// //                         <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-1 text-zinc-400">
// //                           <ImagePlus size={28} />
// //                           <span className="text-sm font-semibold text-zinc-600 dark:text-zinc-300">Add a cover image</span>
// //                           <span className="text-xs">Wide images work best, around 1200 x 400</span>
// //                         </div>
// //                       )}
// //                       <input
// //                         type="file"
// //                         accept="image/*"
// //                         aria-label="Upload cover image"
// //                         onChange={(e) => handleFileChange(e, 'cover')}
// //                         className="absolute inset-0 z-20 h-full w-full cursor-pointer opacity-0"
// //                       />
// //                     </div>
// //                     {formData.coverPreview && (
// //                       <button
// //                         type="button"
// //                         onClick={() => clearFile('cover')}
// //                         className="mt-2 text-xs font-semibold text-zinc-500 hover:text-red-500"
// //                       >
// //                         Remove cover
// //                       </button>
// //                     )}

// //                     <div className="-mt-10 ml-5 flex items-end gap-4">
// //                       <div className="group relative z-30 h-20 w-20 shrink-0 overflow-hidden rounded-3xl border-4 border-zinc-50 bg-zinc-100 shadow-md dark:border-[#09090b] dark:bg-zinc-800">
// //                         {formData.logoPreview ? (
// //                           <>
// //                             <img src={formData.logoPreview} alt="Logo" className="h-full w-full object-cover" />
// //                             <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity group-hover:opacity-100">
// //                               <Camera size={16} className="text-white" />
// //                             </div>
// //                           </>
// //                         ) : (
// //                           <div className="pointer-events-none flex h-full w-full items-center justify-center">
// //                             <ImagePlus size={22} className="text-zinc-400" />
// //                           </div>
// //                         )}
// //                         <input
// //                           type="file"
// //                           accept="image/*"
// //                           aria-label="Upload logo"
// //                           onChange={(e) => handleFileChange(e, 'logo')}
// //                           className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
// //                         />
// //                       </div>
// //                       <p className="pb-2 text-xs text-zinc-500">
// //                         {formData.logo ? (
// //                           <button type="button" onClick={() => clearFile('logo')} className="font-semibold hover:text-red-500">
// //                             Remove logo
// //                           </button>
// //                         ) : (
// //                           'Logo (required)'
// //                         )}
// //                       </p>
// //                     </div>
// //                   </div>

// //                   <div className="mt-8 space-y-8">
// //                     <div>
// //                       <label htmlFor="cc-name" className={labelCls}>Name</label>
// //                       <input
// //                         id="cc-name"
// //                         type="text"
// //                         name="name"
// //                         value={formData.name}
// //                         onChange={handleChange}
// //                         maxLength={60}
// //                         placeholder="Minimalist Designers"
// //                         style={serif}
// //                         className="mt-1 w-full border-b border-zinc-300 bg-transparent py-2 text-3xl font-bold outline-none transition-colors placeholder:text-zinc-300 focus:border-[#5C1A24] dark:border-zinc-700 dark:placeholder:text-zinc-700 dark:focus:border-[#9c3a4a]"
// //                         onKeyDown={(e) => {
// //                           if (e.key === 'Enter') {
// //                             e.preventDefault();
// //                             nextStep();
// //                           }
// //                         }}
// //                       />
// //                     </div>

// //                     <div>
// //                       <div className="flex items-center justify-between">
// //                         <label htmlFor="cc-desc" className={labelCls}>Description</label>
// //                         <span className="text-xs text-zinc-400">{formData.description.length}/280</span>
// //                       </div>
// //                       <textarea
// //                         id="cc-desc"
// //                         name="description"
// //                         value={formData.description}
// //                         onChange={handleChange}
// //                         maxLength={280}
// //                         rows={3}
// //                         placeholder="What will members share and talk about here?"
// //                         className={`mt-2 w-full resize-none rounded-2xl p-4 text-sm outline-none transition focus:border-[#5C1A24]/60 focus:ring-2 focus:ring-[#5C1A24]/10 dark:focus:border-[#9c3a4a]/60 ${glass}`}
// //                       />
// //                     </div>

// //                     <div>
// //                       <div className="flex items-center justify-between">
// //                         <label htmlFor="cc-tags" className={labelCls}>Tags</label>
// //                         <span className="text-xs text-zinc-400">{formData.tags.length}/5</span>
// //                       </div>

// //                       {formData.tags.length > 0 && (
// //                         <div className="mt-3 flex flex-wrap gap-2">
// //                           <AnimatePresence initial={false}>
// //                             {formData.tags.map((tag, index) => (
// //                               <motion.span
// //                                 key={tag}
// //                                 layout
// //                                 initial={{ opacity: 0, scale: 0.85 }}
// //                                 animate={{ opacity: 1, scale: 1 }}
// //                                 exit={{ opacity: 0, scale: 0.85 }}
// //                                 className="flex items-center gap-1 rounded-full bg-zinc-200/70 py-1 pl-3 pr-1.5 text-sm font-medium dark:bg-zinc-800"
// //                               >
// //                                 #{tag}
// //                                 <button
// //                                   type="button"
// //                                   onClick={() => removeTag(index)}
// //                                   aria-label={`Remove tag ${tag}`}
// //                                   className="rounded-full p-0.5 text-zinc-500 hover:bg-zinc-300 hover:text-red-500 dark:hover:bg-zinc-700"
// //                                 >
// //                                   <X size={14} />
// //                                 </button>
// //                               </motion.span>
// //                             ))}
// //                           </AnimatePresence>
// //                         </div>
// //                       )}

// //                       <input
// //                         id="cc-tags"
// //                         type="text"
// //                         value={tagInput}
// //                         onChange={(e) => setTagInput(e.target.value)}
// //                         onKeyDown={handleTagAdd}
// //                         disabled={formData.tags.length >= 5}
// //                         placeholder={
// //                           formData.tags.length >= 5
// //                             ? 'Maximum tags reached'
// //                             : 'Type a tag and press Enter, e.g. watercolor'
// //                         }
// //                         className="mt-2 w-full border-b border-zinc-300 bg-transparent py-2 text-sm outline-none transition-colors focus:border-[#5C1A24] disabled:opacity-50 dark:border-zinc-700 dark:focus:border-[#9c3a4a]"
// //                       />
// //                     </div>
// //                   </div>
// //                 </motion.section>
// //               )}

// //               {/* ---------- STEP 2: CHARTER ---------- */}
// //               {step === 2 && (
// //                 <motion.section
// //                   key="step2"
// //                   initial={{ opacity: 0, x: 16 }}
// //                   animate={{ opacity: 1, x: 0 }}
// //                   exit={{ opacity: 0, x: -16 }}
// //                   transition={{ duration: 0.25 }}
// //                 >
// //                   <h1 style={serif} className="text-3xl font-bold tracking-tight sm:text-4xl">
// //                     Set the ground rules
// //                   </h1>
// //                   <p className="mt-2 max-w-md text-zinc-500">
// //                     Choose who can come in, then write the few rules every member agrees to.
// //                   </p>

// //                   <div className="mt-8 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Privacy">
// //                     {[
// //                       { id: 'public', icon: Globe, title: 'Public', text: 'Anyone can find the community and read its chat.' },
// //                       { id: 'private', icon: Lock, title: 'Private', text: 'Only approved members can view chat and posts.' },
// //                     ].map(({ id, icon: Icon, title, text }) => {
// //                       const active = formData.privacy === id;
// //                       return (
// //                         <button
// //                           key={id}
// //                           type="button"
// //                           role="radio"
// //                           aria-checked={active}
// //                           onClick={() => setFormData((prev) => ({ ...prev, privacy: id }))}
// //                           className={`flex flex-col items-start gap-2 rounded-3xl border p-5 text-left transition-all active:scale-[0.98] ${
// //                             active
// //                               ? 'border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-900'
// //                               : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600'
// //                           }`}
// //                         >
// //                           <Icon size={22} />
// //                           <span style={serif} className="text-lg font-bold">{title}</span>
// //                           <span className={`text-sm ${active ? 'opacity-80' : 'text-zinc-500'}`}>{text}</span>
// //                         </button>
// //                       );
// //                     })}
// //                   </div>

// //                   <div className="mt-10">
// //                     <h2 className={labelCls}>Community rules</h2>
// //                     <ol className="mt-3 space-y-1">
// //                       <AnimatePresence initial={false}>
// //                         {formData.rules.map((rule, index) => (
// //                           <motion.li
// //                             key={index}
// //                             layout
// //                             initial={{ opacity: 0, height: 0 }}
// //                             animate={{ opacity: 1, height: 'auto' }}
// //                             exit={{ opacity: 0, height: 0 }}
// //                             className="flex items-center gap-3 overflow-hidden"
// //                           >
// //                             <span style={serif} className="w-6 shrink-0 text-right text-lg italic text-[#5C1A24] dark:text-[#c98a94]">
// //                               {index + 1}
// //                             </span>
// //                             <input
// //                               type="text"
// //                               value={rule}
// //                               onChange={(e) => handleRuleChange(index, e.target.value)}
// //                               placeholder="Write a rule..."
// //                               aria-label={`Rule ${index + 1}`}
// //                               className="flex-1 border-b border-zinc-200 bg-transparent py-3 outline-none transition-colors focus:border-[#5C1A24] dark:border-zinc-800 dark:focus:border-[#9c3a4a]"
// //                               onKeyDown={(e) => {
// //                                 if (e.key === 'Enter') {
// //                                   e.preventDefault();
// //                                   addRule();
// //                                 }
// //                               }}
// //                             />
// //                             <button
// //                               type="button"
// //                               onClick={() => removeRule(index)}
// //                               aria-label={`Remove rule ${index + 1}`}
// //                               className="rounded-full p-2 text-zinc-400 transition-colors hover:text-red-500"
// //                             >
// //                               <X size={18} />
// //                             </button>
// //                           </motion.li>
// //                         ))}
// //                       </AnimatePresence>
// //                     </ol>
// //                     <button
// //                       type="button"
// //                       onClick={addRule}
// //                       className="mt-4 ml-9 flex items-center gap-2 text-sm font-bold text-[#5C1A24] hover:opacity-70 dark:text-[#c98a94]"
// //                     >
// //                       <Plus size={16} /> Add a rule
// //                     </button>
// //                   </div>
// //                 </motion.section>
// //               )}

// //               {/* ---------- STEP 3: LAUNCH ---------- */}
// //               {step === 3 && (
// //                 <motion.section
// //                   key="step3"
// //                   initial={{ opacity: 0, x: 16 }}
// //                   animate={{ opacity: 1, x: 0 }}
// //                   exit={{ opacity: 0, x: -16 }}
// //                   transition={{ duration: 0.25 }}
// //                 >
// //                   <h1 style={serif} className="text-3xl font-bold tracking-tight sm:text-4xl">
// //                     Ready to open the doors?
// //                   </h1>
// //                   <p className="mt-2 max-w-md text-zinc-500">
// //                     Check everything once more. You can still go back and change any part.
// //                   </p>

// //                   <ul className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3">
// //                     {checklist.map((item) => (
// //                       <li
// //                         key={item.label}
// //                         className={`flex items-center gap-2 rounded-2xl px-3 py-2.5 text-sm font-semibold ${glass} ${
// //                           item.done ? 'text-zinc-900 dark:text-white' : 'text-zinc-400'
// //                         }`}
// //                       >
// //                         <span
// //                           className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
// //                             item.done ? 'bg-[#5C1A24] text-white dark:bg-[#7a2535]' : 'border border-zinc-300 dark:border-zinc-700'
// //                           }`}
// //                         >
// //                           {item.done && <Check size={12} />}
// //                         </span>
// //                         {item.label}
// //                         {item.optional && !item.done && <span className="text-xs font-medium">(optional)</span>}
// //                       </li>
// //                     ))}
// //                   </ul>

// //                   {/* Preview on small screens (desktop shows it in the side column) */}
// //                   <div className="mt-8 lg:hidden">
// //                     <LivePreview data={formData} />
// //                   </div>

// //                   <div className={`mt-8 rounded-3xl p-6 ${glass}`}>
// //                     <h2 className="flex items-center gap-2 text-sm font-bold text-zinc-500">
// //                       <Shield size={15} /> Rules members agree to
// //                     </h2>
// //                     <ol className="mt-4 space-y-3">
// //                       {cleanRules.map((r, i) => (
// //                         <li key={i} className="flex gap-3 text-sm text-zinc-700 dark:text-zinc-300">
// //                           <span style={serif} className="w-5 shrink-0 text-right text-base italic text-[#5C1A24] dark:text-[#c98a94]">
// //                             {i + 1}
// //                           </span>
// //                           <span className="leading-relaxed">{r}</span>
// //                         </li>
// //                       ))}
// //                     </ol>
// //                   </div>
// //                 </motion.section>
// //               )}
// //             </AnimatePresence>

// //             {/* Actions */}
// //             <div
// //               className={`fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-x-0 border-b-0 p-3 px-5 lg:static lg:mt-12 lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none ${glass}`}
// //             >
// //               {step > 1 ? (
// //                 <button type="button" onClick={prevStep} disabled={isSubmitting} className={ghostBtn}>
// //                   <ArrowLeft size={16} /> Back
// //                 </button>
// //               ) : (
// //                 <span />
// //               )}

// //               {step < 3 ? (
// //                 <button type="button" onClick={nextStep} className={primaryBtn}>
// //                   Continue <ArrowRight size={16} />
// //                 </button>
// //               ) : (
// //                 <button type="button" onClick={handleSubmit} disabled={isSubmitting} className={primaryBtn}>
// //                   {isSubmitting ? 'Creating...' : 'Create community'}
// //                   {!isSubmitting && <Check size={16} />}
// //                 </button>
// //               )}
// //             </div>
// //           </div>

// //           {/* ---------------- Live preview (desktop) ---------------- */}
// //           <aside className="hidden lg:block">
// //             <div className="sticky top-28">
// //               <p className="mb-3 text-[13px] font-bold text-zinc-500 dark:text-zinc-400">
// //                 How it will look in the hub
// //               </p>
// //               <LivePreview data={formData} />
// //               <p className="mt-4 text-xs leading-relaxed text-zinc-400">
// //                 {step === 1 && 'Upload and type on the left. Nothing is published until you create the community.'}
// //                 {step === 2 && `${cleanRules.length} ${cleanRules.length === 1 ? 'rule' : 'rules'} set. Members see them on the About tab.`}
// //                 {step === 3 && 'This is the card people will find in the community hub.'}
// //               </p>
// //             </div>
// //           </aside>
// //         </div>
// //       </div>
// //     </MotionConfig>
// //   );
// // };

// // export default CreateCommunityPage;


// import React, { useState, useEffect, useRef } from 'react';
// import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
// import { useNavigate } from 'react-router-dom';
// import {
//   ArrowRight,
//   ArrowLeft,
//   ImagePlus,
//   Plus,
//   X,
//   Shield,
//   Check,
//   Globe,
//   Lock,
//   Camera,
//   Hash,
//   Users,
//   Eye,
//   Trash2,
//   RotateCcw,
//   LayoutGrid,
//   PanelTop,
//   Loader2,
//   CircleCheck,
// } from 'lucide-react';
// import { Toaster, toast } from 'sonner';
// import { createCommunity } from '../../service/community.service';
// import Header from '../../components/common/Header';

// /* ------------------------------------------------------------------ */
// /* TOKENS                                                             */
// /* ------------------------------------------------------------------ */

// const serif = { fontFamily: "'Playfair Display', Georgia, serif" };

// const INITIAL_RULES = [
//   'Be respectful to fellow artists',
//   'No AI-generated content without tags',
// ];

// const INITIAL_FORM = {
//   name: '',
//   description: '',
//   tags: [],
//   cover: null,
//   coverPreview: '',
//   logo: null,
//   logoPreview: '',
//   privacy: 'public',
//   rules: INITIAL_RULES,
// };

// const STEPS = [
//   { id: 1, num: '01', label: 'Identity' },
//   { id: 2, num: '02', label: 'Charter' },
//   { id: 3, num: '03', label: 'Launch' },
// ];

// /* Selective glass: used only on floating chrome, badges, and modals */
// const liquidGlass =
//   'border border-white/60 bg-white/75 shadow-[0_8px_30px_rgb(0,0,0,0.06)] ring-1 ring-inset ring-white/50 backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-zinc-900/70 dark:shadow-[0_12px_36px_rgb(0,0,0,0.45)] dark:ring-white/5';

// const glassBadge =
//   'border border-white/50 bg-white/80 text-zinc-900 shadow-sm ring-1 ring-inset ring-white/40 backdrop-blur-xl dark:border-white/15 dark:bg-zinc-950/65 dark:text-zinc-100 dark:ring-white/5';

// /* Crisp solid surfaces for focused writing & reading */
// const crispCard =
//   'border border-zinc-200/90 bg-white shadow-sm dark:border-zinc-800/90 dark:bg-zinc-900/90';

// const primaryBtn =
//   'inline-flex items-center justify-center gap-2 rounded-full bg-[#5C1A24] px-6 py-2.5 text-sm font-bold text-white shadow-sm shadow-[#5C1A24]/20 transition hover:bg-[#4a1520] active:scale-[0.97] disabled:opacity-50 dark:bg-[#822637] dark:hover:bg-[#962d40]';

// const ghostBtn =
//   'inline-flex items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-bold text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 active:scale-[0.97] disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/80';

// const labelCls = 'text-xs font-bold uppercase tracking-[0.14em] text-zinc-400 dark:text-zinc-500';

// /* ------------------------------------------------------------------ */
// /* LIVE PREVIEW CARD - mirrors the card shown in the Community Hub    */
// /* ------------------------------------------------------------------ */

// function LivePreview({ data, onExpand }) {
//   const isPublic = data.privacy === 'public';

//   return (
//     <div className="relative">
//       {/* Subtle ambient cover glow behind the card */}
//       <AnimatePresence>
//         {data.coverPreview && (
//           <motion.img
//             key={data.coverPreview}
//             src={data.coverPreview}
//             alt=""
//             aria-hidden="true"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 0.35 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.6 }}
//             className="pointer-events-none absolute -inset-3 -z-10 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] rounded-[2.5rem] object-cover blur-2xl saturate-150 dark:opacity-25"
//           />
//         )}
//       </AnimatePresence>

//       <div className="overflow-hidden rounded-[1.85rem] border border-zinc-200/80 bg-white/95 shadow-xl shadow-zinc-900/5 ring-1 ring-inset ring-white/60 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/95 dark:shadow-black/40 dark:ring-white/5">
//         <div className="relative h-36 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800/80">
//           {data.coverPreview ? (
//             <>
//               <img
//                 src={data.coverPreview}
//                 alt="Cover preview"
//                 className="h-full w-full object-cover"
//               />
//               <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
//             </>
//           ) : (
//             <div className="absolute inset-0 bg-gradient-to-br from-zinc-100 via-zinc-50 to-[#f2e2e4] dark:from-zinc-800 dark:via-zinc-900 dark:to-[#2e151a]" />
//           )}

//           <div
//             className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${glassBadge}`}
//           >
//             {isPublic ? <Globe size={11} /> : <Lock size={11} />}
//             {isPublic ? 'Public' : 'Private'}
//           </div>

//           {onExpand && (
//             <button
//               type="button"
//               onClick={onExpand}
//               title="Open full preview"
//               className={`absolute right-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition hover:scale-105 active:scale-95 ${glassBadge}`}
//             >
//               <Eye size={11} /> Preview
//             </button>
//           )}
//         </div>

//         <div className="px-5 pb-5">
//           <div className="-mt-8 mb-3 flex items-end justify-between">
//             <div className="relative z-10 flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-zinc-100 shadow-md dark:border-zinc-900 dark:bg-zinc-800">
//               {data.logoPreview ? (
//                 <img
//                   src={data.logoPreview}
//                   alt="Logo preview"
//                   className="h-full w-full object-cover"
//                 />
//               ) : (
//                 <Users size={22} className="text-zinc-400" />
//               )}
//             </div>
//           </div>

//           <h3
//             style={serif}
//             className={`line-clamp-1 text-xl font-bold leading-tight ${
//               data.name.trim()
//                 ? 'text-zinc-900 dark:text-white'
//                 : 'text-zinc-300 dark:text-zinc-600'
//             }`}
//           >
//             {data.name.trim() || 'Your community name'}
//           </h3>

//           <p
//             className={`mt-1.5 line-clamp-2 min-h-[2.5rem] text-sm leading-relaxed ${
//               data.description.trim()
//                 ? 'text-zinc-500 dark:text-zinc-400'
//                 : 'text-zinc-300 dark:text-zinc-600'
//             }`}
//           >
//             {data.description.trim() ||
//               'A line or two about what members will share here.'}
//           </p>

//           <div className="mt-3 flex min-h-[1.75rem] flex-wrap gap-1.5">
//             {data.tags.map((tag) => (
//               <span
//                 key={tag}
//                 className="inline-flex items-center gap-0.5 rounded-full border border-zinc-200/80 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-600 dark:border-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-300"
//               >
//                 <Hash size={10} className="opacity-60" />
//                 {tag}
//               </span>
//             ))}
//           </div>

//           <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3.5 dark:border-zinc-800/70">
//             <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
//               <Users size={14} /> 1 member
//             </div>
//             <span className="rounded-full bg-zinc-900 px-4 py-1.5 text-xs font-bold text-white dark:bg-white dark:text-zinc-950">
//               View
//             </span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ------------------------------------------------------------------ */
// /* FULL PREVIEW MODAL (Hub Card + Mini Community Page Header)         */
// /* ------------------------------------------------------------------ */

// function PreviewModal({ open, onClose, data, cleanRules }) {
//   const [tab, setTab] = useState('page');
//   const isPublic = data.privacy === 'public';
//   const slug =
//     data.name
//       .trim()
//       .toLowerCase()
//       .replace(/[^a-z0-9]+/g, '-')
//       .replace(/^-|-$/g, '') || 'your-community';

//   useEffect(() => {
//     if (!open) return;
//     const onKey = (e) => {
//       if (e.key === 'Escape') onClose();
//     };
//     window.addEventListener('keydown', onKey);
//     return () => window.removeEventListener('keydown', onKey);
//   }, [open, onClose]);

//   return (
//     <AnimatePresence>
//       {open && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           transition={{ duration: 0.2 }}
//           onClick={onClose}
//           className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/45 p-4 backdrop-blur-md sm:p-6"
//           role="dialog"
//           aria-modal="true"
//           aria-label="Community preview"
//         >
//           <motion.div
//             initial={{ opacity: 0, scale: 0.96, y: 12 }}
//             animate={{ opacity: 1, scale: 1, y: 0 }}
//             exit={{ opacity: 0, scale: 0.96, y: 12 }}
//             transition={{ duration: 0.22, ease: 'easeOut' }}
//             onClick={(e) => e.stopPropagation()}
//             className={`flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-[2rem] ${liquidGlass}`}
//           >
//             {/* Modal Top Bar */}
//             <div className="flex items-center justify-between gap-3 border-b border-zinc-200/70 px-5 py-3.5 dark:border-zinc-800/80">
//               <div className="inline-flex rounded-full border border-zinc-200/80 bg-zinc-100/80 p-1 dark:border-zinc-800 dark:bg-zinc-950/70">
//                 {[
//                   { id: 'page', label: 'Page View', icon: PanelTop },
//                   { id: 'card', label: 'Hub Card', icon: LayoutGrid },
//                 ].map(({ id, label, icon: Icon }) => {
//                   const active = tab === id;
//                   return (
//                     <button
//                       key={id}
//                       type="button"
//                       onClick={() => setTab(id)}
//                       className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
//                         active
//                           ? 'text-white dark:text-zinc-950'
//                           : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
//                       }`}
//                     >
//                       {active && (
//                         <motion.span
//                           layoutId="previewModalTab"
//                           transition={{ type: 'spring', stiffness: 400, damping: 32 }}
//                           className="absolute inset-0 -z-10 rounded-full bg-zinc-900 dark:bg-white"
//                         />
//                       )}
//                       <Icon size={13} />
//                       {label}
//                     </button>
//                   );
//                 })}
//               </div>

//               <button
//                 type="button"
//                 onClick={onClose}
//                 aria-label="Close preview"
//                 className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200/80 bg-white/80 text-zinc-500 transition hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-white"
//               >
//                 <X size={16} />
//               </button>
//             </div>

//             {/* Modal Content */}
//             <div className="overflow-y-auto p-5 sm:p-7">
//               {tab === 'card' ? (
//                 <div className="mx-auto max-w-sm py-3">
//                   <LivePreview data={data} />
//                   <p className="mt-4 text-center text-xs text-zinc-500 dark:text-zinc-400">
//                     This is how your community appears in the discovery hub.
//                   </p>
//                 </div>
//               ) : (
//                 <div className={`overflow-hidden rounded-3xl ${crispCard}`}>
//                   {/* Simulated Community Page Banner */}
//                   <div className="relative h-44 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
//                     {data.coverPreview ? (
//                       <>
//                         <img
//                           src={data.coverPreview}
//                           alt="Banner"
//                           className="h-full w-full object-cover"
//                         />
//                         <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />
//                       </>
//                     ) : (
//                       <div className="h-full w-full bg-gradient-to-br from-zinc-200 via-zinc-100 to-[#eed9dc] dark:from-zinc-800 dark:via-zinc-900 dark:to-[#32161b]" />
//                     )}

//                     <div
//                       className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${glassBadge}`}
//                     >
//                       {isPublic ? <Globe size={12} /> : <Lock size={12} />}
//                       {isPublic ? 'Public Community' : 'Private Community'}
//                     </div>
//                   </div>

//                   {/* Simulated Identity + About + Rules */}
//                   <div className="px-6 pb-6">
//                     <div className="-mt-10 flex flex-wrap items-end justify-between gap-4">
//                       <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-3xl border-4 border-white bg-zinc-100 shadow-lg dark:border-zinc-900 dark:bg-zinc-800">
//                         {data.logoPreview ? (
//                           <img
//                             src={data.logoPreview}
//                             alt="Logo"
//                             className="h-full w-full object-cover"
//                           />
//                         ) : (
//                           <Users size={26} className="text-zinc-400" />
//                         )}
//                       </div>

//                       {/* <span className="rounded-full bg-[#5C1A24] px-5 py-2 text-xs font-bold text-white dark:bg-[#822637]">
//                         Join Community
//                       </span> */}
//                     </div>

//                     <div className="mt-4">
//                       <h2
//                         style={serif}
//                         className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white"
//                       >
//                         {data.name.trim() || 'Your community name'}
//                       </h2>
//                       <p className="mt-0.5 font-mono text-xs text-zinc-400">
//                         /community/{slug}
//                       </p>
//                       <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
//                         {data.description.trim() ||
//                           'Your community description will appear here for visitors and members.'}
//                       </p>

//                       {data.tags.length > 0 && (
//                         <div className="mt-4 flex flex-wrap gap-1.5">
//                           {data.tags.map((tag) => (
//                             <span
//                               key={tag}
//                               className="inline-flex items-center gap-0.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-800/70 dark:text-zinc-300"
//                             >
//                               <Hash size={10} />
//                               {tag}
//                             </span>
//                           ))}
//                         </div>
//                       )}
//                     </div>

//                     {/* Charter Preview */}
//                     <div className="mt-6 border-t border-zinc-100 pt-5 dark:border-zinc-800">
//                       <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
//                         <Shield size={13} /> Community Charter ({cleanRules.length})
//                       </h3>
//                       {cleanRules.length > 0 ? (
//                         <ol className="mt-3 space-y-2">
//                           {cleanRules.map((r, i) => (
//                             <li
//                               key={i}
//                               className="flex gap-3 text-sm text-zinc-700 dark:text-zinc-300"
//                             >
//                               <span
//                                 style={serif}
//                                 className="w-5 shrink-0 text-right italic text-[#5C1A24] dark:text-[#d08b96]"
//                               >
//                                 {i + 1}.
//                               </span>
//                               <span>{r}</span>
//                             </li>
//                           ))}
//                         </ol>
//                       ) : (
//                         <p className="mt-2 text-xs italic text-zinc-400">
//                           No rules added yet.
//                         </p>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </motion.div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// }

// /* ------------------------------------------------------------------ */
// /* DISCARD CONFIRMATION MODAL                                         */
// /* ------------------------------------------------------------------ */

// function DiscardModal({ open, onClose, onReset, onLeave }) {
//   useEffect(() => {
//     if (!open) return;
//     const onKey = (e) => {
//       if (e.key === 'Escape') onClose();
//     };
//     window.addEventListener('keydown', onKey);
//     return () => window.removeEventListener('keydown', onKey);
//   }, [open, onClose]);

//   return (
//     <AnimatePresence>
//       {open && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           transition={{ duration: 0.18 }}
//           onClick={onClose}
//           className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/45 p-4 backdrop-blur-md"
//           role="dialog"
//           aria-modal="true"
//           aria-label="Discard draft"
//         >
//           <motion.div
//             initial={{ opacity: 0, scale: 0.95, y: 10 }}
//             animate={{ opacity: 1, scale: 1, y: 0 }}
//             exit={{ opacity: 0, scale: 0.95, y: 10 }}
//             transition={{ duration: 0.2 }}
//             onClick={(e) => e.stopPropagation()}
//             className={`w-full max-w-sm rounded-[1.75rem] p-6 ${liquidGlass}`}
//           >
//             <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-500/10 text-red-600 dark:text-red-400">
//               <Trash2 size={20} />
//             </div>

//             <h2 style={serif} className="mt-4 text-2xl font-bold text-zinc-900 dark:text-white">
//               Discard this draft?
//             </h2>
//             <p className="mt-1.5 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
//               Your uploaded images, name, and rules have not been published yet. Choose whether to start fresh or leave.
//             </p>

//             <div className="mt-6 flex flex-col gap-2">
//               <button
//                 type="button"
//                 onClick={onLeave}
//                 className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-700 active:scale-[0.98]"
//               >
//                 <Trash2 size={15} /> Discard &amp; leave
//               </button>

//               <button
//                 type="button"
//                 onClick={onReset}
//                 className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white/90 px-4 py-2.5 text-sm font-bold text-zinc-800 transition hover:bg-zinc-100 active:scale-[0.98] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
//               >
//                 <RotateCcw size={15} /> Reset form &amp; start fresh
//               </button>

//               <button
//                 type="button"
//                 onClick={onClose}
//                 className="mt-1 w-full rounded-full py-2 text-xs font-bold text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
//               >
//                 Keep editing
//               </button>
//             </div>
//           </motion.div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// }

// /* ------------------------------------------------------------------ */
// /* MAIN PAGE                                                          */
// /* ------------------------------------------------------------------ */

// const CreateCommunityPage = () => {
//   const navigate = useNavigate();
//   const [step, setStep] = useState(1);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [tagInput, setTagInput] = useState('');
//   const [isPreviewOpen, setIsPreviewOpen] = useState(false);
//   const [isDiscardOpen, setIsDiscardOpen] = useState(false);
//   const [dragField, setDragField] = useState(null);

//   const [formData, setFormData] = useState(INITIAL_FORM);

//   /* Cleanup object URLs on unmount */
//   const previewUrlsRef = useRef({ cover: '', logo: '' });
//   useEffect(() => {
//     previewUrlsRef.current = {
//       cover: formData.coverPreview,
//       logo: formData.logoPreview,
//     };
//   }, [formData.coverPreview, formData.logoPreview]);

//   useEffect(() => {
//     return () => {
//       if (previewUrlsRef.current.cover) URL.revokeObjectURL(previewUrlsRef.current.cover);
//       if (previewUrlsRef.current.logo) URL.revokeObjectURL(previewUrlsRef.current.logo);
//     };
//   }, []);

//   /* ---------------- Handlers ---------------- */

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const applyImageFile = (file, field) => {
//     if (!file) return;
//     if (!file.type.startsWith('image/')) {
//       toast.error('Please upload a valid image file');
//       return;
//     }
//     const previewUrl = URL.createObjectURL(file);
//     setFormData((prev) => {
//       if (prev[`${field}Preview`]) URL.revokeObjectURL(prev[`${field}Preview`]);
//       return { ...prev, [field]: file, [`${field}Preview`]: previewUrl };
//     });
//   };

//   const handleFileChange = (e, field) => {
//     const file = e.target.files?.[0];
//     applyImageFile(file, field);
//     e.target.value = '';
//   };

//   const handleDrop = (e, field) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setDragField(null);
//     const file = e.dataTransfer?.files?.[0];
//     applyImageFile(file, field);
//   };

//   const clearFile = (field) => {
//     setFormData((prev) => {
//       if (prev[`${field}Preview`]) URL.revokeObjectURL(prev[`${field}Preview`]);
//       return { ...prev, [field]: null, [`${field}Preview`]: '' };
//     });
//   };

//   const handleTagAdd = (e) => {
//     if (e.key === 'Backspace' && !tagInput && formData.tags.length > 0) {
//       setFormData((prev) => ({ ...prev, tags: prev.tags.slice(0, -1) }));
//       return;
//     }
//     if (e.key !== 'Enter' && e.key !== ',') return;
//     e.preventDefault();
//     const newTag = tagInput.replace(/^#+/, '').trim().toLowerCase();

//     if (newTag && formData.tags.length < 5) {
//       if (!formData.tags.includes(newTag)) {
//         setFormData((prev) => ({ ...prev, tags: [...prev.tags, newTag] }));
//       } else {
//         toast.info('Tag already added');
//       }
//       setTagInput('');
//     } else if (formData.tags.length >= 5) {
//       toast.warning('Maximum of 5 tags allowed');
//     }
//   };

//   const removeTag = (indexToRemove) =>
//     setFormData((prev) => ({
//       ...prev,
//       tags: prev.tags.filter((_, i) => i !== indexToRemove),
//     }));

//   const handleRuleChange = (index, value) => {
//     const newRules = [...formData.rules];
//     newRules[index] = value;
//     setFormData((prev) => ({ ...prev, rules: newRules }));
//   };

//   const addRule = () =>
//     setFormData((prev) => ({ ...prev, rules: [...prev.rules, ''] }));

//   const removeRule = (index) =>
//     setFormData((prev) => ({
//       ...prev,
//       rules: prev.rules.filter((_, i) => i !== index),
//     }));

//   /* ---------------- Discard Logic ---------------- */

//   const isDirty =
//     formData.name.trim() !== '' ||
//     formData.description.trim() !== '' ||
//     formData.tags.length > 0 ||
//     !!formData.cover ||
//     !!formData.logo ||
//     formData.privacy !== 'public' ||
//     JSON.stringify(formData.rules) !== JSON.stringify(INITIAL_RULES);

//   const revokeAllPreviews = () => {
//     if (formData.coverPreview) URL.revokeObjectURL(formData.coverPreview);
//     if (formData.logoPreview) URL.revokeObjectURL(formData.logoPreview);
//   };

//   const handleDiscardClick = () => {
//     if (isSubmitting) return;
//     if (!isDirty) {
//       navigate('/community');
//       return;
//     }
//     setIsDiscardOpen(true);
//   };

//   const handleResetDraft = () => {
//     revokeAllPreviews();
//     setFormData(INITIAL_FORM);
//     setTagInput('');
//     setStep(1);
//     setIsDiscardOpen(false);
//     toast.info('Draft cleared');
//   };

//   const handleDiscardAndLeave = () => {
//     revokeAllPreviews();
//     setIsDiscardOpen(false);
//     navigate('/community');
//   };

//   /* ---------------- Validation & Navigation ---------------- */

//   const validateStep = (targetStep = step) => {
//     if (targetStep === 1) {
//       if (!formData.logo) {
//         toast.error('A community logo is required');
//         return false;
//       }
//       if (!formData.name.trim()) {
//         toast.error('Community name is required');
//         return false;
//       }
//       if (!formData.description.trim()) {
//         toast.error('Community description is required');
//         return false;
//       }
//       if (!formData.coverPreview) {
//         toast.info('Adding a cover image is recommended!');
//       }
//     }
//     if (targetStep === 2) {
//       const validRules = formData.rules.filter((rule) => rule.trim() !== '');
//       if (validRules.length === 0) {
//         toast.error('Please add at least one community rule');
//         return false;
//       }
//     }
//     return true;
//   };

//   const nextStep = () => {
//     if (validateStep(step)) setStep((prev) => prev + 1);
//   };

//   const prevStep = () => setStep((prev) => prev - 1);

//   /* ---------------- Submit (Backend Unchanged) ---------------- */

//   const handleSubmit = async () => {
//     if (!formData.name || formData.name.trim() === '') {
//       toast.error('Community name is required');
//       return;
//     }
//     if (!formData.description || formData.description.trim() === '') {
//       toast.error('Community description is required');
//       return;
//     }
//     if (!formData.logo) {
//       toast.error('Please upload a community logo before launching.');
//       return;
//     }
//     if (!validateStep(2)) return;

//     setIsSubmitting(true);
//     const toastId = toast.loading('Launching your community...');

//     try {
//       const payload = {
//         name: formData.name.trim(),
//         description: formData.description.trim(),
//         privacy: formData.privacy,
//         tags: formData.tags,
//         rules: formData.rules,
//         logo: formData.logo,
//         coverImage: formData.cover || null,
//       };

//       const response = await createCommunity(payload);
//       toast.success('Community published successfully!', { id: toastId });

//       const created = response?.community || response?.data || response;
//       const newId = created?._id || created?.id;
//       const slug = formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
//       navigate(`/community/${newId || slug}`);
//     } catch (error) {
//       console.error('Error creating community:', error);
//       const errorMessage =
//         error.message || 'Failed to create community. Please try again.';
//       toast.error(errorMessage, { id: toastId });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   /* ---------------- Derived ---------------- */

//   const cleanRules = formData.rules.filter((r) => r.trim());
//   const checklist = [
//     { label: 'Logo', done: !!formData.logo, step: 1 },
//     { label: 'Name', done: !!formData.name.trim(), step: 1 },
//     { label: 'Description', done: !!formData.description.trim(), step: 1 },
//     { label: 'Cover image', done: !!formData.coverPreview, optional: true, step: 1 },
//     { label: 'Tags', done: formData.tags.length > 0, optional: true, step: 1 },
//     {
//       label: `${cleanRules.length} ${cleanRules.length === 1 ? 'rule' : 'rules'}`,
//       done: cleanRules.length > 0,
//       step: 2,
//     },
//   ];

//   /* ---------------- Render ---------------- */

//   return (
//     <MotionConfig reducedMotion="user">
//       <div className="relative min-h-screen bg-[#fafafa] font-Quicksand text-zinc-900 selection:bg-[#5C1A24]/15 selection:text-[#5C1A24] dark:bg-[#09090b] dark:text-zinc-100 dark:selection:bg-[#9c3a4a]/30 dark:selection:text-white">
//         <Toaster position="top-center" richColors theme="system" />
//         <Header />

//         {/* Subtle Architectural Background Accent */}
//         <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
//           <div className="absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-[#5C1A24]/[0.04] blur-3xl dark:bg-[#9c3a4a]/[0.07]" />
//           <div className="absolute inset-0 bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] opacity-55 [background-size:26px_26px] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,#000_30%,transparent_100%)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] dark:opacity-45" />
//         </div>

//         {/* Modals */}
//         <PreviewModal
//           open={isPreviewOpen}
//           onClose={() => setIsPreviewOpen(false)}
//           data={formData}
//           cleanRules={cleanRules}
//         />
//         <DiscardModal
//           open={isDiscardOpen}
//           onClose={() => setIsDiscardOpen(false)}
//           onReset={handleResetDraft}
//           onLeave={handleDiscardAndLeave}
//         />

//         <div className="mx-auto max-w-6xl px-5 pb-32 pt-24 sm:px-6 sm:pt-28 lg:pb-20">
//           {/* Top Studio Utility Strip: Stepper + Preview & Discard */}
//           <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
//             {/* Clean Stepper */}
//             <ol
//               className="flex w-full max-w-md items-center gap-3"
//               aria-label="Progress"
//             >
//               {STEPS.map((s) => {
//                 const active = step === s.id;
//                 const done = step > s.id;
//                 return (
//                   <li key={s.id} className="flex flex-1 flex-col gap-2">
//                     <span className="h-[3px] overflow-hidden rounded-full bg-zinc-200/90 dark:bg-zinc-800">
//                       <motion.span
//                         className="block h-full rounded-full bg-[#5C1A24] dark:bg-[#a63b4d]"
//                         initial={false}
//                         animate={{ width: step >= s.id ? '100%' : '0%' }}
//                         transition={{ duration: 0.45, ease: 'easeOut' }}
//                       />
//                     </span>
//                     <button
//                       type="button"
//                       disabled={s.id > step || isSubmitting}
//                       onClick={() => setStep(s.id)}
//                       aria-current={active ? 'step' : undefined}
//                       className={`inline-flex w-fit items-center gap-1.5 text-left text-xs font-bold transition-colors ${
//                         active
//                           ? 'text-zinc-900 dark:text-white'
//                           : done
//                           ? 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
//                           : 'cursor-default text-zinc-300 dark:text-zinc-700'
//                       }`}
//                     >
//                       <span className="font-mono text-[10px] opacity-60">{s.num}</span>
//                       {s.label}
//                     </button>
//                   </li>
//                 );
//               })}
//             </ol>

//             {/* Preview & Discard Controls (Floating Glass Capsule) */}
//             <div
//               className={`inline-flex w-fit items-center gap-1 rounded-full p-1 ${liquidGlass}`}
//             >
//               <button
//                 type="button"
//                 onClick={() => setIsPreviewOpen(true)}
//                 className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold text-zinc-700 transition hover:bg-zinc-900 hover:text-white active:scale-95 dark:text-zinc-200 dark:hover:bg-white dark:hover:text-zinc-950"
//               >
//                 <Eye size={14} /> Preview
//               </button>

//               <span className="h-4 w-px bg-zinc-200/80 dark:bg-zinc-700/80" />

//               <button
//                 type="button"
//                 onClick={handleDiscardClick}
//                 disabled={isSubmitting}
//                 className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold text-zinc-500 transition hover:bg-red-500/10 hover:text-red-600 active:scale-95 disabled:opacity-40 dark:text-zinc-400 dark:hover:text-red-400"
//               >
//                 <Trash2 size={14} /> Discard
//               </button>
//             </div>
//           </div>

//           <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-14">
//             {/* ---------------- Editor ---------------- */}
//             <div>
//               <AnimatePresence mode="wait">
//                 {/* ---------- STEP 1: IDENTITY ---------- */}
//                 {step === 1 && (
//                   <motion.section
//                     key="step1"
//                     initial={{ opacity: 0, y: 12 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: -12 }}
//                     transition={{ duration: 0.24, ease: 'easeOut' }}
//                   >
//                     <h1 style={serif} className="text-3xl font-bold tracking-tight sm:text-4xl">
//                       Give your community a face
//                     </h1>
//                     <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
//                       Add a cover and logo, then name it. Every change updates your live preview automatically.
//                     </p>

//                     {/* Cover + Logo Visual Composer */}
//                     <div className="mt-8">
//                       <div
//                         onDragOver={(e) => {
//                           e.preventDefault();
//                           setDragField('cover');
//                         }}
//                         onDragLeave={() => setDragField(null)}
//                         onDrop={(e) => handleDrop(e, 'cover')}
//                         className={`group relative h-44 w-full overflow-hidden rounded-[1.75rem] border transition-all sm:h-52 ${
//                           dragField === 'cover'
//                             ? 'border-[#5C1A24] bg-[#5C1A24]/5 dark:border-[#a63b4d]'
//                             : formData.coverPreview
//                             ? 'border-zinc-200/80 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900'
//                             : 'border-dashed border-zinc-300 bg-white hover:border-[#5C1A24]/50 dark:border-zinc-700 dark:bg-zinc-900/60 dark:hover:border-[#a63b4d]/60'
//                         }`}
//                       >
//                         {formData.coverPreview ? (
//                           <>
//                             <img
//                               src={formData.coverPreview}
//                               alt="Cover"
//                               className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
//                             />
//                             <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/35 opacity-0 backdrop-blur-[2px] transition-opacity group-hover:opacity-100">
//                               <div className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold ${glassBadge}`}>
//                                 <Camera size={14} /> Replace cover
//                               </div>
//                             </div>
//                           </>
//                         ) : (
//                           <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-1.5 px-4 text-center text-zinc-400">
//                             <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200/80 bg-zinc-50 text-zinc-500 transition-transform group-hover:scale-105 dark:border-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-300">
//                               <ImagePlus size={20} />
//                             </div>
//                             <span className="text-sm font-bold text-zinc-700 dark:text-zinc-200">
//                               {dragField === 'cover'
//                                 ? 'Drop to set cover'
//                                 : 'Add a cover image'}
//                             </span>
//                             <span className="text-xs text-zinc-400">
//                               Drag &amp; drop or click · Best around 1200 × 400
//                             </span>
//                           </div>
//                         )}

//                         <input
//                           type="file"
//                           accept="image/*"
//                           aria-label="Upload cover image"
//                           onChange={(e) => handleFileChange(e, 'cover')}
//                           className="absolute inset-0 z-20 h-full w-full cursor-pointer opacity-0"
//                         />

//                         {formData.coverPreview && (
//                           <button
//                             type="button"
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               clearFile('cover');
//                             }}
//                             aria-label="Remove cover"
//                             className={`absolute right-3 top-3 z-30 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition hover:text-red-500 ${glassBadge}`}
//                           >
//                             <X size={12} /> Remove
//                           </button>
//                         )}
//                       </div>

//                       {/* Overlapping Logo Picker */}
//                       <div className="-mt-10 ml-5 flex items-end gap-4">
//                         <div
//                           onDragOver={(e) => {
//                             e.preventDefault();
//                             setDragField('logo');
//                           }}
//                           onDragLeave={() => setDragField(null)}
//                           onDrop={(e) => handleDrop(e, 'logo')}
//                           className={`group relative z-30 h-20 w-20 shrink-0 overflow-hidden rounded-[1.35rem] border-4 border-[#fafafa] bg-white shadow-md transition dark:border-[#09090b] dark:bg-zinc-800 ${
//                             dragField === 'logo'
//                               ? 'scale-105 ring-2 ring-[#5C1A24] dark:ring-[#a63b4d]'
//                               : ''
//                           }`}
//                         >
//                           {formData.logoPreview ? (
//                             <>
//                               <img
//                                 src={formData.logoPreview}
//                                 alt="Logo"
//                                 className="h-full w-full object-cover"
//                               />
//                               <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity group-hover:opacity-100">
//                                 <Camera size={16} className="text-white" />
//                               </div>
//                             </>
//                           ) : (
//                             <div className="pointer-events-none flex h-full w-full items-center justify-center text-zinc-400 transition-colors group-hover:text-[#5C1A24] dark:group-hover:text-[#d08b96]">
//                               <ImagePlus size={22} />
//                             </div>
//                           )}
//                           <input
//                             type="file"
//                             accept="image/*"
//                             aria-label="Upload logo"
//                             onChange={(e) => handleFileChange(e, 'logo')}
//                             className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
//                           />
//                         </div>

//                         <div className="pb-2 text-xs">
//                           {formData.logo ? (
//                             <button
//                               type="button"
//                               onClick={() => clearFile('logo')}
//                               className="font-semibold text-zinc-500 transition hover:text-red-500"
//                             >
//                               Remove logo
//                             </button>
//                           ) : (
//                             <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-500 dark:text-zinc-400">
//                               <span className="h-1.5 w-1.5 rounded-full bg-[#5C1A24] dark:bg-[#c98a94]" />
//                               Community logo (required)
//                             </span>
//                           )}
//                         </div>
//                       </div>
//                     </div>

//                     {/* Text Fields (Clean Matte Surfaces) */}
//                     <div className="mt-9 space-y-7">
//                       <div>
//                         <div className="flex items-center justify-between">
//                           <label htmlFor="cc-name" className={labelCls}>
//                             Name
//                           </label>
//                           <span className="font-mono text-[11px] text-zinc-400">
//                             {formData.name.length}/60
//                           </span>
//                         </div>
//                         <input
//                           id="cc-name"
//                           type="text"
//                           name="name"
//                           value={formData.name}
//                           onChange={handleChange}
//                           maxLength={60}
//                           placeholder="Minimalist Designers"
//                           style={serif}
//                           className="mt-1 w-full border-b border-zinc-200 bg-transparent py-2.5 text-3xl font-bold outline-none transition-colors placeholder:text-zinc-300 focus:border-[#5C1A24] dark:border-zinc-800 dark:placeholder:text-zinc-700 dark:focus:border-[#a63b4d]"
//                           onKeyDown={(e) => {
//                             if (e.key === 'Enter') {
//                               e.preventDefault();
//                               nextStep();
//                             }
//                           }}
//                         />
//                       </div>

//                       <div>
//                         <div className="flex items-center justify-between">
//                           <label htmlFor="cc-desc" className={labelCls}>
//                             Description
//                           </label>
//                           <span className="font-mono text-[11px] text-zinc-400">
//                             {formData.description.length}/280
//                           </span>
//                         </div>
//                         <textarea
//                           id="cc-desc"
//                           name="description"
//                           value={formData.description}
//                           onChange={handleChange}
//                           maxLength={280}
//                           rows={3}
//                           placeholder="What will members share and talk about here?"
//                           className={`mt-2 w-full resize-none rounded-2xl p-4 text-sm leading-relaxed outline-none transition focus:border-[#5C1A24]/60 focus:ring-4 focus:ring-[#5C1A24]/5 dark:focus:border-[#a63b4d]/70 dark:focus:ring-[#a63b4d]/10 ${crispCard}`}
//                         />
//                       </div>

//                       <div>
//                         <div className="flex items-center justify-between">
//                           <label htmlFor="cc-tags" className={labelCls}>
//                             Tags
//                           </label>
//                           <span className="font-mono text-[11px] text-zinc-400">
//                             {formData.tags.length}/5
//                           </span>
//                         </div>

//                         <div
//                           className={`mt-2 flex flex-wrap items-center gap-2 rounded-2xl px-3.5 py-2.5 transition focus-within:border-[#5C1A24]/60 focus-within:ring-4 focus-within:ring-[#5C1A24]/5 dark:focus-within:border-[#a63b4d]/70 ${crispCard}`}
//                         >
//                           <AnimatePresence initial={false}>
//                             {formData.tags.map((tag, index) => (
//                               <motion.span
//                                 key={tag}
//                                 layout
//                                 initial={{ opacity: 0, scale: 0.85 }}
//                                 animate={{ opacity: 1, scale: 1 }}
//                                 exit={{ opacity: 0, scale: 0.85 }}
//                                 className="inline-flex items-center gap-1 rounded-full bg-zinc-900 py-1 pl-3 pr-1.5 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950"
//                               >
//                                 #{tag}
//                                 <button
//                                   type="button"
//                                   onClick={() => removeTag(index)}
//                                   aria-label={`Remove tag ${tag}`}
//                                   className="rounded-full p-0.5 opacity-70 transition hover:bg-white/20 hover:opacity-100 dark:hover:bg-black/15"
//                                 >
//                                   <X size={12} />
//                                 </button>
//                               </motion.span>
//                             ))}
//                           </AnimatePresence>

//                           <input
//                             id="cc-tags"
//                             type="text"
//                             value={tagInput}
//                             onChange={(e) => setTagInput(e.target.value)}
//                             onKeyDown={handleTagAdd}
//                             disabled={formData.tags.length >= 5}
//                             placeholder={
//                               formData.tags.length >= 5
//                                 ? 'Maximum tags reached'
//                                 : 'Type a tag and press Enter (e.g. watercolor)'
//                             }
//                             className="min-w-[160px] flex-1 bg-transparent py-1 text-sm outline-none placeholder:text-zinc-400 disabled:opacity-50"
//                           />
//                         </div>
//                       </div>
//                     </div>
//                   </motion.section>
//                 )}

//                 {/* ---------- STEP 2: CHARTER ---------- */}
//                 {step === 2 && (
//                   <motion.section
//                     key="step2"
//                     initial={{ opacity: 0, y: 12 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: -12 }}
//                     transition={{ duration: 0.24, ease: 'easeOut' }}
//                   >
//                     <h1 style={serif} className="text-3xl font-bold tracking-tight sm:text-4xl">
//                       Set the ground rules
//                     </h1>
//                     <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
//                       Choose who can come in, then write the few rules every member agrees to.
//                     </p>

//                     <div
//                       className="mt-8 grid gap-3 sm:grid-cols-2"
//                       role="radiogroup"
//                       aria-label="Privacy"
//                     >
//                       {[
//                         {
//                           id: 'public',
//                           icon: Globe,
//                           title: 'Public',
//                           text: 'Anyone can find the community and read its chat.',
//                         },
//                         {
//                           id: 'private',
//                           icon: Lock,
//                           title: 'Private',
//                           text: 'Only approved members can view chat and posts.',
//                         },
//                       ].map(({ id, icon: Icon, title, text }) => {
//                         const active = formData.privacy === id;
//                         return (
//                           <button
//                             key={id}
//                             type="button"
//                             role="radio"
//                             aria-checked={active}
//                             onClick={() =>
//                               setFormData((prev) => ({ ...prev, privacy: id }))
//                             }
//                             className={`flex flex-col items-start gap-2 rounded-[1.5rem] border p-5 text-left transition-all active:scale-[0.985] ${
//                               active
//                                 ? 'border-zinc-900 bg-zinc-900 text-white shadow-lg shadow-zinc-900/10 dark:border-white dark:bg-white dark:text-zinc-950'
//                                 : 'border-zinc-200/90 bg-white text-zinc-700 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300 dark:hover:border-zinc-600'
//                             }`}
//                           >
//                             <div className="flex w-full items-center justify-between">
//                             <div className="mt-1 text-lg font-bold flex items-center gap-2">
//                               <Icon size={20} />
//                               {title}
//                             </div>
//                               <div
//                                 className={`flex h-5 w-5 items-center justify-center rounded-full border ${
//                                   active
//                                     ? 'bg-[#5C1A24] text-white dark:bg-[#822637]'
//                                     : 'border-zinc-300 dark:border-zinc-700'
//                                 }`}
//                               >
//                                 {active && <CircleCheck size={12} />}
//                               </div>
//                             </div>
//                             <span
//                               className={`text-sm leading-relaxed ${
//                                 active ? 'opacity-80' : 'text-zinc-500 dark:text-zinc-400'
//                               }`}
//                             >
//                               {text}
//                             </span>
//                           </button>
//                         );
//                       })}
//                     </div>

//                     <div className={`mt-8 rounded-[1.75rem] p-5 sm:p-6 ${crispCard}`}>
//                       <div className="flex items-center justify-between">
//                         <h2 className={labelCls}>Community rules</h2>
//                         <span className="font-mono text-xs text-zinc-400">
//                           {cleanRules.length} active
//                         </span>
//                       </div>

//                       <ol className="mt-4 space-y-1.5">
//                         <AnimatePresence initial={false}>
//                           {formData.rules.map((rule, index) => (
//                             <motion.li
//                               key={index}
//                               layout
//                               initial={{ opacity: 0, height: 0 }}
//                               animate={{ opacity: 1, height: 'auto' }}
//                               exit={{ opacity: 0, height: 0 }}
//                               className="flex items-center gap-3 overflow-hidden"
//                             >
//                               <span
//                                 style={serif}
//                                 className="w-6 shrink-0 text-right text-lg italic text-[#5C1A24] dark:text-[#d08b96]"
//                               >
//                                 {index + 1}
//                               </span>
//                               <input
//                                 type="text"
//                                 value={rule}
//                                 onChange={(e) =>
//                                   handleRuleChange(index, e.target.value)
//                                 }
//                                 placeholder="Write a rule..."
//                                 aria-label={`Rule ${index + 1}`}
//                                 className="flex-1 border-b border-zinc-200/80 bg-transparent py-2.5 text-sm outline-none transition-colors focus:border-[#5C1A24] dark:border-zinc-800 dark:focus:border-[#a63b4d]"
//                                 onKeyDown={(e) => {
//                                   if (e.key === 'Enter') {
//                                     e.preventDefault();
//                                     addRule();
//                                   }
//                                 }}
//                               />
//                               <button
//                                 type="button"
//                                 onClick={() => removeRule(index)}
//                                 aria-label={`Remove rule ${index + 1}`}
//                                 className="rounded-full p-2 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-red-500 dark:hover:bg-zinc-800"
//                               >
//                                 <X size={16} />
//                               </button>
//                             </motion.li>
//                           ))}
//                         </AnimatePresence>
//                       </ol>

//                       <button
//                         type="button"
//                         onClick={addRule}
//                         className="mt-4 ml-9 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-[#5C1A24] transition hover:bg-[#5C1A24]/10 dark:text-[#d08b96] dark:hover:bg-[#a63b4d]/15"
//                       >
//                         <Plus size={14} /> Add a rule
//                       </button>
//                     </div>
//                   </motion.section>
//                 )}

//                 {/* ---------- STEP 3: LAUNCH ---------- */}
//                 {step === 3 && (
//                   <motion.section
//                     key="step3"
//                     initial={{ opacity: 0, y: 12 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: -12 }}
//                     transition={{ duration: 0.24, ease: 'easeOut' }}
//                   >
//                     <h1 style={serif} className="text-3xl font-bold tracking-tight sm:text-4xl">
//                       Ready to open the doors?
//                     </h1>
//                     <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
//                       Review everything once more. Tap any checklist item to jump back and tweak it.
//                     </p>

//                     <ul className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
//                       {checklist.map((item) => (
//                         <li key={item.label}>
//                           <button
//                             type="button"
//                             onClick={() => setStep(item.step)}
//                             className={`flex w-full items-center gap-2 rounded-2xl px-3.5 py-2.5 text-left text-xs font-bold transition hover:border-zinc-300 dark:hover:border-zinc-700 ${crispCard} ${
//                               item.done
//                                 ? 'text-zinc-900 dark:text-white'
//                                 : 'text-zinc-400'
//                             }`}
//                           >
//                             <div
//                               className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
//                                 item.done
//                                   ? 'bg-[#5C1A24] text-white dark:bg-[#822637]'
//                                   : 'border border-zinc-300 dark:border-zinc-700'
//                               }`}
//                             >
//                               {item.done && <CircleCheck size={11} strokeWidth={2} />}
//                             </div>
//                             <span className="truncate">{item.label}</span>
//                             {item.optional && !item.done && (
//                               <span className="ml-auto text-[10px] font-medium opacity-70">
//                                 opt
//                               </span>
//                             )}
//                           </button>
//                         </li>
//                       ))}
//                     </ul>

//                     {/* Preview on small screens */}
//                     <div className="mt-8 lg:hidden">
//                       <LivePreview
//                         data={formData}
//                         onExpand={() => setIsPreviewOpen(true)}
//                       />
//                     </div>

//                     <div className={`mt-7 rounded-[1.75rem] p-6 ${crispCard}`}>
//                       <div className="flex items-center justify-between">
//                         <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-400">
//                           <Shield size={14} /> Rules members agree to
//                         </h2>
//                         <button
//                           type="button"
//                           onClick={() => setStep(2)}
//                           className="text-xs font-bold text-[#5C1A24] hover:underline dark:text-[#d08b96]"
//                         >
//                           Edit
//                         </button>
//                       </div>
//                       <ol className="mt-4 space-y-2.5">
//                         {cleanRules.map((r, i) => (
//                           <li
//                             key={i}
//                             className="flex gap-3 text-sm text-zinc-700 dark:text-zinc-300"
//                           >
//                             <span
//                               style={serif}
//                               className="w-5 shrink-0 text-right text-base italic text-[#5C1A24] dark:text-[#d08b96]"
//                             >
//                               {i + 1}
//                             </span>
//                             <span className="leading-relaxed">{r}</span>
//                           </li>
//                         ))}
//                       </ol>
//                     </div>
//                   </motion.section>
//                 )}
//               </AnimatePresence>

//               {/* Bottom Actions (Floating Liquid-Glass Pill on Mobile, Clean Row on Desktop) */}
//               <div className="fixed inset-x-4 bottom-4 z-40 lg:static lg:mt-12">
//                 <div
//                   className={`flex items-center justify-between gap-3 rounded-full p-2 pl-3 pr-2 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:ring-0 lg:backdrop-blur-none ${liquidGlass}`}
//                 >
//                   {step > 1 ? (
//                     <button
//                       type="button"
//                       onClick={prevStep}
//                       disabled={isSubmitting}
//                       className={ghostBtn}
//                     >
//                       <ArrowLeft size={16} /> Back
//                     </button>
//                   ) : (
//                     <button
//                       type="button"
//                       onClick={() => setIsPreviewOpen(true)}
//                       className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold text-zinc-600 transition hover:bg-zinc-200/60 dark:text-zinc-300 dark:hover:bg-zinc-800 lg:hidden"
//                     >
//                       <Eye size={15} /> Preview
//                     </button>
//                   )}

//                   {step < 3 ? (
//                     <button type="button" onClick={nextStep} className={primaryBtn}>
//                       Continue <ArrowRight size={16} />
//                     </button>
//                   ) : (
//                     <button
//                       type="button"
//                       onClick={handleSubmit}
//                       disabled={isSubmitting}
//                       className={primaryBtn}
//                     >
//                       {isSubmitting ? (
//                         <>
//                           <Loader2 size={15} className="animate-spin" /> Creating...
//                         </>
//                       ) : (
//                         <>
//                           Create community <Check size={16} />
//                         </>
//                       )}
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* ---------------- Sticky Live Preview (Desktop) ---------------- */}
//             <aside className="hidden lg:block">
//               <div className="sticky top-28">
//                 <div className="mb-3 flex items-center justify-between">
//                   <p className={labelCls}>Live Hub Preview</p>
//                   {/* <button
//                     type="button"
//                     onClick={() => setIsPreviewOpen(true)}
//                     className="inline-flex items-center gap-1 text-xs font-bold text-[#5C1A24] transition hover:opacity-75 dark:text-[#d08b96]"
//                   >
//                     <Eye size={13} /> Full page
//                   </button> */}
//                 </div>

//                 <LivePreview
//                   data={formData}
//                   onExpand={() => setIsPreviewOpen(true)}
//                 />

//                 <p className="mt-4 text-xs leading-relaxed text-zinc-400">
//                   {step === 1 &&
//                     'Edit on the left—nothing goes live until you launch on the final step.'}
//                   {step === 2 &&
//                     `${cleanRules.length} ${cleanRules.length === 1 ? 'rule' : 'rules'} set. Members see your charter on the About tab.`}
//                   {step === 3 &&
//                     'Everything is set. Open the full preview to inspect the header and rules together.'}
//                 </p>
//               </div>
//             </aside>
//           </div>
//         </div>
//       </div>
//     </MotionConfig>
//   );
// };

// export default CreateCommunityPage;




import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowLeft,
  ImagePlus,
  Plus,
  X,
  Shield,
  Check,
  Globe,
  Lock,
  Camera,
  Hash,
  Users,
  Eye,
  Trash2,
  RotateCcw,
  LayoutGrid,
  PanelTop,
  Loader2,
  CircleCheck,
} from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { createCommunity } from '../../service/community.service';
import Header from '../../components/common/Header';

/* ------------------------------------------------------------------ */
/* TOKENS                                                             */
/* ------------------------------------------------------------------ */

const serif = { fontFamily: "'Playfair Display', Georgia, serif" };

const INITIAL_RULES = [
  'Be respectful to fellow artists',
  'No AI-generated content without tags',
];

const INITIAL_FORM = {
  name: '',
  description: '',
  tags: [],
  cover: null,
  coverPreview: '',
  logo: null,
  logoPreview: '',
  privacy: 'public',
  rules: INITIAL_RULES,
};

const STEPS = [
  { id: 1, num: '01', label: 'Identity' },
  { id: 2, num: '02', label: 'Charter' },
];

/* Selective glass: used only on floating chrome, badges, and modals */
const liquidGlass =
  'border border-white/60 bg-white/75 shadow-[0_8px_30px_rgb(0,0,0,0.06)] ring-1 ring-inset ring-white/50 backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-zinc-900/70 dark:shadow-[0_12px_36px_rgb(0,0,0,0.45)] dark:ring-white/5';

const glassBadge =
  'border border-white/50 bg-white/80 text-zinc-900 shadow-sm ring-1 ring-inset ring-white/40 backdrop-blur-xl dark:border-white/15 dark:bg-zinc-950/65 dark:text-zinc-100 dark:ring-white/5';

/* Crisp solid surfaces for focused writing & reading */
const crispCard =
  'border border-zinc-200/90 bg-white shadow-sm dark:border-zinc-800/90 dark:bg-zinc-900/90';

const primaryBtn =
  'inline-flex items-center justify-center gap-2 rounded-full bg-[#5C1A24] px-6 py-2.5 text-sm font-bold text-white shadow-sm shadow-[#5C1A24]/20 transition hover:bg-[#4a1520] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-45 dark:bg-[#822637] dark:hover:bg-[#962d40]';

const ghostBtn =
  'inline-flex items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-bold text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 active:scale-[0.97] disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/80';

const labelCls = 'text-xs font-bold uppercase tracking-[0.14em] text-zinc-400 dark:text-zinc-500';

/* ------------------------------------------------------------------ */
/* LIVE PREVIEW CARD - mirrors the card shown in the Community Hub    */
/* ------------------------------------------------------------------ */

function LivePreview({ data, onExpand }) {
  const isPublic = data.privacy === 'public';

  return (
    <div className="relative">
      {/* Subtle ambient cover glow behind the card */}
      <AnimatePresence>
        {data.coverPreview && (
          <motion.img
            key={data.coverPreview}
            src={data.coverPreview}
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.35 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="pointer-events-none absolute -inset-3 -z-10 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] rounded-[2.5rem] object-cover blur-2xl saturate-150 dark:opacity-25"
          />
        )}
      </AnimatePresence>

      <div className="overflow-hidden rounded-[1.85rem] border border-zinc-200/80 bg-white/95 shadow-xl shadow-zinc-900/5 ring-1 ring-inset ring-white/60 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/95 dark:shadow-black/40 dark:ring-white/5">
        <div className="relative h-36 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800/80">
          {data.coverPreview ? (
            <>
              <img
                src={data.coverPreview}
                alt="Cover preview"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
            </>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-100 via-zinc-50 to-[#f2e2e4] dark:from-zinc-800 dark:via-zinc-900 dark:to-[#2e151a]" />
          )}

          <div
            className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${glassBadge}`}
          >
            {isPublic ? <Globe size={11} /> : <Lock size={11} />}
            {isPublic ? 'Public' : 'Private'}
          </div>

          {onExpand && (
            <button
              type="button"
              onClick={onExpand}
              title="Open full preview"
              className={`absolute right-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition hover:scale-105 active:scale-95 ${glassBadge}`}
            >
              <Eye size={11} /> Preview
            </button>
          )}
        </div>

        <div className="px-5 pb-5">
          <div className="-mt-8 mb-3 flex items-end justify-between">
            <div className="relative z-10 flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-zinc-100 shadow-md dark:border-zinc-900 dark:bg-zinc-800">
              {data.logoPreview ? (
                <img
                  src={data.logoPreview}
                  alt="Logo preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <Users size={22} className="text-zinc-400" />
              )}
            </div>
          </div>

          <h3
            style={serif}
            className={`line-clamp-1 text-xl font-bold leading-tight ${
              data.name.trim()
                ? 'text-zinc-900 dark:text-white'
                : 'text-zinc-300 dark:text-zinc-600'
            }`}
          >
            {data.name.trim() || 'Your community name'}
          </h3>

          <p
            className={`mt-1.5 line-clamp-2 min-h-[2.5rem] text-sm leading-relaxed ${
              data.description.trim()
                ? 'text-zinc-500 dark:text-zinc-400'
                : 'text-zinc-300 dark:text-zinc-600'
            }`}
          >
            {data.description.trim() ||
              'A line or two about what members will share here.'}
          </p>

          <div className="mt-3 flex min-h-[1.75rem] flex-wrap gap-1.5">
            {data.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-0.5 rounded-full border border-zinc-200/80 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-600 dark:border-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-300"
              >
                <Hash size={10} className="opacity-60" />
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3.5 dark:border-zinc-800/70">
            <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <Users size={14} /> 1 member
            </div>
            <span className="rounded-full bg-zinc-900 px-4 py-1.5 text-xs font-bold text-white dark:bg-white dark:text-zinc-950">
              View
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* PREVIEW & LAUNCH MODAL (Replaces Step 3)                           */
/* ------------------------------------------------------------------ */

function PreviewLaunchModal({
  open,
  onClose,
  data,
  cleanRules,
  checklist,
  onJumpToStep,
  onLaunch,
  isSubmitting,
}) {
  const [tab, setTab] = useState('page');
  const isPublic = data.privacy === 'public';
  const slug =
    data.name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'your-community';

  const missingRequired = checklist.filter((item) => !item.optional && !item.done);
  const canLaunch = missingRequired.length === 0;

  useEffect(() => {
    if (!open) return;
    setTab('page');
    const onKey = (e) => {
      if (e.key === 'Escape' && !isSubmitting) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, isSubmitting]);

  const handleJump = (targetStep) => {
    if (isSubmitting) return;
    onClose();
    onJumpToStep(targetStep);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => !isSubmitting && onClose()}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Preview and launch community"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className={`flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[2rem] ${liquidGlass}`}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between gap-3 border-b border-zinc-200/70 px-5 py-3.5 dark:border-zinc-800/80">
              <div className="inline-flex rounded-full border border-zinc-200/80 bg-zinc-100/80 p-1 dark:border-zinc-800 dark:bg-zinc-950/70">
                {[
                  { id: 'page', label: 'Page View', icon: PanelTop },
                  { id: 'card', label: 'Hub Card', icon: LayoutGrid },
                ].map(({ id, label, icon: Icon }) => {
                  const active = tab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setTab(id)}
                      className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                        active
                          ? 'text-white dark:text-zinc-950'
                          : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="previewModalTab"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full bg-zinc-900 dark:bg-white"
                        />
                      )}
                      <Icon size={13} />
                      {label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                aria-label="Close preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200/80 bg-white/80 text-zinc-500 transition hover:text-zinc-900 disabled:opacity-40 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-5 sm:p-6">
              {/* Interactive Readiness Strip (Integrated Step 3 Checks) */}
              <div className="mb-5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-400">
                    Launch checklist
                  </span>
                  <span className="text-[11px] text-zinc-400">
                    Tap any item to edit
                  </span>
                </div>

                <ul className="flex flex-wrap gap-1.5">
                  {checklist.map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => handleJump(item.step)}
                        disabled={isSubmitting}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-xs font-bold transition hover:border-zinc-400 active:scale-95 dark:hover:border-zinc-600 ${
                          item.done
                            ? 'border-zinc-200/90 bg-white/90 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-100'
                            : item.optional
                            ? 'border-dashed border-zinc-300 bg-transparent text-zinc-400 dark:border-zinc-700'
                            : 'border-red-300/80 bg-red-50/70 text-red-600 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-400'
                        }`}
                      >
                        <div
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                            item.done
                              ? 'bg-[#5C1A24] text-white dark:bg-[#822637]'
                              : 'border border-current opacity-60'
                          }`}
                        >
                          {item.done && <CircleCheck size={10} strokeWidth={2.4} />}
                        </div>
                        <span>{item.label}</span>
                        {item.optional && !item.done && (
                          <span className="text-[10px] font-medium opacity-70">opt</span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Preview Stage */}
              {tab === 'card' ? (
                <div className="mx-auto max-w-sm py-2">
                  <LivePreview data={data} />
                  <p className="mt-4 text-center text-xs text-zinc-500 dark:text-zinc-400">
                    How your community appears in the discovery hub.
                  </p>
                </div>
              ) : (
                <div className={`overflow-hidden rounded-3xl ${crispCard}`}>
                  {/* Simulated Community Page Banner */}
                  <div className="relative h-40 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 sm:h-44">
                    {data.coverPreview ? (
                      <>
                        <img
                          src={data.coverPreview}
                          alt="Banner"
                          className="h-full w-full object-cover"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />
                      </>
                    ) : (
                      <div className="h-full w-full bg-gradient-to-br from-zinc-200 via-zinc-100 to-[#eed9dc] dark:from-zinc-800 dark:via-zinc-900 dark:to-[#32161b]" />
                    )}

                    <div
                      className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${glassBadge}`}
                    >
                      {isPublic ? <Globe size={12} /> : <Lock size={12} />}
                      {isPublic ? 'Public Community' : 'Private Community'}
                    </div>
                  </div>

                  {/* Simulated Identity + About + Rules */}
                  <div className="px-5 pb-6 sm:px-6">
                    <div className=" relative -mt-10 flex items-end justify-between gap-4">
                      <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-3xl border-4 border-white bg-zinc-100 shadow-lg dark:border-zinc-900 dark:bg-zinc-800">
                        {data.logoPreview ? (
                          <img
                            src={data.logoPreview}
                            alt="Logo"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <Users size={26} className="text-zinc-400" />
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleJump(1)}
                        className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-bold text-zinc-500 transition hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-white"
                      >
                        Edit identity
                      </button>
                    </div>

                    <div className="mt-4">
                      <h2
                        style={serif}
                        className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white"
                      >
                        {data.name.trim() || 'Your community name'}
                      </h2>
                      <p className="mt-0.5 font-mono text-xs text-zinc-400">
                        /community/{slug}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                        {data.description.trim() ||
                          'Your community description will appear here for visitors and members.'}
                      </p>

                      {data.tags.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {data.tags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center gap-0.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-800/70 dark:text-zinc-300"
                            >
                              <Hash size={10} />
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Charter Preview */}
                    <div className="mt-6 border-t border-zinc-100 pt-5 dark:border-zinc-800">
                      <div className="flex items-center justify-between">
                        <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
                          <Shield size={13} /> Community Charter ({cleanRules.length})
                        </h3>
                        <button
                          type="button"
                          onClick={() => handleJump(2)}
                          className="text-xs font-bold text-[#5C1A24] hover:underline dark:text-[#d08b96]"
                        >
                          Edit rules
                        </button>
                      </div>

                      {cleanRules.length > 0 ? (
                        <ol className="mt-3 space-y-2">
                          {cleanRules.map((r, i) => (
                            <li
                              key={i}
                              className="flex gap-3 text-sm text-zinc-700 dark:text-zinc-300"
                            >
                              <span
                                style={serif}
                                className="w-5 shrink-0 text-right italic text-[#5C1A24] dark:text-[#d08b96]"
                              >
                                {i + 1}.
                              </span>
                              <span>{r}</span>
                            </li>
                          ))}
                        </ol>
                      ) : (
                        <p className="mt-2 text-xs italic text-zinc-400">
                          Add at least one rule before publishing.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Launch Footer */}
            <div className="flex flex-col gap-3 border-t border-zinc-200/70 bg-white/60 px-5 py-3.5 backdrop-blur-xl dark:border-zinc-800/80 dark:bg-zinc-950/50 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold">
                {canLaunch ? (
                  <>
                    <CircleCheck
                      size={15}
                      className="shrink-0 text-[#5C1A24] dark:text-[#d08b96]"
                    />
                    <span className="text-zinc-700 dark:text-zinc-200">
                      Ready to open the doors
                    </span>
                  </>
                ) : (
                  <span className="text-zinc-500 dark:text-zinc-400">
                    Required:{' '}
                    <span className="text-red-600 dark:text-red-400">
                      {missingRequired.map((i) => i.label).join(', ')}
                    </span>
                  </span>
                )}
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={isSubmitting}
                  className={ghostBtn}
                >
                  Keep editing
                </button>
                <button
                  type="button"
                  onClick={onLaunch}
                  disabled={!canLaunch || isSubmitting}
                  className={primaryBtn}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={15} className="animate-spin" /> Creating...
                    </>
                  ) : (
                    <>
                      Create community <Check size={16} />
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* DISCARD CONFIRMATION MODAL                                         */
/* ------------------------------------------------------------------ */

function DiscardModal({ open, onClose, onReset, onLeave }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/45 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Discard draft"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-sm rounded-[1.75rem] p-6 ${liquidGlass}`}
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-500/10 text-red-600 dark:text-red-400">
              <Trash2 size={20} />
            </div>

            <h2
              style={serif}
              className="mt-4 text-2xl font-bold text-zinc-900 dark:text-white"
            >
              Discard this draft?
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              Your uploaded images, name, and rules have not been published yet. Choose whether to start fresh or leave.
            </p>

            <div className="mt-6 flex flex-col gap-2">
              <button
                type="button"
                onClick={onLeave}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-700 active:scale-[0.98]"
              >
                <Trash2 size={15} /> Discard &amp; leave
              </button>

              <button
                type="button"
                onClick={onReset}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white/90 px-4 py-2.5 text-sm font-bold text-zinc-800 transition hover:bg-zinc-100 active:scale-[0.98] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <RotateCcw size={15} /> Reset form &amp; start fresh
              </button>

              <button
                type="button"
                onClick={onClose}
                className="mt-1 w-full rounded-full py-2 text-xs font-bold text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              >
                Keep editing
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* MAIN PAGE                                                          */
/* ------------------------------------------------------------------ */

const CreateCommunityPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [tagInput, setTagInput] = useState('');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isDiscardOpen, setIsDiscardOpen] = useState(false);
  const [dragField, setDragField] = useState(null);

  const [formData, setFormData] = useState(INITIAL_FORM);

  /* Cleanup object URLs on unmount */
  const previewUrlsRef = useRef({ cover: '', logo: '' });
  useEffect(() => {
    previewUrlsRef.current = {
      cover: formData.coverPreview,
      logo: formData.logoPreview,
    };
  }, [formData.coverPreview, formData.logoPreview]);

  useEffect(() => {
    return () => {
      if (previewUrlsRef.current.cover) URL.revokeObjectURL(previewUrlsRef.current.cover);
      if (previewUrlsRef.current.logo) URL.revokeObjectURL(previewUrlsRef.current.logo);
    };
  }, []);

  /* ---------------- Handlers ---------------- */

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const applyImageFile = (file, field) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload a valid image file');
      return;
    }
    const previewUrl = URL.createObjectURL(file);
    setFormData((prev) => {
      if (prev[`${field}Preview`]) URL.revokeObjectURL(prev[`${field}Preview`]);
      return { ...prev, [field]: file, [`${field}Preview`]: previewUrl };
    });
  };

  const handleFileChange = (e, field) => {
    const file = e.target.files?.[0];
    applyImageFile(file, field);
    e.target.value = '';
  };

  const handleDrop = (e, field) => {
    e.preventDefault();
    e.stopPropagation();
    setDragField(null);
    const file = e.dataTransfer?.files?.[0];
    applyImageFile(file, field);
  };

  const clearFile = (field) => {
    setFormData((prev) => {
      if (prev[`${field}Preview`]) URL.revokeObjectURL(prev[`${field}Preview`]);
      return { ...prev, [field]: null, [`${field}Preview`]: '' };
    });
  };

  const handleTagAdd = (e) => {
    if (e.key === 'Backspace' && !tagInput && formData.tags.length > 0) {
      setFormData((prev) => ({ ...prev, tags: prev.tags.slice(0, -1) }));
      return;
    }
    if (e.key !== 'Enter' && e.key !== ',') return;
    e.preventDefault();
    const newTag = tagInput.replace(/^#+/, '').trim().toLowerCase();

    if (newTag && formData.tags.length < 5) {
      if (!formData.tags.includes(newTag)) {
        setFormData((prev) => ({ ...prev, tags: [...prev.tags, newTag] }));
      } else {
        toast.info('Tag already added');
      }
      setTagInput('');
    } else if (formData.tags.length >= 5) {
      toast.warning('Maximum of 5 tags allowed');
    }
  };

  const removeTag = (indexToRemove) =>
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((_, i) => i !== indexToRemove),
    }));

  const handleRuleChange = (index, value) => {
    const newRules = [...formData.rules];
    newRules[index] = value;
    setFormData((prev) => ({ ...prev, rules: newRules }));
  };

  const addRule = () =>
    setFormData((prev) => ({ ...prev, rules: [...prev.rules, ''] }));

  const removeRule = (index) =>
    setFormData((prev) => ({
      ...prev,
      rules: prev.rules.filter((_, i) => i !== index),
    }));

  /* ---------------- Discard Logic ---------------- */

  const isDirty =
    formData.name.trim() !== '' ||
    formData.description.trim() !== '' ||
    formData.tags.length > 0 ||
    !!formData.cover ||
    !!formData.logo ||
    formData.privacy !== 'public' ||
    JSON.stringify(formData.rules) !== JSON.stringify(INITIAL_RULES);

  const revokeAllPreviews = () => {
    if (formData.coverPreview) URL.revokeObjectURL(formData.coverPreview);
    if (formData.logoPreview) URL.revokeObjectURL(formData.logoPreview);
  };

  const handleDiscardClick = () => {
    if (isSubmitting) return;
    if (!isDirty) {
      navigate('/community');
      return;
    }
    setIsDiscardOpen(true);
  };

  const handleResetDraft = () => {
    revokeAllPreviews();
    setFormData(INITIAL_FORM);
    setTagInput('');
    setStep(1);
    setIsDiscardOpen(false);
    toast.info('Draft cleared');
  };

  const handleDiscardAndLeave = () => {
    revokeAllPreviews();
    setIsDiscardOpen(false);
    navigate('/community');
  };

  /* ---------------- Validation & Navigation ---------------- */

  const validateStep = (targetStep = step) => {
    if (targetStep === 1) {
      if (!formData.logo) {
        toast.error('A community logo is required');
        return false;
      }
      if (!formData.name.trim()) {
        toast.error('Community name is required');
        return false;
      }
      if (!formData.description.trim()) {
        toast.error('Community description is required');
        return false;
      }
      if (!formData.coverPreview) {
        toast.info('Adding a cover image is recommended!');
      }
    }
    if (targetStep === 2) {
      const validRules = formData.rules.filter((rule) => rule.trim() !== '');
      if (validRules.length === 0) {
        toast.error('Please add at least one community rule');
        return false;
      }
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep(1)) setStep(2);
  };

  const prevStep = () => setStep(1);

  const openReviewAndLaunch = () => {
    if (!validateStep(1)) {
      setStep(1);
      return;
    }
    if (!validateStep(2)) return;
    setIsPreviewOpen(true);
  };

  /* ---------------- Submit (Backend Unchanged) ---------------- */

  const handleSubmit = async () => {
    if (!formData.logo) {
      toast.error('Please upload a community logo before launching.');
      return;
    }
    if (!formData.name || formData.name.trim() === '') {
      toast.error('Community name is required');
      return;
    }
    if (!formData.description || formData.description.trim() === '') {
      toast.error('Community description is required');
      return;
    }
    if (!validateStep(2)) return;

    setIsSubmitting(true);
    const toastId = toast.loading('Launching your community...');

    try {
      const payload = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        privacy: formData.privacy,
        tags: formData.tags,
        rules: formData.rules,
        logo: formData.logo,
        coverImage: formData.cover || null,
      };

      const response = await createCommunity(payload);
      toast.success('Community published successfully!', { id: toastId });

      const created = response?.community || response?.data || response;
      const newId = created?._id || created?.id;
      const slug = formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      setIsPreviewOpen(false);
      navigate(`/community/${newId || slug}`);
    } catch (error) {
      console.error('Error creating community:', error);
      const errorMessage =
        error.message || 'Failed to create community. Please try again.';
      toast.error(errorMessage, { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ---------------- Derived ---------------- */

  const cleanRules = formData.rules.filter((r) => r.trim());
  const checklist = [
    { label: 'Logo', done: !!formData.logo, step: 1 },
    { label: 'Name', done: !!formData.name.trim(), step: 1 },
    { label: 'Description', done: !!formData.description.trim(), step: 1 },
    { label: 'Cover', done: !!formData.coverPreview, optional: true, step: 1 },
    { label: 'Tags', done: formData.tags.length > 0, optional: true, step: 1 },
    {
      label: `${cleanRules.length} ${cleanRules.length === 1 ? 'Rule' : 'Rules'}`,
      done: cleanRules.length > 0,
      step: 2,
    },
  ];

  /* ---------------- Render ---------------- */

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-zinc-100 font-Quicksand text-zinc-900 selection:bg-[#5C1A24]/15 selection:text-[#5C1A24] dark:bg-zinc-950 dark:text-zinc-100 dark:selection:bg-[#9c3a4a]/30 dark:selection:text-white">
        <Toaster position="top-center" richColors theme="system" />
        <Header />

        {/* Subtle Architectural Background Accent */}
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-32 right-0 h-105 w-105 rounded-full bg-[#5C1A24]/[0.04] blur-3xl dark:bg-[#9c3a4a]/[0.07]" />
          <div className="absolute inset-0 bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] opacity-55 [background-size:26px_26px] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,#000_30%,transparent_100%)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] dark:opacity-45" />
        </div>

        {/* Modals */}
        <PreviewLaunchModal
          open={isPreviewOpen}
          onClose={() => setIsPreviewOpen(false)}
          data={formData}
          cleanRules={cleanRules}
          checklist={checklist}
          onJumpToStep={(target) => setStep(target)}
          onLaunch={handleSubmit}
          isSubmitting={isSubmitting}
        />
        <DiscardModal
          open={isDiscardOpen}
          onClose={() => setIsDiscardOpen(false)}
          onReset={handleResetDraft}
          onLeave={handleDiscardAndLeave}
        />

        <div className="mx-auto max-w-6xl px-2 pb-32 pt-24 sm:px-6 sm:pt-28 lg:pb-20">
          {/* Top Studio Utility Strip: 2-Step Bar + Preview & Discard */}
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            {/* Clean 2-Step Progress */}
            <ol
              className="flex w-full max-w-xs items-center gap-4"
              aria-label="Progress"
            >
              {STEPS.map((s) => {
                const active = step === s.id;
                const done = step > s.id;
                return (
                  <li key={s.id} className="flex flex-1 flex-col gap-2">
                    <span className="h-[3px] overflow-hidden rounded-full bg-zinc-200/90 dark:bg-zinc-800">
                      <motion.span
                        className="block h-full rounded-full bg-[#5C1A24] dark:bg-[#a63b4d]"
                        initial={false}
                        animate={{ width: step >= s.id ? '100%' : '0%' }}
                        transition={{ duration: 0.45, ease: 'easeOut' }}
                      />
                    </span>
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => {
                        if (s.id === 1) setStep(1);
                        else if (validateStep(1)) setStep(2);
                      }}
                      aria-current={active ? 'step' : undefined}
                      className={`inline-flex w-fit items-center gap-1.5 text-left text-xs font-bold transition-colors ${
                        active
                          ? 'text-zinc-900 dark:text-white'
                          : done
                          ? 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                          : 'text-zinc-400 hover:text-zinc-700 dark:text-zinc-600 dark:hover:text-zinc-300'
                      }`}
                    >
                      <span className="font-mono text-[10px] opacity-60">{s.num}</span>
                      {s.label}
                    </button>
                  </li>
                );
              })}
            </ol>

            {/* Preview & Discard Controls (Floating Glass Capsule) */}
            <div
              className={`inline-flex w-fit items-center gap-1 rounded-full p-1 ${liquidGlass}`}
            >
              <button
                type="button"
                onClick={() => setIsPreviewOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold text-zinc-700 transition hover:bg-zinc-900 hover:text-white active:scale-95 dark:text-zinc-200 dark:hover:bg-white dark:hover:text-zinc-950"
              >
                <Eye size={14} /> Preview
              </button>

              <span className="h-4 w-px bg-zinc-200/80 dark:bg-zinc-700/80" />

              <button
                type="button"
                onClick={handleDiscardClick}
                disabled={isSubmitting}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold text-zinc-500 transition hover:bg-red-500/10 hover:text-red-600 active:scale-95 disabled:opacity-40 dark:text-zinc-400 dark:hover:text-red-400"
              >
                <Trash2 size={14} /> Discard
              </button>
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-14">
            {/* ---------------- Editor ---------------- */}
            <div>
              <AnimatePresence mode="wait">
                {/* ---------- STEP 1: IDENTITY ---------- */}
                {step === 1 && (
                  <motion.section
                    key="step1"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.24, ease: 'easeOut' }}
                  >
                    <h1 style={serif} className="text-3xl font-bold tracking-tight sm:text-4xl">
                      Give your community a face
                    </h1>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                      Add a cover and logo, then name it. Every change updates your live preview automatically.
                    </p>

                    {/* Cover + Logo Visual Composer */}
                    <div className="mt-8">
                      <div
                        onDragOver={(e) => {
                          e.preventDefault();
                          setDragField('cover');
                        }}
                        onDragLeave={() => setDragField(null)}
                        onDrop={(e) => handleDrop(e, 'cover')}
                        className={`group relative h-44 w-full overflow-hidden rounded-[1.75rem] border transition-all sm:h-52 ${
                          dragField === 'cover'
                            ? 'border-[#5C1A24] bg-[#5C1A24]/5 dark:border-[#a63b4d]'
                            : formData.coverPreview
                            ? 'border-zinc-200/80 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900'
                            : 'border-dashed border-zinc-300 bg-white hover:border-[#5C1A24]/50 dark:border-zinc-700 dark:bg-zinc-900/60 dark:hover:border-[#a63b4d]/60'
                        }`}
                      >
                        {formData.coverPreview ? (
                          <>
                            <img
                              src={formData.coverPreview}
                              alt="Cover"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                            />
                            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/35 opacity-0 backdrop-blur-[2px] transition-opacity group-hover:opacity-100">
                              <div className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold ${glassBadge}`}>
                                <Camera size={14} /> Replace cover
                              </div>
                            </div>
                          </>
                        ) : (
                          <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-1.5 px-4 text-center text-zinc-400">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200/80 bg-zinc-50 text-zinc-500 transition-transform group-hover:scale-105 dark:border-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-300">
                              <ImagePlus size={20} />
                            </div>
                            <span className="text-sm font-bold text-zinc-700 dark:text-zinc-200">
                              {dragField === 'cover'
                                ? 'Drop to set cover'
                                : 'Add a cover image'}
                            </span>
                            <span className="text-xs text-zinc-400">
                              Drag &amp; drop or click · Best around 1200 × 400
                            </span>
                          </div>
                        )}

                        <input
                          type="file"
                          accept="image/*"
                          aria-label="Upload cover image"
                          onChange={(e) => handleFileChange(e, 'cover')}
                          className="absolute inset-0 z-20 h-full w-full cursor-pointer opacity-0"
                        />

                        {formData.coverPreview && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              clearFile('cover');
                            }}
                            aria-label="Remove cover"
                            className={`absolute right-3 top-3 z-30 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition hover:text-red-500 ${glassBadge}`}
                          >
                            <X size={12} /> Remove
                          </button>
                        )}
                      </div>

                      {/* Overlapping Logo Picker */}
                      <div className="-mt-10 ml-5 flex items-end gap-4">
                        <div
                          onDragOver={(e) => {
                            e.preventDefault();
                            setDragField('logo');
                          }}
                          onDragLeave={() => setDragField(null)}
                          onDrop={(e) => handleDrop(e, 'logo')}
                          className={`group relative z-30 h-20 w-20 shrink-0 overflow-hidden rounded-[1.35rem] border-4 border-[#fafafa] bg-white shadow-md transition dark:border-[#09090b] dark:bg-zinc-800 ${
                            dragField === 'logo'
                              ? 'scale-105 ring-2 ring-[#5C1A24] dark:ring-[#a63b4d]'
                              : ''
                          }`}
                        >
                          {formData.logoPreview ? (
                            <>
                              <img
                                src={formData.logoPreview}
                                alt="Logo"
                                className="h-full w-full object-cover"
                              />
                              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity group-hover:opacity-100">
                                <Camera size={16} className="text-white" />
                              </div>
                            </>
                          ) : (
                            <div className="pointer-events-none flex h-full w-full items-center justify-center text-zinc-400 transition-colors group-hover:text-[#5C1A24] dark:group-hover:text-[#d08b96]">
                              <ImagePlus size={22} />
                            </div>
                          )}
                          <input
                            type="file"
                            accept="image/*"
                            aria-label="Upload logo"
                            onChange={(e) => handleFileChange(e, 'logo')}
                            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                          />
                        </div>

                        <div className="pb-2 text-xs">
                          {formData.logo ? (
                            <button
                              type="button"
                              onClick={() => clearFile('logo')}
                              className="font-semibold text-zinc-500 transition hover:text-red-500"
                            >
                              Remove logo
                            </button>
                          ) : (
                            <div className="inline-flex items-center gap-1.5 font-semibold text-zinc-500 dark:text-zinc-400">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#5C1A24] dark:bg-[#c98a94]" />
                              Community logo (required)
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Text Fields (Clean Matte Surfaces) */}
                    <div className="mt-9 space-y-7">
                      <div>
                        <div className="flex items-center justify-between">
                          <label htmlFor="cc-name" className={labelCls}>
                            Name
                          </label>
                          <span className="font-mono text-[11px] text-zinc-400">
                            {formData.name.length}/60
                          </span>
                        </div>
                        <input
                          id="cc-name"
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          maxLength={60}
                          placeholder="Minimalist Designers"
                          style={serif}
                          className="mt-1 w-full border-b border-zinc-200 bg-transparent py-2.5 text-3xl font-bold outline-none transition-colors placeholder:text-zinc-300 focus:border-[#5C1A24] dark:border-zinc-800 dark:placeholder:text-zinc-700 dark:focus:border-[#a63b4d]"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              nextStep();
                            }
                          }}
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between">
                          <label htmlFor="cc-desc" className={labelCls}>
                            Description
                          </label>
                          <span className="font-mono text-[11px] text-zinc-400">
                            {formData.description.length}/280
                          </span>
                        </div>
                        <textarea
                          id="cc-desc"
                          name="description"
                          value={formData.description}
                          onChange={handleChange}
                          maxLength={280}
                          rows={3}
                          placeholder="What will members share and talk about here?"
                          className={`mt-2 w-full resize-none rounded-2xl p-4 text-sm leading-relaxed outline-none transition focus:border-[#5C1A24]/60 focus:ring-4 focus:ring-[#5C1A24]/5 dark:focus:border-[#a63b4d]/70 dark:focus:ring-[#a63b4d]/10 ${crispCard}`}
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between">
                          <label htmlFor="cc-tags" className={labelCls}>
                            Tags
                          </label>
                          <span className="font-mono text-[11px] text-zinc-400">
                            {formData.tags.length}/5
                          </span>
                        </div>

                        <div
                          className={`mt-2 flex flex-wrap items-center gap-2 rounded-2xl px-3.5 py-2.5 transition focus-within:border-[#5C1A24]/60 focus-within:ring-4 focus-within:ring-[#5C1A24]/5 dark:focus-within:border-[#a63b4d]/70 ${crispCard}`}
                        >
                          <AnimatePresence initial={false}>
                            {formData.tags.map((tag, index) => (
                              <motion.span
                                key={tag}
                                layout
                                initial={{ opacity: 0, scale: 0.85 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.85 }}
                                className="inline-flex items-center gap-1 rounded-full bg-zinc-900 py-1 pl-3 pr-1.5 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950"
                              >
                                #{tag}
                                <button
                                  type="button"
                                  onClick={() => removeTag(index)}
                                  aria-label={`Remove tag ${tag}`}
                                  className="rounded-full p-0.5 opacity-70 transition hover:bg-white/20 hover:opacity-100 dark:hover:bg-black/15"
                                >
                                  <X size={12} />
                                </button>
                              </motion.span>
                            ))}
                          </AnimatePresence>

                          <input
                            id="cc-tags"
                            type="text"
                            value={tagInput}
                            onChange={(e) => setTagInput(e.target.value)}
                            onKeyDown={handleTagAdd}
                            disabled={formData.tags.length >= 5}
                            placeholder={
                              formData.tags.length >= 5
                                ? 'Maximum tags reached'
                                : 'Type a tag and press Enter (e.g. watercolor)'
                            }
                            className="min-w-[160px] flex-1 bg-transparent py-1 text-sm outline-none placeholder:text-zinc-400 disabled:opacity-50"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.section>
                )}

                {/* ---------- STEP 2: CHARTER ---------- */}
                {step === 2 && (
                  <motion.section
                    key="step2"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.24, ease: 'easeOut' }}
                  >
                    <h1 style={serif} className="text-3xl font-bold tracking-tight sm:text-4xl">
                      Set the ground rules
                    </h1>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                      Choose who can come in, then write the few rules every member agrees to before launching.
                    </p>

                    <div
                      className="mt-8 grid gap-3 sm:grid-cols-2"
                      role="radiogroup"
                      aria-label="Privacy"
                    >
                      {[
                        {
                          id: 'public',
                          icon: Globe,
                          title: 'Public',
                          text: 'Anyone can find the community and read its chat.',
                        },
                        {
                          id: 'private',
                          icon: Lock,
                          title: 'Private',
                          text: 'Only approved members can view chat and posts.',
                        },
                      ].map(({ id, icon: Icon, title, text }) => {
                        const active = formData.privacy === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() =>
                              setFormData((prev) => ({ ...prev, privacy: id }))
                            }
                            className={`flex flex-col items-start gap-2 rounded-[1.5rem] border p-5 text-left transition-all active:scale-[0.985] ${
                              active
                                ? 'border-zinc-900 bg-zinc-900 text-white shadow-lg shadow-zinc-900/10 dark:border-white dark:bg-white dark:text-zinc-950'
                                : 'border-zinc-200/90 bg-white text-zinc-700 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300 dark:hover:border-zinc-600'
                            }`}
                          >
                            <div className="flex w-full items-center justify-between">
                              <div className="mt-1 flex items-center gap-2 text-lg font-bold">
                                <Icon size={20} />
                                <span style={serif}>{title}</span>
                              </div>
                              <div
                                className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                                  active
                                    ? 'border-transparent bg-[#5C1A24] text-white dark:bg-[#822637]'
                                    : 'border-zinc-300 dark:border-zinc-700'
                                }`}
                              >
                                {active && <CircleCheck size={12} />}
                              </div>
                            </div>
                            <span
                              className={`text-sm leading-relaxed ${
                                active ? 'opacity-80' : 'text-zinc-500 dark:text-zinc-400'
                              }`}
                            >
                              {text}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className={`mt-8 rounded-[1.75rem] p-5 sm:p-6 ${crispCard}`}>
                      <div className="flex items-center justify-between">
                        <h2 className={labelCls}>Community rules</h2>
                        <span className="font-mono text-xs text-zinc-400">
                          {cleanRules.length} active
                        </span>
                      </div>

                      <ol className="mt-4 space-y-1.5">
                        <AnimatePresence initial={false}>
                          {formData.rules.map((rule, index) => (
                            <motion.li
                              key={index}
                              layout
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="flex items-center gap-3 overflow-hidden"
                            >
                              <span
                                style={serif}
                                className="w-6 shrink-0 text-right text-lg italic text-[#5C1A24] dark:text-[#d08b96]"
                              >
                                {index + 1}
                              </span>
                              <input
                                type="text"
                                value={rule}
                                onChange={(e) =>
                                  handleRuleChange(index, e.target.value)
                                }
                                placeholder="Write a rule..."
                                aria-label={`Rule ${index + 1}`}
                                className="flex-1 border-b border-zinc-200/80 bg-transparent py-2.5 text-sm outline-none transition-colors focus:border-[#5C1A24] dark:border-zinc-800 dark:focus:border-[#a63b4d]"
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault();
                                    addRule();
                                  }
                                }}
                              />
                              <button
                                type="button"
                                onClick={() => removeRule(index)}
                                aria-label={`Remove rule ${index + 1}`}
                                className="rounded-full p-2 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-red-500 dark:hover:bg-zinc-800"
                              >
                                <X size={16} />
                              </button>
                            </motion.li>
                          ))}
                        </AnimatePresence>
                      </ol>

                      <button
                        type="button"
                        onClick={addRule}
                        className="mt-4 ml-9 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-[#5C1A24] transition hover:bg-[#5C1A24]/10 dark:text-[#d08b96] dark:hover:bg-[#a63b4d]/15"
                      >
                        <Plus size={14} /> Add a rule
                      </button>
                    </div>
                  </motion.section>
                )}
              </AnimatePresence>

              {/* Bottom Actions (Floating Liquid-Glass Pill on Mobile, Clean Row on Desktop) */}
              <div className="fixed inset-x-4 bottom-4 z-40 lg:static lg:mt-12">
                <div
                  className={`flex items-center justify-between gap-2 rounded-full p-1 lg:p-2 px-1 lg:px-2  lg:border-0 lg:bg-transparent lg:shadow-none lg:ring-0 lg:backdrop-blur-none ${liquidGlass}`}
                >
                  {step === 2 ? (
                    <button
                      type="button"
                      onClick={prevStep}
                      disabled={isSubmitting}
                      className={ghostBtn}
                    >
                      <ArrowLeft size={16} /> Back
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsPreviewOpen(true)}
                      className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold text-zinc-600 transition hover:bg-zinc-200/60 dark:text-zinc-300 dark:hover:bg-zinc-800 lg:invisible"
                    >
                      <Eye size={15} /> Preview
                    </button>
                  )}

                  {step === 1 ? (
                    <button type="button" onClick={nextStep} className={primaryBtn}>
                      Continue <ArrowRight size={16} />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={openReviewAndLaunch}
                      disabled={isSubmitting}
                      className={primaryBtn}
                    >
                      Review &amp; launch <ArrowRight size={16} />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* ---------------- Sticky Live Preview (Desktop) ---------------- */}
            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <div className="mb-3 flex items-center justify-between">
                  <p className={labelCls}>Live Hub Preview</p>
                </div>

                <LivePreview
                  data={formData}
                  onExpand={() => setIsPreviewOpen(true)}
                />

                <p className="mt-4 text-xs leading-relaxed text-zinc-400">
                  {step === 1 &&
                    'Edit on the left—nothing goes live until you review and publish.'}
                  {step === 2 &&
                    `${cleanRules.length} ${cleanRules.length === 1 ? 'rule' : 'rules'} set. Open Review & launch when ready to verify and publish.`}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};

export default CreateCommunityPage;