import React, { useEffect, useState } from 'react';
import { 
  X, Layers, Check, ChevronRight, Play, CheckCircle2, Image as ImageIcon
} from 'lucide-react';

export default function PlaybookLightbox({ isOpen, onClose, resource }) {
  const [activeStep, setActiveStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState([]);

  // Prevent background scrolling when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Reset state when opening a new playbook
      setActiveStep(1);
      setCompletedSteps([]);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen, resource]);

  if (!isOpen || !resource) return null;

  // Fallback in case steps are empty
  const playbookSteps = resource.steps && resource.steps.length > 0 
    ? resource.steps 
    : [{ title: 'Overview', description: 'No specific steps were provided for this playbook.' }];
  
  const gallery = resource.galleryImages || [];

  const handleNextStep = () => {
    if (!completedSteps.includes(activeStep)) {
      setCompletedSteps([...completedSteps, activeStep]);
    }
    if (activeStep < playbookSteps.length) {
      setActiveStep(prev => prev + 1);
    }
  };

  const progressPercentage = (completedSteps.length / playbookSteps.length) * 100;

  // Get the current step data safely based on activeStep (1-indexed)
  const currentStepData = playbookSteps[activeStep - 1];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-4 md:p-8">
      {/* ── BACKDROP ── */}
      <div 
        className="absolute inset-0 bg-zinc-900/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* ── MODAL CONTAINER ── */}
      <div className="relative w-full h-full max-w-6xl sm:rounded-[2rem] bg-white dark:bg-zinc-950 shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-300 border border-zinc-200 dark:border-zinc-800">
        
        {/* Progress Bar (Top) */}
        <div className="absolute top-0 left-0 w-full h-1 bg-zinc-100 dark:bg-zinc-900 z-50">
          <div 
            className="h-full bg-orange-500 transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Global Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 md:top-6 md:right-6 z-50 p-2.5 bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-900 dark:text-white rounded-full transition-all"
        >
          <X className="w-4 h-4" />
        </button>

        {/* ── LEFT SIDEBAR: STEPPER NAVIGATION ── */}
        <div className="w-full md:w-80 bg-zinc-50 dark:bg-zinc-900/50 border-r border-zinc-200 dark:border-zinc-800 flex flex-col flex-shrink-0">
          
          <div className="p-6 md:p-8 pb-4 border-b border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-2 mb-3 text-orange-600 dark:text-orange-500 text-xs font-bold uppercase tracking-widest">
              <Layers className="w-3.5 h-3.5" />
              Playbook
            </div>
            {/* MATCHED TO DB: resource.mainTitle */}
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 leading-tight mb-2">
              {resource.mainTitle}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {completedSteps.length} of {playbookSteps.length} steps completed
            </p>
          </div>
          
          {/* Vertical Stepper */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 hide-scrollbar">
            <div className="relative">
              <div className="absolute left-[11px] top-2 bottom-6 w-0.5 bg-zinc-200 dark:bg-zinc-800 z-0" />

              <div className="space-y-6 relative z-10">
                {playbookSteps.map((step, index) => {
                  const stepNumber = index + 1;
                  const isCompleted = completedSteps.includes(stepNumber);
                  const isActive = activeStep === stepNumber;
                  
                  return (
                    <button
                      key={stepNumber}
                      onClick={() => setActiveStep(stepNumber)}
                      className="w-full flex items-start gap-4 text-left group"
                    >
                      <div className={`mt-0.5 relative flex items-center justify-center w-6 h-6 rounded-full border-[1.5px] transition-all bg-white dark:bg-zinc-950
                        ${isCompleted 
                          ? 'border-orange-500 text-orange-500' 
                          : isActive 
                            ? 'border-zinc-900 dark:border-zinc-100 text-zinc-900 dark:text-zinc-100 shadow-[0_0_0_3px_rgba(24,24,27,0.1)] dark:shadow-[0_0_0_3px_rgba(255,255,255,0.1)]' 
                            : 'border-zinc-300 dark:border-zinc-700 text-zinc-400 dark:text-zinc-600 group-hover:border-zinc-400'
                        }`}
                      >
                        {isCompleted ? <Check className="w-3.5 h-3.5" /> : <span className="text-[10px] font-bold">{stepNumber}</span>}
                      </div>

                      <div>
                        {/* MATCHED TO DB: step.title */}
                        <p className={`text-sm font-semibold transition-colors leading-tight
                          ${isActive ? 'text-zinc-900 dark:text-zinc-100' : isCompleted ? 'text-zinc-600 dark:text-zinc-400' : 'text-zinc-500 dark:text-zinc-500'}`}
                        >
                          {step.title}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT CONTENT: ACTIVE STEP ── */}
        <div className="flex-1 flex flex-col h-[60vh] md:h-full relative">
          
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02] pointer-events-none" 
               style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

          {/* Scrollable Content Area */}
          <div className="flex-1 overflow-y-auto p-6 md:p-12 hide-scrollbar z-10">
            <div className="max-w-3xl mx-auto">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-100 dark:bg-zinc-900 rounded-lg text-xs font-bold text-zinc-500 dark:text-zinc-400 mb-6">
                <Play className="w-3 h-3" /> Step {activeStep}
              </div>

              {/* MATCHED TO DB: step.title */}
              <h1 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-8">
                {currentStepData?.title}
              </h1>

              {/* MATCHED TO DB: step.description */}
              <div className="prose dark:prose-invert prose-zinc prose-lg max-w-none">
                <div className="text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium whitespace-pre-wrap">
                  {currentStepData?.description}
                </div>
              </div>

              {/* GALLERY DISPLAY (Visual Reference) */}
              {gallery.length > 0 && activeStep === 1 && (
                <div className="mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-800">
                  <div className="flex items-center gap-2 mb-6">
                    <ImageIcon className="w-5 h-5 text-zinc-400" />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-500">Playbook Visual Reference</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {gallery.map((imgUrl, idx) => (
                      <div key={idx} className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 aspect-video relative group">
                        <img 
                          src={imgUrl?.url} 
                          alt={`Reference ${idx + 1}`} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Sticky Footer Actions */}
          <div className="p-6 md:px-12 md:py-6 border-t border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md z-20 flex items-center justify-between">
            <button 
              onClick={() => setActiveStep(prev => Math.max(1, prev - 1))}
              disabled={activeStep === 1}
              className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 disabled:opacity-30 transition-colors"
            >
              Previous
            </button>

            {activeStep < playbookSteps.length ? (
              <button 
                onClick={handleNextStep}
                className="flex items-center gap-2 px-6 py-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-xl font-bold hover:scale-105 active:scale-95 transition-all shadow-md"
              >
                Mark Complete & Next <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button 
                onClick={() => {
                  handleNextStep();
                  setTimeout(onClose, 600);
                }}
                className="flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-bold hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)]"
              >
                Complete Playbook <CheckCircle2 className="w-5 h-5" />
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}