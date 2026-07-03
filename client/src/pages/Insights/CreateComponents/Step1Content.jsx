/**
 * Step1Content.jsx
 * ----------------------------------------------------------------
 * PURPOSE:
 * First step of the Create Resource wizard — handles all core
 * content input for the resource being created.
 *
 * RESPONSIBLE FOR:
 * - Resource type selection (Deep Dive vs Playbook)
 * - Auto-growing title textarea
 * - Conditional content body:
 * • Deep Dive  -> summary, long-form article content
 * • Playbook   -> dynamic, add/remove-able ordered step list
 * - Metadata inputs: Read Time and Tags
 *
 * PROPS:
 * resourceType, setResourceType   - 'Deep Dive' | 'Playbook'
 * title, setTitle                 - resource title string
 * summary, setSummary             - Deep Dive short summary string
 * readTime, setReadTime           - Estimated reading/completion time
 * mainContent, setMainContent     - Deep Dive body text
 * steps, handleAddStep,
 * handleUpdateStep, handleRemoveStep - Playbook step list + handlers
 * tags, tagInput, setTagInput,
 * handleAddTag, removeTag         - tag chip management
 * ----------------------------------------------------------------
 */

import React from 'react';
import { Plus, X, ListOrdered, Microscope, Layers, Clock } from 'lucide-react';

