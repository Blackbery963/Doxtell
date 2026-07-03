// import React, { useEffect, useState } from 'react';
// import { X, Layers, CheckCircle2, ChevronRight } from 'lucide-react';

// export default function PlaybookLightbox({ isOpen, onClose, resource }) {
//   const [activeStep, setActiveStep] = useState(1);

//   // Prevent background scrolling when open
//   useEffect(() => {
//     if (isOpen) document.body.style.overflow = 'hidden';
//     else document.body.style.overflow = 'unset';
//     return () => { document.body.style.overflow = 'unset'; };
//   }, [isOpen]);

//   if (!isOpen || !resource) return null;

//   // MOCK STEPS - Replace with resource.steps from your backend
//   const mockSteps = Array.from({ length: resource.stepsCount || 5 }).map((_, i) => ({
//     id: i + 1,
//     title: `Phase ${i + 1}: ${['Setup', 'Configuration', 'Integration', 'Testing', 'Deployment'][i % 5]}`,
//     content: `Detailed instructions for step ${i + 1}. This is where the core playbook logic goes.`,
//     imageUrl: resource.coverUrl 
//   }));

//   return (
//     <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
//       {/* Backdrop */}
//       <div 
//         className="absolute inset-0 bg-zinc-900/80 backdrop-blur-sm transition-opacity"
//         onClick={onClose}
//       />

//       {/* Modal Content - Wide layout for side-by-side steps */}
//       <div className="relative w-full max-w-6xl h-[85vh] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col sm:flex-row animate-in fade-in zoom-in-95 duration-200">
        
//         {/* Close Button (Absolute to the whole modal) */}
//         <button 
//           onClick={onClose}
//           className="absolute top-4 right-4 p-2 bg-white/50 dark:bg-black/50 hover:bg-white dark:hover:bg-black text-zinc-900 dark:text-zinc-100 rounded-full backdrop-blur-md transition-all z-20 shadow-sm border border-zinc-200 dark:border-zinc-800"
//         >
//           <X className="w-5 h-5" />
//         </button>

//         {/* Sidebar: Steps Navigation */}
//         <div className="w-full sm:w-1/3 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 flex flex-col h-[30vh] sm:h-full">
//           <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
//             <div className="flex items-center gap-2 mb-2 text-zinc-500 dark:text-zinc-400 text-sm font-semibold uppercase tracking-wider">
//               <Layers className="w-4 h-4" />
//               {resource.difficulty} Playbook
//             </div>
//             <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 leading-tight">
//               {resource.title}
//             </h2>
//           </div>
          
//           <div className="flex-1 overflow-y-auto p-4 space-y-2 hide-scrollbar">
//             {mockSteps.map((step) => (
//               <button
//                 key={step.id}
//                 onClick={() => setActiveStep(step.id)}
//                 className={`w-full flex items-center justify-between p-4 rounded-xl text-left transition-all ${
//                   activeStep === step.id
//                     ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 shadow-md'
//                     : 'bg-transparent text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
//                 }`}
//               >
//                 <div className="flex items-center gap-3">
//                   <div className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
//                     activeStep === step.id ? 'bg-white/20 dark:bg-black/20' : 'bg-zinc-200 dark:bg-zinc-800'
//                   }`}>
//                     {step.id}
//                   </div>
//                   <span className="font-medium">{step.title}</span>
//                 </div>
//                 {activeStep > step.id && (
//                   <CheckCircle2 className="w-4 h-4 text-emerald-500" />
//                 )}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Main Content Area: Active Step Details */}
//         <div className="flex-1 overflow-y-auto bg-zinc-50 dark:bg-zinc-950 p-6 sm:p-10 h-[55vh] sm:h-full hide-scrollbar relative">
//           <div className="max-w-3xl mx-auto">
//             <span className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2 block">
//               Step {activeStep} of {mockSteps.length}
//             </span>
//             <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">
//               {mockSteps[activeStep - 1].title}
//             </h1>
            
//             {/* Visual/Image for the step */}
//             <div className="w-full h-64 sm:h-96 rounded-2xl overflow-hidden mb-8 border border-zinc-200 dark:border-zinc-800 shadow-sm">
//               <img 
//                 src={mockSteps[activeStep - 1].imageUrl} 
//                 alt="Step visual" 
//                 className="w-full h-full object-cover"
//               />
//             </div>

