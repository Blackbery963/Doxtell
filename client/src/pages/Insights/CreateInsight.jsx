// /**
//  * CreateInsight.jsx
//  * ----------------------------------------------------------------
//  * PURPOSE:
//  * Main container/orchestrator for the "Create Resource" wizard
//  * (Deep Dive or Playbook). This was previously one large file and
//  * has been split into 4 files for maintainability:
//  *
//  *   CreateInsight.jsx          <- this file (state, handlers, shell)
//  *   components/Step1Content.jsx   <- type, title, body, tags
//  *   components/Step2Visual.jsx    <- cover image + gallery uploads
//  *   components/Step3Preview.jsx   <- final read-only preview
//  *
//  * RESPONSIBLE FOR:
//  *  - Owning ALL wizard state (resource type, title, content, steps,
//  *    tags, cover image, gallery images, current step, publishing flag)
//  *  - All handler/business logic (add/update/remove step, tag add/remove,
//  *    image upload/remove, publish action)
//  *  - Page chrome: sticky header, compact step-progress bar, and the
//  *    fixed bottom action bar (Back / Next / Publish)
//  *  - Switching between Step1Content / Step2Visual / Step3Preview
//  *    based on `currentStep`
//  *
//  * Adjust file paths below ("./components/...") to match wherever you
//  * place the components folder relative to this file.
//  * ----------------------------------------------------------------
//  */

// import React, { useState, useRef } from 'react';
// import {
//   User, ChevronRight, Sparkles, Loader2,
//   FileText, ImagePlus, CheckCircle2,
// } from 'lucide-react';
// import { Link, useNavigate } from 'react-router-dom';
// import { Toaster, toast } from 'sonner';
// import {createDeepdive, createPlaybook} from '../../service/insight.service.js'
// import { validateDeepDive, validatePlaybook } from '../../utils/validateInsights.utils.js';

// import Step1Content from './CreateComponents/Step1Content';
// import Step2Visual from './CreateComponents/Step2Visuals';
// import Step3Preview from './CreateComponents/Step3Preview'
// import Header from '../../components/common/Header.jsx';

// export default function CreateInsight() {
//   const fileInputRef = useRef(null);
//   const galleryInputRef = useRef(null);
//   const navigate = useNavigate()

//   const [currentStep, setCurrentStep] = useState(1);
//   const [isPublishing, setIsPublishing] = useState(false);

//   const [resourceType, setResourceType] = useState('Deep Dive');
//   const [title, setTitle] = useState('');
//   const [tags, setTags] = useState([]);
//   const [tagInput, setTagInput] = useState('');

//   // const [contributors, setContributors] = useState('');
//   const [summary, setSummary] = useState('');
//   const [readTime, setReadTime] = useState('');
//   const [mainContent, setMainContent] = useState('');

//   const [steps, setSteps] = useState([{ id: 1, title: '', content: '' }]);

//   const [coverImage, setCoverImage] = useState(null);
//   const [galleryImages, setGalleryImages] = useState([]);

//   // ── Playbook step handlers ──────────────────────────────────
//   const handleAddStep = () => {
//     setSteps([...steps, { id: Date.now(), title: '', content: '' }]);
//   };

//   const handleUpdateStep = (id, field, value) => {
//     setSteps(steps.map(step => step.id === id ? { ...step, [field]: value } : step));
//   };

//   const handleRemoveStep = (id) => {
//     if (steps.length > 1) setSteps(steps.filter(step => step.id !== id));
//   };

//   // ── Tag handlers ─────────────────────────────────────────────
//   const handleAddTag = (e) => {
//     if (e.key === 'Enter' && tagInput.trim() !== '') {
//       e.preventDefault();
//       if (!tags.includes(tagInput.trim()) && tags.length < 5) {
//         setTags([...tags, tagInput.trim()]);
//       }
//       setTagInput('');
//     }
//   };

//   const removeTag = (tagToRemove) => setTags(tags.filter(tag => tag !== tagToRemove));

//   // ── Image handlers ───────────────────────────────────────────
//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//        if (!file) return;

//        setCoverImage({
//         file,
//         preview: URL.createObjectURL(file)
//        });
//   };

