/**
 * CreateInsight.jsx
 * ----------------------------------------------------------------
 * PURPOSE:
 * Main container/orchestrator for the "Create Resource" wizard
 * (Deep Dive or Playbook). This was previously one large file and
 * has been split into 4 files for maintainability:
 *
 *   CreateInsight.jsx          <- this file (state, handlers, shell)
 *   components/Step1Content.jsx   <- type, title, body, tags
 *   components/Step2Visual.jsx    <- cover image + gallery uploads
 *   components/Step3Preview.jsx   <- final read-only preview
 *
 * RESPONSIBLE FOR:
 *  - Owning ALL wizard state (resource type, title, content, steps,
 *    tags, cover image, gallery images, current step, publishing flag)
 *  - All handler/business logic (add/update/remove step, tag add/remove,
 *    image upload/remove, publish action)
 *  - Page chrome: sticky header, compact step-progress bar, and the
 *    fixed bottom action bar (Back / Next / Publish)
 *  - Switching between Step1Content / Step2Visual / Step3Preview
 *    based on `currentStep`
 *
 * Adjust file paths below ("./components/...") to match wherever you
 * place the components folder relative to this file.
 * ----------------------------------------------------------------
 */

import React, { useState, useRef } from 'react';
import {
  User, ChevronRight, Sparkles, Loader2,
  FileText, ImagePlus, CheckCircle2,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Toaster, toast } from 'sonner';
import {createDeepdive, createPlaybook} from '../../service/insight.service.js'
import { validateDeepDive, validatePlaybook } from '../../utils/validateInsights.utils.js';

import Step1Content from './CreateComponents/Step1Content';
import Step2Visual from './CreateComponents/Step2Visuals';
import Step3Preview from './CreateComponents/Step3Preview'

export default function CreateInsight() {
  const fileInputRef = useRef(null);
  const galleryInputRef = useRef(null);
  const navigate = useNavigate()

  const [currentStep, setCurrentStep] = useState(1);
  const [isPublishing, setIsPublishing] = useState(false);

  const [resourceType, setResourceType] = useState('Deep Dive');
  const [title, setTitle] = useState('');
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState('');

  // const [contributors, setContributors] = useState('');
  const [summary, setSummary] = useState('');
  const [readTime, setReadTime] = useState('');
  const [mainContent, setMainContent] = useState('');

  const [steps, setSteps] = useState([{ id: 1, title: '', content: '' }]);

  const [coverImage, setCoverImage] = useState(null);
  const [galleryImages, setGalleryImages] = useState([]);

  // ── Playbook step handlers ──────────────────────────────────
  const handleAddStep = () => {
    setSteps([...steps, { id: Date.now(), title: '', content: '' }]);
  };

  const handleUpdateStep = (id, field, value) => {
    setSteps(steps.map(step => step.id === id ? { ...step, [field]: value } : step));
  };

  const handleRemoveStep = (id) => {
    if (steps.length > 1) setSteps(steps.filter(step => step.id !== id));
  };

  // ── Tag handlers ─────────────────────────────────────────────
  const handleAddTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim() !== '') {
      e.preventDefault();
      if (!tags.includes(tagInput.trim()) && tags.length < 5) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove) => setTags(tags.filter(tag => tag !== tagToRemove));

  // ── Image handlers ───────────────────────────────────────────
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
       if (!file) return;

       setCoverImage({
        file,
        preview: URL.createObjectURL(file)
       });
  };

  // Add this helper function outside your main component