//             {/* Execution Content */}
//             <div className="prose dark:prose-invert prose-zinc max-w-none">
//               <p className="text-lg leading-relaxed">
//                 {mockSteps[activeStep - 1].content}
//               </p>
//               <p>
//                 In a real scenario, this section would render markdown or rich text explaining exactly what the user needs to execute for this specific step of the playbook, including code snippets or diagrams.
//               </p>
//             </div>

//             {/* Bottom Nav */}
//             <div className="mt-12 pt-6 border-t border-zinc-200 dark:border-zinc-800 flex justify-end">
//               {activeStep < mockSteps.length ? (
//                 <button 
//                   onClick={() => setActiveStep(prev => prev + 1)}
//                   className="flex items-center gap-2 px-6 py-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-xl font-medium hover:scale-105 transition-transform"
//                 >
//                   Next Step <ChevronRight className="w-4 h-4" />
//                 </button>
//               ) : (
//                 <button 
//                   onClick={onClose}
//                   className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl font-medium hover:scale-105 transition-transform"
//                 >
//                   Complete Playbook <CheckCircle2 className="w-4 h-4" />
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }



import React, { useEffect, useState } from 'react';
import { 
  X, Layers, Check, ChevronRight, Terminal, 
  AlertCircle, Play, CheckCircle2, Copy 
} from 'lucide-react';