//   // Add this helper function outside your main component
// const calculateReadTime = (text) => {
//   if (!text || typeof text !== 'string') return '1 min';
  
//   const wpm = 200; // Average reading speed of 200 words per minute
//   const words = text.trim().split(/\s+/).length;
//   const time = Math.ceil(words / wpm);
  
//   return `${time} min`; // e.g., "3 min"
// };

//   const handleGalleryUpload = (e) => {
//     const files = Array.from(e.target.files);
//     const remaining = 6 - galleryImages.length;

//     const toAdd = files.slice(0, remaining).map(file => ({
//       id: Date.now() + Math.random(),
//       file,
//       url: URL.createObjectURL(file),
//     }));
//     setGalleryImages(prev => [...prev, ...toAdd]);
//     e.target.value = '';
//   };

//   const removeGalleryImage = (id) => {
//     setGalleryImages(prev => prev.filter(img => img.id !== id));
//   };


//   // ── Form Reset Helper ──────────────────────────────────────────
//   const resetForm = () => {
//     setCurrentStep(1); // Send user back to step 1
//     setTitle('');
//     setTags([]);
//     setTagInput('');
//     setSummary('');
//     setReadTime('');
//     setMainContent('');
//     setSteps([{ id: 1, title: '', content: '' }]);
    
//     // Clean up object URLs to prevent memory leaks before clearing
//     if (coverImage?.preview) URL.revokeObjectURL(coverImage.preview);
//     galleryImages.forEach(img => URL.revokeObjectURL(img.url));
    
//     setCoverImage(null);
//     setGalleryImages([]);
//   };


//   // ── Publish handler ──────────────────────────────────────────
//   const handlePublish = async () => {

//     let error = null;

//     if (resourceType === "Deep Dive") {
//       error = validateDeepDive({title, mainContent, summary, coverImage, galleryImage: galleryImages})
//     }else{
//       error = validatePlaybook({title, steps, coverImage, galleryImage: galleryImages})
//     }

//     if(error){
//       toast.error(error);
//       return
//     }


//     try {
//       setIsPublishing(true)
//       const actualCoverImage = coverImage.file ? coverImage.file : coverImage;

//       const actualGalleryImages = galleryImages.map(img => img.file);
     
//       if (resourceType == "Deep Dive") {
//         await createDeepdive({
//          title,
//          summary,
//          content: mainContent,
//          readTime: calculateReadTime(mainContent),
//          tags,
//          coverImage: actualCoverImage,
//          galleryImages: actualGalleryImages
//         })
//       } else {
//         await createPlaybook ({
//           mainTitle: title,
//           readTime: calculateReadTime(steps.map(s => s.content).join()),
//           steps: steps.map(step => ({
//             title: step.title,
//             description: step.content
//           })),
//           coverImage: actualCoverImage,
//           galleryImages: actualGalleryImages
//         });
//       }
//       // works for both deepdive and playbook
//       toast.success(`${resourceType} created successfully`);

//       resetForm();
      
//       navigate('/insights/hub')
      

//     } catch (error) {
//       toast.error(error.message)
//     } finally {
//       setIsPublishing(false)
//     }
//   };

//   // ── Wizard steps config (for progress bar) ──────────────────
//   const wizardSteps = [
//     { num: 1, label: 'Content', icon: FileText },
//     { num: 2, label: 'Visuals', icon: ImagePlus },
//     { num: 3, label: 'Preview', icon: CheckCircle2 },
//   ];

//   return (
//     <div className="min-h-screen bg-zinc-100 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100
//       font-sans selection:bg-zinc-200 dark:selection:bg-zinc-800 pb-24 transition-colors duration-300">
//       <Toaster position="top-center" richColors theme="system" />

//       {/* ── HEADER ── */}
//       <Header/>