export default function Step1Content({
  resourceType,
  setResourceType,
  title,
  setTitle,
  summary,
  setSummary,
  // readTime,
  setReadTime,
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
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
      {/* Type Selector — compact inline pills */}
      <div className="flex gap-3">
        <TypeSelector resourceType={resourceType} setResourceType={setResourceType} />
      </div>

      {/* Title */}
      <div>
        <textarea
          value={title || ''}
          onChange={(e) => {
            setTitle(e.target.value);
            e.target.style.height = 'auto';
            e.target.style.height = e.target.scrollHeight + 'px';
          }}
          placeholder={`${resourceType} title...`}
          rows={2}
          className="w-full bg-transparent text-3xl sm:text-4xl font-bold
            text-zinc-900 dark:text-zinc-100
            placeholder:text-zinc-300 dark:placeholder:text-zinc-700
            outline-none resize-none overflow-hidden leading-tight"
        />
      </div>

      <div className="border-t border-zinc-200 dark:border-zinc-800/60" />

      {/* Dynamic Content */}
      {resourceType === 'Deep Dive' ? (
        <div className="space-y-6">
          {/* Summary */}
          <div>
            <label className="block text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-2">
              Summary
            </label>
            <textarea
              value={summary || ''}
              onChange={(e) => setSummary(e.target.value)}
              maxLength={250}
              rows={3}
              placeholder="A short summary shown on cards, search results and previews..."
              className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 transition-colors resize-none"
            />
            <div className="mt-2 text-xs text-zinc-400">
              {summary?.length || 0}/250 characters
            </div>
          </div>

          {/* Main Content */}
          <div>
            <label className="block text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-2">
              Article Content
            </label>
            <textarea
              value={mainContent || ''}
              onChange={(e) => setMainContent(e.target.value)}
              placeholder={`# Introduction\n\nStart writing your deep dive...\n\n# Key Findings\n\nExplain your research, analysis and insights.\n\n# References\n\nAdd your sources here...`}
              className="w-full h-[500px] bg-zinc-50 dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800/60 rounded-2xl px-5 py-4 text-sm text-zinc-800 dark:text-zinc-300 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 transition-colors resize-y"
            />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <label className="flex items-center gap-2 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
            <ListOrdered className="w-3.5 h-3.5" /> Playbook Steps
          </label>

          <div className="space-y-4">
            {(steps || []).map((step, index) => (
              <div key={step.id} className="relative flex gap-3">
                {/* Step number */}
                <div className="flex-shrink-0 w-7 h-7 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-xs font-bold text-zinc-600 dark:text-zinc-300 mt-3">
                  {index + 1}
                </div>

                <div className="flex-1 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800/60 bg-zinc-50 dark:bg-zinc-900/30 group">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <input
                      type="text"
                      value={step.title || ''}
                      onChange={(e) => handleUpdateStep(step.id, 'title', e.target.value)}
                      placeholder="Step title..."
                      className="flex-1 bg-transparent text-sm font-semibold text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 border-b border-zinc-200 dark:border-zinc-800 pb-2 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-500 transition-colors"
                    />
                    {(steps?.length > 1) && (
                      <button
                        onClick={() => handleRemoveStep(step.id)}
                        className="p-1 text-zinc-400 dark:text-zinc-600 hover:text-red-500 dark:hover:text-red-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <textarea
                    value={step.content || ''}
                    onChange={(e) => handleUpdateStep(step.id, 'content', e.target.value)}
                    placeholder="Describe what needs to be done..."
                    className="w-full h-20 bg-transparent text-sm text-zinc-700 dark:text-zinc-400 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 outline-none resize-none"
                  />
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handleAddStep}
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium w-full justify-center text-zinc-400 dark:text-zinc-500 border border-dashed border-zinc-300 dark:border-zinc-700 rounded-lg hover:text-zinc-700 dark:hover:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-all"
          >
            <Plus className="w-4 h-4" /> Add Next Step
          </button>
        </div>
      )}

      {/* Grid container for Read Time & Tags to keep it compact */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-zinc-200 dark:border-zinc-800/60">
        
        {/* Read Time */}
        <div>
          <label className="flex items-center gap-1.5 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-2">
            <Clock className="w-3 h-3" /> Time to {resourceType === 'Deep Dive' ? 'Read' : 'Complete'}
          </label>
          <input
            type="text"
            // value={readTime || ''}
            onChange={(e) => setReadTime(e.target.value)}
            placeholder={resourceType === 'Deep Dive' ? "e.g., 15 min read" : "e.g., 2 hours"}
            className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 transition-colors"
          />
        </div>

        {/* Tags */}
        <div>
          <label className="block text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-2">
            Tags <span className="font-normal normal-case tracking-normal">(Press Enter, max 5)</span>
          </label>
          
          <input
            type="text"
            value={tagInput || ''}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleAddTag}
            disabled={(tags?.length || 0) >= 5}
            placeholder={(tags?.length || 0) >= 5 ? "Maximum 5 tags" : "Add a tag..."}
            className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 disabled:opacity-40 transition-colors"
          />
          <div className="flex flex-wrap gap-1.5 mb-2">
            {(tags || []).map(tag => (
              <div>
              <span key={tag} className="flex items-center gap-1 px-2 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 text-xs font-medium rounded-md">
                {tag}
              </span>
                 <button onClick={() => removeTag(tag)} className="hover:text-red-500 dark:hover:text-red-400 transition-colors">
                  <X className="w-2 h-2"/>
                </button>
                </div>
            ))}
          </div>
        </div>
        
      </div>
    </div>
  );
}

/**
 * TypeSelector
 * Small internal sub-component for picking the resource type.
 */
function TypeSelector({ resourceType, setResourceType }) {
  const options = [
    { key: 'Deep Dive', Icon: Microscope, sub: 'Research & Analysis' },
    { key: 'Playbook', Icon: Layers, sub: 'Step-by-Step Guide' },
  ];

  return (
    <>
      {options.map(({ key, Icon, sub }) => (
        <button
          key={key}
          onClick={() => setResourceType(key)}
          className={`flex items-center gap-3 px-5 py-3 rounded-xl border text-sm font-semibold transition-all flex-1
            ${resourceType === key
              ? 'bg-zinc-900 dark:bg-zinc-800 border-zinc-500 dark:border-zinc-500 text-zinc-100 dark:text-zinc-100 shadow-sm'
              : 'bg-white/60 dark:bg-zinc-900/30 border-zinc-200 dark:border-zinc-800 text-zinc-400 dark:text-zinc-500 hover:border-zinc-300 dark:hover:border-zinc-700 hover:text-zinc-700 dark:hover:text-zinc-300'
            }`}
        >
          <Icon className="w-4 h-4 flex-shrink-0" />
          <div className="text-left">
            <div>{key}</div>
            <div className={`text-[10px] font-normal mt-0.5 ${resourceType === key ? 'text-zinc-400' : 'text-zinc-400 dark:text-zinc-600'}`}>{sub}</div>
          </div>
        </button>
      ))}
    </>
  );
}