export default function PlaybookLightbox({ isOpen, onClose, resource }) {
  const [activeStep, setActiveStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [copied, setCopied] = useState(false);

  // Prevent background scrolling when open
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen || !resource) return null;

  // ENHANCED MOCK STEPS - Simulating rich playbook content
  const mockSteps = [
    {
      id: 1,
      title: "Environment Initialization",
      time: "5 min",
      content: "Before we begin, ensure your local environment has the required dependencies. You'll need Node.js v18+ and the latest version of the Hearthen CLI.",
      code: "npm install -g hearthen-cli\nhearthen init --template playbook",
      callout: "If you encounter a permissions error, try running the command with sudo or check your npm global configurations.",
    },
    {
      id: 2,
      title: "Configure the Matrix",
      time: "10 min",
      content: "Next, we need to map our routing logic. Open your core configuration file and establish the baseline parameters for the user flow.",
      code: "export const config = {\n  runtime: 'edge',\n  regions: ['iad1'],\n};",
      imageUrl: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=1000&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "Deploy Micro-Interactions",
      time: "15 min",
      content: "Inject the interaction hooks into your UI components. This step connects the visual feedback loop to the user's tactile inputs.",
      callout: "Ensure your Framer Motion library is updated to prevent layout shift during the animation phase.",
    },
    {
      id: 4,
      title: "Execute Test Suite",
      time: "5 min",
      content: "Run the automated playbook tests to verify that all components are rendering correctly and state is managed properly.",
      code: "npm run test:e2e -- --watch",
    },
    {
      id: 5,
      title: "Production Launch",
      time: "2 min",
      content: "Your playbook is successfully configured. Push your changes to the main branch to trigger the production deployment pipeline.",
    }
  ];

  const handleNextStep = () => {
    if (!completedSteps.includes(activeStep)) {
      setCompletedSteps([...completedSteps, activeStep]);
    }
    if (activeStep < mockSteps.length) {
      setActiveStep(prev => prev + 1);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const progressPercentage = (completedSteps.length / mockSteps.length) * 100;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-4 md:p-8">
      {/* ── BACKDROP ── */}
      <div 
        className="absolute inset-0 bg-zinc-900/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* ── MODAL CONTAINER ── */}
      <div className="relative w-full h-full max-w-6xl sm:rounded-[2rem] bg-white dark:bg-zinc-950 shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-300 border border-zinc-200 dark:border-zinc-800">
        
        {/* Absolute Progress Bar (Top) */}
        <div className="absolute top-0 left-0 w-full h-1 bg-zinc-100 dark:bg-zinc-900 z-50">
          <div 
            className="h-full bg-emerald-500 transition-all duration-500 ease-out"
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
          
          {/* Header */}
          <div className="p-6 md:p-8 pb-4 border-b border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-2 mb-3 text-emerald-600 dark:text-emerald-500 text-xs font-bold uppercase tracking-widest">
              <Layers className="w-3.5 h-3.5" />
              Playbook
            </div>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 leading-tight mb-2">
              {resource.title}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {completedSteps.length} of {mockSteps.length} steps completed
            </p>
          </div>
          
          {/* Vertical Stepper */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 hide-scrollbar">
            <div className="relative">
              {/* Connecting Line */}
              <div className="absolute left-[11px] top-2 bottom-6 w-0.5 bg-zinc-200 dark:bg-zinc-800 z-0" />

              <div className="space-y-6 relative z-10">
                {mockSteps.map((step) => {
                  const isCompleted = completedSteps.includes(step.id);
                  const isActive = activeStep === step.id;
                  
                  return (
                    <button
                      key={step.id}
                      onClick={() => setActiveStep(step.id)}
                      className="w-full flex items-start gap-4 text-left group"
                    >
                      {/* Step Indicator */}
                      <div className={`mt-0.5 relative flex items-center justify-center w-6 h-6 rounded-full border-[1.5px] transition-all bg-white dark:bg-zinc-950
                        ${isCompleted 
                          ? 'border-emerald-500 text-emerald-500' 
                          : isActive 
                            ? 'border-zinc-900 dark:border-zinc-100 text-zinc-900 dark:text-zinc-100 shadow-[0_0_0_3px_rgba(24,24,27,0.1)] dark:shadow-[0_0_0_3px_rgba(255,255,255,0.1)]' 
                            : 'border-zinc-300 dark:border-zinc-700 text-zinc-400 dark:text-zinc-600 group-hover:border-zinc-400'
                        }`}
                      >
                        {isCompleted ? <Check className="w-3.5 h-3.5" /> : <span className="text-[10px] font-bold">{step.id}</span>}
                      </div>

                      {/* Step Title */}
                      <div>
                        <p className={`text-sm font-semibold transition-colors
                          ${isActive ? 'text-zinc-900 dark:text-zinc-100' : isCompleted ? 'text-zinc-600 dark:text-zinc-400' : 'text-zinc-500 dark:text-zinc-500'}`}
                        >
                          {step.title}
                        </p>
                        <p className="text-xs text-zinc-400 dark:text-zinc-600 mt-0.5">
                          {step.time}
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
          
          {/* Subtle Blueprint Grid Background */}
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02] pointer-events-none" 
               style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

          {/* Scrollable Content Area */}
          <div className="flex-1 overflow-y-auto p-6 md:p-12 hide-scrollbar z-10">
            <div className="max-w-2xl mx-auto">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-100 dark:bg-zinc-900 rounded-lg text-xs font-bold text-zinc-500 dark:text-zinc-400 mb-6">
                <Play className="w-3 h-3" /> Step {activeStep}
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">
                {mockSteps[activeStep - 1].title}
              </h1>

              <div className="prose dark:prose-invert prose-zinc prose-lg max-w-none">
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                  {mockSteps[activeStep - 1].content}
                </p>

                {/* Callout Box */}
                {mockSteps[activeStep - 1].callout && (
                  <div className="my-8 p-5 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 rounded-xl flex gap-4">
                    <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-500 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-amber-900 dark:text-amber-200/80 m-0">
                      {mockSteps[activeStep - 1].callout}
                    </p>
                  </div>
                )}

                {/* Optional Image */}
                {mockSteps[activeStep - 1].imageUrl && (
                  <div className="my-8 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
                    <img 
                      src={mockSteps[activeStep - 1].imageUrl} 
                      alt="Step visual" 
                      className="w-full h-auto object-cover"
                    />
                  </div>
                )}

                {/* Code / Terminal Block */}
                {mockSteps[activeStep - 1].code && (
                  <div className="my-8 rounded-xl overflow-hidden bg-[#0d0d0d] border border-zinc-800 shadow-2xl">
                    <div className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-b border-zinc-800">
                      <div className="flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-zinc-500" />
                        <span className="text-xs font-mono text-zinc-500">Terminal</span>
                      </div>
                      <button 
                        onClick={() => copyToClipboard(mockSteps[activeStep - 1].code)}
                        className="text-zinc-500 hover:text-white transition-colors flex items-center gap-1.5"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                        <span className="text-xs">{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <div className="p-4 overflow-x-auto">
                      <pre className="font-mono text-sm text-zinc-300 m-0 leading-relaxed">
                        {mockSteps[activeStep - 1].code}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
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

            {activeStep < mockSteps.length ? (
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
                className="flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]"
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