//       {/* ── COMPACT WIZARD PROGRESS ── */}
//       <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-20 pb-2">
//         <div className="flex items-center gap-0">
//           {wizardSteps.map((step, i) => (
//             <React.Fragment key={step.num}>
//               {/* Step pill */}
//               <button
//                 onClick={() => setCurrentStep(step.num)}
//                 className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all
//                   ${currentStep === step.num
//                     ? 'text-zinc-900 dark:text-zinc-100'
//                     : currentStep > step.num
//                       ? 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200'
//                       : 'text-zinc-400 dark:text-zinc-600 hover:text-zinc-600 dark:hover:text-zinc-400'
//                   }`}
//               >
//                 <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all
//                   ${currentStep === step.num
//                     ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950'
//                     : currentStep > step.num
//                       ? 'bg-zinc-300 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300'
//                       : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-500'
//                   }`}>
//                   {currentStep > step.num
//                     ? <CheckCircle2 className="w-3.5 h-3.5" />
//                     : step.num
//                   }
//                 </div>
//                 <span className="hidden sm:block">{step.label}</span>
//               </button>

//               {/* Connector */}
//               {i < wizardSteps.length - 1 && (
//                 <div className={`flex-1 h-px mx-1 transition-colors
//                   ${currentStep > step.num
//                     ? 'bg-zinc-400 dark:bg-zinc-600'
//                     : 'bg-zinc-200 dark:bg-zinc-800'
//                   }`}
//                 />
//               )}
//             </React.Fragment>
//           ))}
//         </div>
//       </div>

//       {/* ── CONTENT AREA ── */}
//       <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6">
//         {currentStep === 1 && (
//           <Step1Content
//             resourceType={resourceType}
//             setResourceType={setResourceType}
//             title={title}
//             setTitle={setTitle}
//             summary={summary}
//             setSummary={setSummary}
//             readTime={readTime}
//             setReadTime={setReadTime}
//             mainContent={mainContent}
//             setMainContent={setMainContent}
//             steps={steps}
//             handleAddStep={handleAddStep}
//             handleUpdateStep={handleUpdateStep}
//             handleRemoveStep={handleRemoveStep}
//             tags={tags}
//             tagInput={tagInput}
//             setTagInput={setTagInput}
//             handleAddTag={handleAddTag}
//             removeTag={removeTag}
//           />
//         )}

//         {currentStep === 2 && (
//           <Step2Visual
//             resourceType={resourceType}
//             coverImage={coverImage}
//             setCoverImage={setCoverImage}
//             handleImageUpload={handleImageUpload}
//             fileInputRef={fileInputRef}
//             galleryImages={galleryImages}
//             handleGalleryUpload={handleGalleryUpload}
//             removeGalleryImage={removeGalleryImage}
//             galleryInputRef={galleryInputRef}
//           />
//         )}

//         {currentStep === 3 && (
//           <Step3Preview
//             resourceType={resourceType}
//             title={title}
//             summary={summary}
//             mainContent={mainContent}
//             steps={steps}
//             coverImage={coverImage}
//             galleryImages={galleryImages}
//             tags={tags}
//           />
//         )}
//       </div>

//       {/* ── BOTTOM ACTION BAR ── */}
//       <div className="fixed bottom-0 left-0 w-full
//         bg-white/80 dark:bg-zinc-950/80
//         backdrop-blur-xl
//         border-t border-zinc-200 dark:border-zinc-800/60
//         p-4 z-40">
//         <div className="max-w-2xl mx-auto flex items-center justify-between">
//           <button
//             onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
//             className={`px-5 py-2.5 text-sm font-medium
//               text-zinc-500 dark:text-zinc-400
//               hover:text-zinc-900 dark:hover:text-zinc-100
//               transition-colors
//               ${currentStep === 1 ? 'opacity-0 pointer-events-none' : ''}`}
//           >
//             Back
//           </button>

