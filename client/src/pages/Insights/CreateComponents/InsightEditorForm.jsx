// import React, { useRef, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { Plus, X, Microscope, Layers } from 'lucide-react';

// export default function InsightEditorForm({
//   resourceType,
//   setResourceType,
//   title,
//   setTitle,
//   summary,
//   setSummary,
//   readTime,
//   setReadTime,
//   autoReadTime,
//   mainContent,
//   setMainContent,
//   steps,
//   handleAddStep,
//   handleUpdateStep,
//   handleRemoveStep,
//   tags,
//   tagInput,
//   setTagInput,
//   handleAddTag,
//   removeTag,
// }) {
//   const titleRef = useRef(null);

//   useEffect(() => {
//     if (titleRef.current) {
//       titleRef.current.style.height = 'auto';
//       titleRef.current.style.height = `${titleRef.current.scrollHeight}px`;
//     }
//   }, [title]);

//   return (
//     <div className="space-y-7">
//       {/* Segmented Format Switcher */}
//       <div
//         className="inline-flex p-1 rounded-xl
//         bg-zinc-200/70 dark:bg-zinc-900
//         border border-zinc-200/80 dark:border-zinc-800/80"
//       >
//         {[
//           { key: 'Deep Dive', Icon: Microscope },
//           { key: 'Playbook', Icon: Layers },
//         ].map(({ key, Icon }) => {
//           const active = resourceType === key;
//           return (
//             <button
//               key={key}
//               type="button"
//               onClick={() => setResourceType(key)}
//               className={`relative flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors
//                 ${
//                   active
//                     ? 'text-zinc-950 dark:text-white'
//                     : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
//                 }`}
//             >
//               {active && (
//                 <motion.div
//                   layoutId="editorTypePill"
//                   transition={{ type: 'spring', stiffness: 450, damping: 35 }}
//                   className="absolute inset-0 rounded-lg bg-white dark:bg-zinc-800 shadow-xs"
//                 />
//               )}
//               <Icon className="relative z-10 w-3.5 h-3.5" />
//               <span className="relative z-10">{key}</span>
//             </button>
//           );
//         })}
//       </div>

//       {/* Borderless Editorial Title */}
//       <div>
//         <textarea
//           ref={titleRef}
//           value={title || ''}
//           onChange={(e) => setTitle(e.target.value)}
//           placeholder={`${resourceType} title...`}
//           rows={1}
//           className="w-full bg-transparent text-3xl sm:text-4xl font-bold tracking-tight
//             text-zinc-900 dark:text-zinc-100
//             placeholder:text-zinc-300 dark:placeholder:text-zinc-700
//             outline-none resize-none overflow-hidden leading-[1.2]"
//         />
//       </div>

//       {/* Dynamic Body */}
//       {resourceType === 'Deep Dive' ? (
//         <div className="space-y-5">
//           {/* Summary */}
//           <div className="relative">
//             <textarea
//               value={summary || ''}
//               onChange={(e) => setSummary(e.target.value)}
//               maxLength={250}
//               rows={2}
//               placeholder="Write a concise summary for cards and previews..."
//               className="w-full bg-white/75 dark:bg-zinc-900/45 backdrop-blur-xl
//                 border border-zinc-200/80 dark:border-zinc-800/80
//                 focus:border-zinc-400 dark:focus:border-zinc-600
//                 rounded-xl px-4 py-3 pr-16 text-sm leading-relaxed
//                 text-zinc-900 dark:text-zinc-100
//                 placeholder:text-zinc-400 dark:placeholder:text-zinc-600
//                 outline-none transition-colors resize-none"
//             />
//             <span className="absolute bottom-3 right-3.5 text-[11px] text-zinc-400 dark:text-zinc-600 tabular-nums">
//               {summary?.length || 0}/250
//             </span>
//           </div>

//           {/* Main Content */}
//           <textarea
//             value={mainContent || ''}
//             onChange={(e) => setMainContent(e.target.value)}
//             placeholder={`# Introduction\n\nStart writing your deep dive...\n\n# Key Findings\n\nShare your research, observations, and insights...`}
//             className="w-full min-h-96 bg-white/75 dark:bg-zinc-900/35 backdrop-blur-xl
//               border border-zinc-200/80 dark:border-zinc-800/80
//               focus:border-zinc-400 dark:focus:border-zinc-600
//               rounded-2xl px-5 py-4 text-sm sm:text-[15px] leading-[1.75]
//               text-zinc-800 dark:text-zinc-200
//               placeholder:text-zinc-400 dark:placeholder:text-zinc-600
//               outline-none transition-colors resize-y"
//           />
//         </div>
//       ) : (
//         /* Playbook Steps */
//         <div className="space-y-4">
//           {(steps || []).map((step, index) => (
//             <div key={step.id} className="group relative pl-10">
//               {index < steps.length - 1 && (
//                 <div
//                   aria-hidden="true"
//                   className="absolute left-[13px] top-8 bottom-[-16px] w-px bg-zinc-200 dark:bg-zinc-800"
//                 />
//               )}