const calculateReadTime = (text) => {
  if (!text || typeof text !== 'string') return '1 min';
  
  const wpm = 200; // Average reading speed of 200 words per minute
  const words = text.trim().split(/\s+/).length;
  const time = Math.ceil(words / wpm);
  
  return `${time} min`; // e.g., "3 min"
};

  const handleGalleryUpload = (e) => {
    const files = Array.from(e.target.files);
    const remaining = 6 - galleryImages.length;

    const toAdd = files.slice(0, remaining).map(file => ({
      id: Date.now() + Math.random(),
      file,
      url: URL.createObjectURL(file),
    }));
    setGalleryImages(prev => [...prev, ...toAdd]);
    e.target.value = '';
  };

  const removeGalleryImage = (id) => {
    setGalleryImages(prev => prev.filter(img => img.id !== id));
  };


  // ── Form Reset Helper ──────────────────────────────────────────
  const resetForm = () => {
    setCurrentStep(1); // Send user back to step 1
    setTitle('');
    setTags([]);
    setTagInput('');
    setSummary('');
    setReadTime('');
    setMainContent('');
    setSteps([{ id: 1, title: '', content: '' }]);
    
    // Clean up object URLs to prevent memory leaks before clearing
    if (coverImage?.preview) URL.revokeObjectURL(coverImage.preview);
    galleryImages.forEach(img => URL.revokeObjectURL(img.url));
    
    setCoverImage(null);
    setGalleryImages([]);
  };


  // ── Publish handler ──────────────────────────────────────────
  const handlePublish = async () => {

    let error = null;

    if (resourceType === "Deep Dive") {
      error = validateDeepDive({title, mainContent, summary, coverImage, galleryImage: galleryImages})
    }else{
      error = validatePlaybook({title, steps, coverImage, galleryImage: galleryImages})
    }

    if(error){
      toast.error(error);
      return
    }


    try {
      setIsPublishing(true)
      const actualCoverImage = coverImage.file ? coverImage.file : coverImage;

      const actualGalleryImages = galleryImages.map(img => img.file);
     
      if (resourceType == "Deep Dive") {
        await createDeepdive({
         title,
         summary,
         content: mainContent,
         readTime: calculateReadTime(mainContent),
         tags,
         coverImage: actualCoverImage,
         galleryImages: actualGalleryImages
        })
      } else {
        await createPlaybook ({
          mainTitle: title,
          readTime: calculateReadTime(steps.map(s => s.content).join()),
          steps: steps.map(step => ({
            title: step.title,
            description: step.content
          })),
          coverImage: actualCoverImage,
          galleryImages: actualGalleryImages
        });
      }
      // works for both deepdive and playbook
      toast.success(`${resourceType} created successfully`);

      resetForm();
      
      navigate('/insights/hub')
      

    } catch (error) {
      toast.error(error.message)
    } finally {
      setIsPublishing(false)
    }
  };

  // ── Wizard steps config (for progress bar) ──────────────────
  const wizardSteps = [
    { num: 1, label: 'Content', icon: FileText },
    { num: 2, label: 'Visuals', icon: ImagePlus },
    { num: 3, label: 'Preview', icon: CheckCircle2 },
  ];

  return (
    <div className="min-h-screen bg-zinc-100 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100
      font-sans selection:bg-zinc-200 dark:selection:bg-zinc-800 pb-24 transition-colors duration-300">
      <Toaster position="top-center" richColors theme="system" />

      {/* ── HEADER ── */}
      <header className="sticky top-0 z-50  h-16 px-4 md:px-6 flex items-center justify-between
        bg-white/70 dark:bg-zinc-950/70
        backdrop-blur-md
        border-b border-zinc-200 dark:border-zinc-800/60
        transition-colors duration-300">
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="group flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-zinc-900 dark:bg-zinc-100
              flex items-center justify-center
              text-zinc-100 dark:text-zinc-950 font-bold text-sm">P</div>
            <h1 className="text-xl font-bold tracking-tight
              text-zinc-900 dark:text-zinc-100
              group-hover:opacity-70 transition-opacity font-Lugrasimo hidden sm:block">
              Hearthen
            </h1>
          </Link>

          <Link to="/profile"
            className="p-2 rounded-full
              bg-zinc-100 dark:bg-zinc-900
              border border-zinc-200 dark:border-zinc-800
              hover:bg-zinc-200 dark:hover:bg-zinc-800
              transition-colors cursor-pointer">
            <User className="w-4 h-4 text-zinc-600 dark:text-zinc-300" />
          </Link>
        </div>
      </header>

      {/* ── COMPACT WIZARD PROGRESS ── */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-6 pb-2">
        <div className="flex items-center gap-0">
          {wizardSteps.map((step, i) => (
            <React.Fragment key={step.num}>
              {/* Step pill */}
              <button
                onClick={() => setCurrentStep(step.num)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all
                  ${currentStep === step.num
                    ? 'text-zinc-900 dark:text-zinc-100'
                    : currentStep > step.num
                      ? 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200'
                      : 'text-zinc-400 dark:text-zinc-600 hover:text-zinc-600 dark:hover:text-zinc-400'
                  }`}
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all
                  ${currentStep === step.num
                    ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950'
                    : currentStep > step.num
                      ? 'bg-zinc-300 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300'
                      : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-500'
                  }`}>
                  {currentStep > step.num
                    ? <CheckCircle2 className="w-3.5 h-3.5" />
                    : step.num
                  }
                </div>
                <span className="hidden sm:block">{step.label}</span>
              </button>

              {/* Connector */}
              {i < wizardSteps.length - 1 && (
                <div className={`flex-1 h-px mx-1 transition-colors
                  ${currentStep > step.num
                    ? 'bg-zinc-400 dark:bg-zinc-600'
                    : 'bg-zinc-200 dark:bg-zinc-800'
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ── CONTENT AREA ── */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6">
        {currentStep === 1 && (
          <Step1Content
            resourceType={resourceType}
            setResourceType={setResourceType}
            title={title}
            setTitle={setTitle}
            summary={summary}
            setSummary={setSummary}
            readTime={readTime}
            setReadTime={setReadTime}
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
        )}

        {currentStep === 2 && (
          <Step2Visual
            resourceType={resourceType}
            coverImage={coverImage}
            setCoverImage={setCoverImage}
            handleImageUpload={handleImageUpload}
            fileInputRef={fileInputRef}
            galleryImages={galleryImages}
            handleGalleryUpload={handleGalleryUpload}
            removeGalleryImage={removeGalleryImage}
            galleryInputRef={galleryInputRef}
          />
        )}

        {currentStep === 3 && (
          <Step3Preview
            resourceType={resourceType}
            title={title}
            summary={summary}
            mainContent={mainContent}
            steps={steps}
            coverImage={coverImage}
            galleryImages={galleryImages}
            tags={tags}
          />
        )}
      </div>

      {/* ── BOTTOM ACTION BAR ── */}
      <div className="fixed bottom-0 left-0 w-full
        bg-white/80 dark:bg-zinc-950/80
        backdrop-blur-xl
        border-t border-zinc-200 dark:border-zinc-800/60
        p-4 z-40">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <button
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            className={`px-5 py-2.5 text-sm font-medium
              text-zinc-500 dark:text-zinc-400
              hover:text-zinc-900 dark:hover:text-zinc-100
              transition-colors
              ${currentStep === 1 ? 'opacity-0 pointer-events-none' : ''}`}
          >
            Back
          </button>

          {currentStep < 3 ? (
            <button
              onClick={() => setCurrentStep(currentStep + 1)}
              className="flex items-center gap-2 px-6 py-2.5 text-sm font-semibold
                text-white dark:text-zinc-950
                bg-zinc-900 dark:bg-zinc-100
                rounded-xl
                hover:bg-zinc-700 dark:hover:bg-white
                active:scale-95 transition-all shadow-sm"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handlePublish}
              disabled={isPublishing}
              className="flex items-center gap-2 px-8 py-2.5 text-sm font-bold
                text-white dark:text-zinc-950
                bg-zinc-900 dark:bg-zinc-100
                rounded-xl
                hover:bg-zinc-700 dark:hover:bg-white
                active:scale-95 transition-all shadow-sm
                disabled:opacity-60"
            >
              {isPublishing
                ? <Loader2 className="w-4 h-4 animate-spin" />
                : <Sparkles className="w-4 h-4" />}
              {isPublishing ? 'Publishing...' : 'Publish'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}