//           {currentStep < 3 ? (
//             <button
//               onClick={() => setCurrentStep(currentStep + 1)}
//               className="flex items-center gap-2 px-6 py-2.5 text-sm font-semibold
//                 text-white dark:text-zinc-950
//                 bg-zinc-900 dark:bg-zinc-100
//                 rounded-xl
//                 hover:bg-zinc-700 dark:hover:bg-white
//                 active:scale-95 transition-all shadow-sm"
//             >
//               Next <ChevronRight className="w-4 h-4" />
//             </button>
//           ) : (
//             <button
//               onClick={handlePublish}
//               disabled={isPublishing}
//               className="flex items-center gap-2 px-8 py-2.5 text-sm font-bold
//                 text-white dark:text-zinc-950
//                 bg-zinc-900 dark:bg-zinc-100
//                 rounded-xl
//                 hover:bg-zinc-700 dark:hover:bg-white
//                 active:scale-95 transition-all shadow-sm
//                 disabled:opacity-60"
//             >
//               {isPublishing
//                 ? <Loader2 className="w-4 h-4 animate-spin" />
//                 : <Sparkles className="w-4 h-4" />}
//               {isPublishing ? 'Publishing...' : 'Publish'}
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }











import React, { useState, useRef } from 'react';
import { Eye, Sparkles, Loader2, Radar } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { Toaster, toast } from 'sonner';
import { createDeepdive, createPlaybook } from '../../service/insight.service.js';
import { validateDeepDive, validatePlaybook } from '../../utils/validateInsights.utils.js';
import BrandLogo from '../../components/common/BrandLogo.jsx';


import Header from '../../components/common/Header.jsx';
import MediaStage from './CreateComponents/MediaStage';
import InsightEditorForm from './CreateComponents/InsightEditorForm';
import PreviewModal from './CreateComponents/PreviewModal';