//               <div
//                 className="absolute left-0 top-3.5 w-7 h-7 rounded-full
//                 bg-white dark:bg-zinc-900
//                 border border-zinc-200 dark:border-zinc-800
//                 flex items-center justify-center
//                 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 tabular-nums"
//               >
//                 {index + 1}
//               </div>

//               <div
//                 className="p-4 rounded-xl bg-white/75 dark:bg-zinc-900/45 backdrop-blur-xl
//                 border border-zinc-200/80 dark:border-zinc-800/80
//                 focus-within:border-zinc-400 dark:focus-within:border-zinc-600 transition-colors"
//               >
//                 <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-zinc-100 dark:border-zinc-800/70">
//                   <input
//                     type="text"
//                     value={step.title || ''}
//                     onChange={(e) => handleUpdateStep(step.id, 'title', e.target.value)}
//                     placeholder={`Step ${index + 1} title`}
//                     className="flex-1 bg-transparent text-sm font-semibold
//                       text-zinc-900 dark:text-zinc-100
//                       placeholder:text-zinc-400 dark:placeholder:text-zinc-600 outline-none"
//                   />
//                   {steps?.length > 1 && (
//                     <button
//                       type="button"
//                       onClick={() => handleRemoveStep(step.id)}
//                       className="p-1 text-zinc-400 hover:text-red-500 dark:hover:text-red-400
//                         opacity-0 group-hover:opacity-100 transition-opacity"
//                     >
//                       <X className="w-3.5 h-3.5" />
//                     </button>
//                   )}
//                 </div>

//                 <textarea
//                   value={step.content || ''}
//                   onChange={(e) => handleUpdateStep(step.id, 'content', e.target.value)}
//                   placeholder="Describe this step..."
//                   rows={2}
//                   className="w-full bg-transparent text-sm leading-relaxed
//                     text-zinc-600 dark:text-zinc-300
//                     placeholder:text-zinc-400 dark:placeholder:text-zinc-600
//                     outline-none resize-none"
//                 />
//               </div>
//             </div>
//           ))}

//           <div className="pl-10">
//             <button
//               type="button"
//               onClick={handleAddStep}
//               className="w-full py-2.5 rounded-xl text-xs font-medium
//                 text-zinc-500 dark:text-zinc-400
//                 border border-dashed border-zinc-300 dark:border-zinc-800
//                 hover:border-zinc-400 dark:hover:border-zinc-600
//                 hover:text-zinc-900 dark:hover:text-zinc-200
//                 flex items-center justify-center gap-1.5 transition-colors"
//             >
//               <Plus className="w-3.5 h-3.5" /> Add step
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Read Time & Tags */}
//       <div className="pt-6 border-t border-zinc-200/70 dark:border-zinc-800/70 grid grid-cols-1 sm:grid-cols-2 gap-4">
//         <div>
//           <label className="block text-[11px] font-medium text-zinc-400 dark:text-zinc-500 mb-1.5">
//             {resourceType === 'Deep Dive' ? 'Read time' : 'Est. duration'}
//           </label>
//           <input
//             type="text"
//             value={readTime || ''}
//             onChange={(e) => setReadTime(e.target.value)}
//             placeholder={`Auto (${autoReadTime})`}
//             className="w-full bg-white/75 dark:bg-zinc-900/45 backdrop-blur-md
//               border border-zinc-200/80 dark:border-zinc-800/80
//               focus:border-zinc-400 dark:focus:border-zinc-600
//               rounded-xl px-3.5 py-2 text-sm
//               text-zinc-900 dark:text-zinc-100
//               placeholder:text-zinc-400 dark:placeholder:text-zinc-600
//               outline-none transition-colors"
//           />
//         </div>