const calculateReadTime = (text) => {
  if (!text || typeof text !== 'string' || !text.trim()) return '1 min';
  const words = text.trim().split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 200))} min`;
};

export default function CreateInsight() {
  const mediaInputRef = useRef(null);
  const navigate = useNavigate();

  const [isPublishing, setIsPublishing] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const [resourceType, setResourceType] = useState('Deep Dive');
  const [title, setTitle] = useState('');
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState('');

  const [summary, setSummary] = useState('');
  const [readTime, setReadTime] = useState('');
  const [mainContent, setMainContent] = useState('');

  const [steps, setSteps] = useState([{ id: 1, title: '', content: '' }]);

  // Unified media pool (max 7: 1 cover + up to 6 gallery images)
  const [mediaItems, setMediaItems] = useState([]);
  const [coverId, setCoverId] = useState(null);

  const activeCover =
    mediaItems.find((item) => item.id === coverId) || mediaItems[0] || null;
  const coverImage = activeCover
    ? { file: activeCover.file, preview: activeCover.url }
    : null;
  const galleryImages = mediaItems
    .filter((item) => item.id !== activeCover?.id)
    .slice(0, 6);

  const autoReadTime =
    resourceType === 'Deep Dive'
      ? calculateReadTime(mainContent)
      : calculateReadTime(steps.map((s) => s.content).join(' '));

  // ── Playbook step handlers ──────────────────────────────────
  const handleAddStep = () => {
    setSteps((prev) => [...prev, { id: Date.now(), title: '', content: '' }]);
  };

  const handleUpdateStep = (id, field, value) => {
    setSteps((prev) =>
      prev.map((step) => (step.id === id ? { ...step, [field]: value } : step))
    );
  };

  const handleRemoveStep = (id) => {
    if (steps.length > 1) {
      setSteps((prev) => prev.filter((step) => step.id !== id));
    }
  };

  // ── Tag handlers ─────────────────────────────────────────────
  const handleAddTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim() !== '') {
      e.preventDefault();
      const clean = tagInput.trim().replace(/^#/, '');
      if (clean && !tags.includes(clean) && tags.length < 5) {
        setTags([...tags, clean]);
      }
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove) =>
    setTags((prev) => prev.filter((tag) => tag !== tagToRemove));

  // ── Media handlers ───────────────────────────────────────────
  const addMediaFiles = (fileList) => {
    const files = Array.from(fileList || []).filter((f) =>
      f.type.startsWith('image/')
    );
    if (!files.length) return;

    const remaining = 7 - mediaItems.length;
    if (remaining <= 0) {
      toast.error('Maximum 7 images allowed (1 cover + 6 gallery)');
      return;
    }

    const toAdd = files.slice(0, remaining).map((file) => ({
      id: Date.now() + Math.random(),
      file,
      name: file.name,
      url: URL.createObjectURL(file),
    }));

    setMediaItems((prev) => {
      if (prev.length === 0 && toAdd.length > 0) {
        setCoverId(toAdd[0].id);
      }
      return [...prev, ...toAdd];
    });
  };

  const handleMediaInputChange = (e) => {
    addMediaFiles(e.target.files);
    e.target.value = '';
  };

  const removeMediaItem = (id) => {
    setMediaItems((prev) => {
      const target = prev.find((img) => img.id === id);
      if (target?.url) URL.revokeObjectURL(target.url);
      const next = prev.filter((img) => img.id !== id);
      if (activeCover?.id === id) {
        setCoverId(next[0]?.id || null);
      }
      return next;
    });
  };

  // ── Form Reset Helper ────────────────────────────────────────
  const resetForm = () => {
    setTitle('');
    setTags([]);
    setTagInput('');
    setSummary('');
    setReadTime('');
    setMainContent('');
    setSteps([{ id: 1, title: '', content: '' }]);

    mediaItems.forEach((img) => URL.revokeObjectURL(img.url));
    setMediaItems([]);
    setCoverId(null);
  };

  // ── Publish handler ──────────────────────────────────────────
  const handlePublish = async () => {
    const error =
      resourceType === 'Deep Dive'
        ? validateDeepDive({
            title,
            mainContent,
            summary,
            coverImage,
            galleryImage: galleryImages,
          })
        : validatePlaybook({
            title,
            steps,
            coverImage,
            galleryImage: galleryImages,
          });

    if (error) {
      toast.error(error);
      return;
    }

    try {
      setIsPublishing(true);
      const actualCoverImage = coverImage?.file ? coverImage.file : coverImage;
      const actualGalleryImages = galleryImages.map((img) => img.file);

      if (resourceType === 'Deep Dive') {
        await createDeepdive({
          title,
          summary,
          content: mainContent,
          readTime: calculateReadTime(mainContent),
          tags,
          coverImage: actualCoverImage,
          galleryImages: actualGalleryImages,
        });
      } else {
        await createPlaybook({
          mainTitle: title,
          readTime: calculateReadTime(steps.map((s) => s.content).join(' ')),
          steps: steps.map((step) => ({
            title: step.title,
            description: step.content,
          })),
          coverImage: actualCoverImage,
          galleryImages: actualGalleryImages,
        });
      }

      toast.success(`${resourceType} created successfully`);
      setIsPreviewOpen(false);
      resetForm();
      navigate('/insights/hub');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div
      className="min-h-screen lg:h-screen lg:overflow-hidden lg:flex lg:flex-col
      bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100
      font-Quicksand selection:bg-zinc-900 selection:text-white dark:selection:bg-zinc-100 dark:selection:text-zinc-950
      pb-20 lg:pb-0 transition-colors duration-300"
    >
      <Toaster position="top-center" richColors theme="system" />
      <header className="fixed  w-full mx-auto top-0 inset-x-0 z-50 h-16 px-4 md:px-0 flex items-center justify-between 
        bg-white/70 dark:bg-zinc-950/70 backdrop-blur-md 
        border-b border-zinc-200 dark:border-zinc-900 transition-colors duration-300">
        
        <div className='max-w-7xl w-full flex items-center justify-between mx-auto
        '>
        {/* Left: Logo */}
        <BrandLogo/>

        {/* Right Icons */}
        <div className="flex items-center gap-6">
          <Link to="/insights/hub" title="Go to Insights Hub">
            <Radar className="w-5 h-5 text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors cursor-pointer" />
          </Link>
        </div>
        </div>
      </header>
      {/* ── LOCKED DESKTOP WORKSPACE (7XL) ── */}
      <div
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-20 sm:pt-24
        lg:flex-1 lg:min-h-0 lg:flex lg:flex-col"
      >
        {/* Fixed Top Action Strip */}
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-zinc-200/80 dark:border-zinc-800/80">
          <div className="flex items-start flex-col gap-2">
            <div className=' flex items-center justify-center gap-2'>
            <h1 className="text-base sm:text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              Create {resourceType}
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-zinc-200/70 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 tabular-nums">
              {readTime.trim() || autoReadTime}
            </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            {resourceType === 'Deep Dive'
            ? 'In-depth research, analysis, and structured findings.'
            : 'Actionable, step-by-step guide to execute a workflow.'}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Single Preview Trigger */}
            <button
              type="button"
              onClick={() => setIsPreviewOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium
                bg-white/80 dark:bg-zinc-900/70 backdrop-blur-md
                border border-zinc-200/90 dark:border-zinc-800
                text-zinc-700 dark:text-zinc-200
                hover:bg-zinc-100 dark:hover:bg-zinc-800/90
                hover:border-zinc-300 dark:hover:border-zinc-700
                active:scale-[0.98] transition-all"
            >
              <Eye className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
              <span>Preview</span>
            </button>

            {/* Publish Action */}
            {/* <button
              type="button"
              onClick={handlePublish}
              disabled={isPublishing}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold
                bg-zinc-900 dark:bg-zinc-100
                text-white dark:text-zinc-950
                hover:bg-zinc-800 dark:hover:bg-white
                active:scale-[0.98] transition-all shadow-xs
                disabled:opacity-50"
            >
              {isPublishing ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              <span>{isPublishing ? 'Publishing...' : 'Publish'}</span>
            </button> */}
            <button
              type="button"
              onClick={handlePublish}
              disabled={isPublishing}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold
                bg-[#5C1A24] dark:bg-[#822637]
                text-white
                hover:bg-[#4a1520] dark:hover:bg-[#962d40]
                active:scale-[0.98] transition-all shadow-sm shadow-[#5C1A24]/20
                disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPublishing ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              <span>{isPublishing ? 'Publishing...' : 'Publish'}</span>
            </button>
          </div>
        </div>

        {/* ── TWO-COLUMN SPLIT (LEFT STATIC, RIGHT SCROLLS) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 lg:flex-1 lg:min-h-0 lg:overflow-hidden">
          {/* LEFT: Fixed Media Stage */}
          <div className="lg:col-span-5 lg:h-full lg:overflow-hidden">
            <MediaStage
              mediaItems={mediaItems}
              activeCoverId={activeCover?.id || null}
              onSelectCover={setCoverId}
              onRemoveMedia={removeMediaItem}
              onAddFiles={addMediaFiles}
              onInputChange={handleMediaInputChange}
              mediaInputRef={mediaInputRef}
            />
          </div>

          {/* RIGHT: Independently Scrollable Editor Form */}
          <div
            className="lg:col-span-7 lg:h-full lg:overflow-y-auto lg:pr-3 lg:pb-24
              [&::-webkit-scrollbar]:w-1.5
              [&::-webkit-scrollbar-track]:bg-transparent
              [&::-webkit-scrollbar-thumb]:rounded-full
              [&::-webkit-scrollbar-thumb]:bg-zinc-300/80
              dark:[&::-webkit-scrollbar-thumb]:bg-zinc-800"
          >
            <InsightEditorForm
              resourceType={resourceType}
              setResourceType={setResourceType}
              title={title}
              setTitle={setTitle}
              summary={summary}
              setSummary={setSummary}
              readTime={readTime}
              setReadTime={setReadTime}
              autoReadTime={autoReadTime}
              mainContent={mainContent}
              setMainContent={setMainContent}
              steps={steps}
              handleAddStep={handleAddStep}
              handleUpdateStep={handleUpdateStep}
              handleRemoveStep={handleRemoveStep}
              tags={tags}
              tagInput={tagInput}
              setTagInput={setTagInput}
              handleAddTag={handleAddTag}
              removeTag={removeTag}
            />
          </div>
        </div>
      </div>

      {/* ── ON-DEMAND FROSTED PREVIEW MODAL ── */}
      <PreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        onPublish={handlePublish}
        isPublishing={isPublishing}
        resourceType={resourceType}
        title={title}
        summary={summary}
        readTime={readTime.trim() || autoReadTime}
        mainContent={mainContent}
        steps={steps}
        coverImage={coverImage}
        galleryImages={galleryImages}
        tags={tags}
      />
    </div>
  );
}