//         <div>
//           <label className="block text-[11px] font-medium text-zinc-400 dark:text-zinc-500 mb-1.5">
//             Tags ({tags?.length || 0}/5)
//           </label>
//           <input
//             type="text"
//             value={tagInput || ''}
//             onChange={(e) => setTagInput(e.target.value)}
//             onKeyDown={handleAddTag}
//             disabled={(tags?.length || 0) >= 5}
//             placeholder={(tags?.length || 0) >= 5 ? 'Max 5 tags' : 'Press Enter to add...'}
//             className="w-full bg-white/75 dark:bg-zinc-900/45 backdrop-blur-md
//               border border-zinc-200/80 dark:border-zinc-800/80
//               focus:border-zinc-400 dark:focus:border-zinc-600
//               rounded-xl px-3.5 py-2 text-sm
//               text-zinc-900 dark:text-zinc-100
//               placeholder:text-zinc-400 dark:placeholder:text-zinc-600
//               disabled:opacity-40 outline-none transition-colors"
//           />

//           {tags?.length > 0 && (
//             <div className="flex flex-wrap gap-1.5 mt-2">
//               {tags.map((tag) => (
//                 <span
//                   key={tag}
//                   className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg
//                     bg-zinc-200/60 dark:bg-zinc-800/80
//                     text-xs font-medium text-zinc-700 dark:text-zinc-300"
//                 >
//                   #{tag}
//                   <button
//                     type="button"
//                     onClick={() => removeTag(tag)}
//                     className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
//                   >
//                     <X className="w-3 h-3" />
//                   </button>
//                 </span>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  X,
  Microscope,
  Layers,
  Clock3,
  FileText,
  AlignLeft,
  Hash,
  Sparkles,
  Highlighter,
  ArrowUpAZ,
  Quote,
} from "lucide-react";

export default function InsightEditorForm({
  resourceType,
  setResourceType,
  title,
  setTitle,
  summary,
  setSummary,
  readTime,
  setReadTime,
  autoReadTime,
  mainContent,
  setMainContent,
  steps,
  handleAddStep,
  handleUpdateStep,
  handleRemoveStep,
  tags,
  tagInput,
  setTagInput,
  handleAddTag,
  removeTag,
}) {
  const titleRef = useRef(null);
  const isDeepDive = resourceType === "Deep Dive";

  useEffect(() => {
    if (!titleRef.current) return;

    titleRef.current.style.height = "auto";
    titleRef.current.style.height = `${titleRef.current.scrollHeight}px`;
  }, [title]);

  const labelClass =
    "mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400 dark:text-zinc-500";

  const fieldClass =
    "w-full rounded-xl border border-zinc-200/80 text-zinc-900 placeholder:text-zinc-400 outline-none transition-all duration-200 focus:border-zinc-400 focus:bg-white focus:ring-2 focus:ring-zinc-900/[0.035] dark:border-zinc-800/80 dark:bg-zinc-950/35 dark:text-zinc-100 dark:placeholder:text-zinc-600 dark:focus:border-zinc-600 dark:focus:bg-zinc-950";

  return (
    <div className="w-full space-y-6">

      {/* FORMAT SELECTOR */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200/80 bg-white/70 text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            <Sparkles size={13} />
          </div>
          <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
            Compose
          </span>
        </div>

        <div className="relative inline-flex rounded-xl border border-zinc-200/80 bg-zinc-100/70 p-1 dark:border-zinc-800 dark:bg-zinc-900/80">
          {[
            { key: "Deep Dive", Icon: Microscope },
            { key: "Playbook", Icon: Layers },
          ].map(({ key, Icon }) => {
            const active = resourceType === key;

            return (
              <button
                key={key}
                type="button"
                onClick={() => setResourceType(key)}
                className={`relative z-10 flex items-center gap-2 rounded-lg px-3.5 py-2 text-[11px] font-semibold transition-colors ${
                  active
                    ? "text-zinc-950 dark:text-white"
                    : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="insight-format"
                    className="absolute inset-0 -z-10 rounded-lg border border-zinc-200/80 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-800"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                    }}
                  />
                )}
                <Icon size={13} />
                {key}
              </button>
            );
          })}
        </div>
      </div>

      {/* TITLE AREA — CLEAN, BORDERLESS */}
      <section className="relative py-1">
        <div className="mb-3 flex items-center justify-between">
          <div className={labelClass + " mb-0"}>
            <Highlighter size={18} />
            Resource title
          </div>

          <span className="text-[9px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-600">
            01 / Identity
          </span>
        </div>

        <textarea
          ref={titleRef}
          value={title || ""}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={
            isDeepDive
              ? "An idea worth exploring..."
              : "A guide worth following..."
          }
          rows={1}
          className="w-full resize-none overflow-hidden bg-transparent text-2xl font-bold leading-[1.25] tracking-tight text-zinc-900 outline-none placeholder:text-zinc-300 dark:text-zinc-100 dark:placeholder:text-zinc-700 sm:text-3xl"
        />

        <div className="mt-3 flex items-center justify-between border-t border-zinc-200/60 pt-3 dark:border-zinc-800/70">
          <span className="text-[10px] text-zinc-400 dark:text-zinc-500">
            Make it clear. Make it memorable.
          </span>
          <span className="text-[10px] tabular-nums text-zinc-400 dark:text-zinc-600">
            {title?.length || 0} characters
          </span>
        </div>
      </section>

      {/* CONTENT EDITOR */}
      <AnimatePresence mode="wait">
        {isDeepDive ? (
          <motion.section
            key="deep-dive"
            initial={{ opacity: 0, y: 7 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.18 }}
            className="space-y-4"
          >
            {/* SUMMARY */}
            <div className="rounded-2xl border border-zinc-200/80 bg-white/55 p-4 backdrop-blur-xl dark:border-zinc-800/80 dark:bg-zinc-950/30">
              <div className="mb-2.5 flex items-center justify-between">
                <label className={labelClass + " mb-0"}>
                  <AlignLeft size={12} />
                  The introduction
                </label>
                <span className="text-[10px] tabular-nums text-zinc-400">
                  {summary?.length || 0}/250
                </span>
              </div>

              <textarea
                value={summary || ""}
                onChange={(e) => setSummary(e.target.value)}
                maxLength={250}
                rows={2}
                placeholder="A short introduction that gives readers a reason to explore..."
                className="w-full resize-none bg-transparent text-sm leading-[1.75] text-zinc-800 outline-none placeholder:text-zinc-400 dark:text-zinc-200 dark:placeholder:text-zinc-600"
              />
            </div>

            {/* MAIN WRITING CANVAS — SIMPLE, BORDERLESS */}
            <div className="overflow-hidden transition-colors">
              <div className="flex items-center justify-between border-b border-zinc-200/70 px-1 py-3 dark:border-zinc-800/70">
                <div className="flex items-center gap-2">
                  <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                    <ArrowUpAZ size={16} />
                  </div>
                  <span className="text-[11px] font-semibold text-zinc-600 dark:text-zinc-300">
                    Your writing space
                  </span>
                </div>

                <span className="text-[9px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-600">
                  Markdown supported
                </span>
              </div>

              <div className="relative">
                <textarea
                  value={mainContent || ""}
                  onChange={(e) => setMainContent(e.target.value)}
                  placeholder={`# Introduction

Start writing your deep dive...

# Key Findings

Share your research, observations, and insights...

# Conclusion

Bring your ideas together.`}
                  className="min-h-[360px] w-full resize-y bg-transparent px-1 py-5 text-sm leading-[1.9] text-zinc-800 outline-none placeholder:text-zinc-400 dark:text-zinc-200 dark:placeholder:text-zinc-700 sm:min-h-[400px]"
                />
              </div>

              <div className="flex items-center justify-between border-t border-zinc-200/70 px-1 py-2.5 dark:border-zinc-800/70">
                <span className="text-[10px] text-zinc-400 dark:text-zinc-500">
                  {mainContent?.trim()
                    ? mainContent.trim().split(/\s+/).length
                    : 0}{" "}
                  words
                </span>
                <span className="text-[10px] text-zinc-400 dark:text-zinc-500">
                  {mainContent?.length || 0} characters
                </span>
              </div>
            </div>
          </motion.section>
        ) : (
          <motion.section
            key="playbook"
            initial={{ opacity: 0, y: 7 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.18 }}
            className="space-y-3"
          >
            <div className="flex items-end justify-between px-1">
              <div>
                <label className={labelClass + " mb-1"}>
                  <Layers size={12} />
                  The process
                </label>
                <p className="text-xs text-zinc-400 dark:text-zinc-500">
                  Break your knowledge into clear, useful steps.
                </p>
              </div>

              <span className="text-[10px] tabular-nums text-zinc-400">
                {(steps || []).length} steps
              </span>
            </div>

            <div className="space-y-3">
              {(steps || []).map((step, index) => (
                <motion.div
                  layout
                  key={step.id}
                  className="group relative rounded-2xl border border-zinc-200/80 bg-white/55 p-3.5 backdrop-blur-xl transition-colors focus-within:border-zinc-400 dark:border-zinc-800/80 dark:bg-zinc-950/30 dark:focus-within:border-zinc-600 sm:p-4"
                >
                  <div className="flex gap-3">
                    <div className="flex shrink-0 flex-col items-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-[11px] font-semibold tabular-nums text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                        {String(index + 1).padStart(2, "0")}
                      </div>
                      {index !== steps.length - 1 && (
                        <div className="mt-2 h-full min-h-4 w-px bg-zinc-200 dark:bg-zinc-800" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex items-center gap-2">
                        <input
                          type="text"
                          value={step.title || ""}
                          onChange={(e) =>
                            handleUpdateStep(step.id, "title", e.target.value)
                          }
                          placeholder="Name this step..."
                          className="min-w-0 flex-1 bg-transparent py-1 text-sm font-semibold text-zinc-900 outline-none placeholder:text-zinc-400 dark:text-zinc-100 dark:placeholder:text-zinc-600"
                        />

                        <button
                          type="button"
                          onClick={() => handleRemoveStep(step.id)}
                          disabled={steps.length <= 1}
                          aria-label={`Remove step ${index + 1}`}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-zinc-400 opacity-0 transition hover:bg-red-50 hover:text-red-500 group-hover:opacity-100 disabled:pointer-events-none disabled:opacity-0 dark:hover:bg-red-950/30"
                        >
                          <X size={13} />
                        </button>
                      </div>

                      <textarea
                        value={step.content || ""}
                        onChange={(e) =>
                          handleUpdateStep(step.id, "content", e.target.value)
                        }
                        placeholder="Describe what happens in this step..."
                        rows={2}
                        className="w-full resize-y bg-transparent text-xs leading-[1.8] text-zinc-600 outline-none placeholder:text-zinc-400 dark:text-zinc-400 dark:placeholder:text-zinc-600"
                      />

                      <div className="mt-2 flex items-center justify-between border-t border-zinc-100 pt-2 dark:border-zinc-800/70">
                        <span className="text-[9px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-600">
                          Step {index + 1}
                        </span>
                        <span className="text-[9px] text-zinc-400 dark:text-zinc-600">
                          {(step.content || "").trim()
                            ? step.content.trim().split(/\s+/).length
                            : 0}{" "}
                          words
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleAddStep}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-300 bg-white/30 py-3 text-xs font-semibold text-zinc-500 transition-all hover:border-zinc-400 hover:bg-white/70 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950/20 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:bg-zinc-900/60 dark:hover:text-white"
            >
              <Plus size={14} />
              Add another step
            </button>
          </motion.section>
        )}
      </AnimatePresence>

      {/* FINISHING TOUCHES — NO OUTER BORDER OR TINTED BACKGROUND */}
      <section className="py-1">
        <div className="mb-4 flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
            <Quote size={16} />
          </div>
          <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
            Finishing touches
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[0.75fr_1.25fr]">
          {/* Reading time */}
          <div>
            <label className={labelClass}>
              <Clock3 size={12} />
              {isDeepDive ? "Read time" : "Est. duration"}
            </label>

            <input
              type="text"
              value={readTime || ""}
              onChange={(e) => setReadTime(e.target.value)}
              placeholder={`Auto (${autoReadTime})`}
              className={`${fieldClass} px-3.5 py-2.5 text-xs`}
            />
            <p className="mt-1.5 text-[9px] text-zinc-400 dark:text-zinc-600">
              Leave empty to use the estimate.
            </p>
          </div>

          {/* Tags */}
          <div>
            <label className={labelClass}>
              <Hash size={12} />
              Topics
              <span className="ml-auto normal-case tracking-normal">
                {tags?.length || 0}/5
              </span>
            </label>

            <input
              type="text"
              value={tagInput || ""}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleAddTag}
              disabled={(tags?.length || 0) >= 5}
              placeholder={
                (tags?.length || 0) >= 5
                  ? "Maximum reached"
                  : "Type a topic and press Enter..."
              }
              className={`${fieldClass} px-3.5 py-2.5 text-xs disabled:opacity-40`}
            />

            {tags?.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <motion.span
                    layout
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/80 bg-white/70 px-2.5 py-1 text-[10px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300"
                  >
                    #{tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      aria-label={`Remove ${tag}`}
                      className="text-zinc-400 transition hover:text-red-500"
                    >
                      <X size={11} />
                    </button>
                  </motion.span>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
