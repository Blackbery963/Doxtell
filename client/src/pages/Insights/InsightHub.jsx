import React, { useEffect, useState } from 'react';
import { 
  Search, Plus, LayoutGrid, Menu, X, Bookmark, 
  ChevronDown, ChevronRight, Microscope, Layers, Compass, Sparkles, TextAlignStart, User,
  AwardIcon, Loader2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast, Toaster } from 'sonner';

// IMPORT YOUR NEW CARDS HERE
import DeepDiveCard from '../../components/insights/DeepDiveCard.jsx';
import PlaybookCard from '../../components/insights/PlaybookCard.jsx';


import { getDeepdives } from '../../service/insight.service.js';
import { getPlaybooks } from '../../service/insight.service.js';


export default function InsightHub() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMyPubsOpen, setIsMyPubsOpen] = useState(true);
  const [activeView, setActiveView] = useState('Explore');
  const [activeCategory, setActiveCategory] = useState('All');
  const [playbook, setPlaybook] = useState([])
  const [deepdive, setDeepdive] = useState([])
  const [isLoading, setIsloading] = useState(false)



  useEffect (() => {
    const fetchDeepdive = async () => {
      try {
        setIsloading(true)
      const res = await getDeepdives();
      const deepdiveData = res.deepdive || res || [];
      setDeepdive(deepdiveData)
      } catch (error) {
        console.log("Failed to fetch deepdives", error);
        toast.error("Failed to load deepdives. Please try again later")
      } finally{
        setIsloading(false)
      }
    }
    fetchDeepdive()
  }, [])


  useEffect (() => {
    const fetchPlaybook = async () => {
      try {
        setIsloading(true)
        const res = await getPlaybooks()
        const playbookData = res.playbook || res || [];
        setPlaybook(playbookData)
      } catch (error) {
        console.log("Failed to fetch playbooks", error)
        toast.error("Failed to load playbooks. Please try again later")
      }
    }
    fetchPlaybook()
  }, [])


// Combine both arrays, injecting the 'type' so your UI knows which card to render
  const allResources = [
    ...deepdive.map(item => ({ ...item, type: 'Deep Dive', id: item._id || item.id })),
    ...playbook.map(item => ({ ...item, type: 'Playbook', id: item._id || item.id }))
  ];

  // Filter based on the selected category pill
  const filteredResources = activeCategory === 'All'
    ? allResources
    : allResources.filter(res => res.type === activeCategory);





  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 selection:bg-zinc-200 dark:selection:bg-zinc-800 font-sans transition-colors duration-300">
      
      <Toaster position='top-center' richColors theme='system'/>

      {/* ... KEEP YOUR EXISTING NAVBAR AND SIDEBAR CODE EXACTLY THE SAME ... */}
      <nav className="sticky w-full top-0 z-50 flex items-center justify-between px-4 md:px-6 py-3
        bg-white/70 dark:bg-zinc-950/70
        backdrop-blur-md
        border-b border-zinc-200 dark:border-zinc-900
        transition-colors duration-300">

        {/* Left: Menu toggle + Logo */}
        <div className="flex items-center gap-3 md:gap-4">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 text-zinc-500 dark:text-zinc-400
              hover:text-zinc-900 dark:hover:text-zinc-100
              hover:bg-zinc-100 dark:hover:bg-zinc-800
              rounded-lg transition-colors md:hidden"
          >
            {isSidebarOpen
              ? <X className="w-5 h-5" />
              : <TextAlignStart className="w-5 h-5" />
            }
          </button>

          <div className="flex items-center gap-2">
            <Link to="/">
              <h1 className="text-xl font-Lugrasimo font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                Hearthen
              </h1>
            </Link>
          </div>
        </div>

        {/* Center: Search (desktop) */}
        <div className="flex-1 max-w-xl mx-4 lg:mx-8 hidden md:block">
          <div className="relative flex items-center w-full">
            <Search className="absolute left-3 w-4 h-4 text-zinc-400 dark:text-zinc-500" />
            <input
              type="text"
              placeholder="Search playbooks and deep dives..."
              className="w-full py-2 pl-10 pr-4 text-sm
                bg-zinc-100/80 dark:bg-zinc-900/80
                border border-zinc-200 dark:border-zinc-800
                rounded-full
                text-zinc-900 dark:text-zinc-100
                placeholder:text-zinc-400 dark:placeholder:text-zinc-500
                focus:bg-white dark:focus:bg-zinc-900
                focus:border-zinc-300 dark:focus:border-zinc-700
                focus:ring-1 focus:ring-zinc-300 dark:focus:ring-zinc-700
                outline-none transition-all"
            />
          </div>
        </div>

        {/* Right: Icons */}
        <div className="flex items-center gap-4">
          <button className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors md:hidden">
            <Search size={20} />
          </button>
          <Link to="/profile">
            <User className="w-5 h-5 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer" />
          </Link>
        </div>
      </nav>

      {/* ── MAIN LAYOUT ── */}
      <div className="flex max-w-[1600px] mx-auto overflow-hidden relative h-[calc(100vh-65px)]">

        {/* Mobile Overlay */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/40 dark:bg-black/70 backdrop-blur-sm z-30 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* ── LEFT SIDEBAR — glass panel ── */}
        <aside
          className={`absolute md:relative z-40 h-full flex-shrink-0 w-64
            bg-white/80 dark:bg-zinc-950/80
            backdrop-blur-md
            border-r border-zinc-200 dark:border-zinc-900
            transition-all duration-300 ease-in-out
            ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
        >
          <div className="p-4 flex flex-col h-full overflow-y-auto">

            {/* 1. Explore All */}
            <div className="mb-6">
              <button
                onClick={() => { setActiveView('Explore'); setActiveCategory('All'); setIsSidebarOpen(false); }}
                className={`flex items-center w-full gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors
                  ${activeView === 'Explore'
                    ? 'bg-zinc-900 dark:bg-zinc-800 text-white dark:text-zinc-100'
                    : 'text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
              >
                <Compass className="w-4 h-4" />
                Explore All
              </button>
            </div>

            {/* 2. My Publications */}
            <div className="mb-6">
              <button
                onClick={() => setIsMyPubsOpen(!isMyPubsOpen)}
                className="w-full flex items-center justify-between px-3 py-1.5
                  text-xs font-semibold tracking-wider uppercase
                  text-zinc-400 dark:text-zinc-500
                  hover:text-zinc-700 dark:hover:text-zinc-300
                  transition-colors mb-2"
              >
                <span>My Publications</span>
                {isMyPubsOpen
                  ? <ChevronDown className="w-4 h-4" />
                  : <ChevronRight className="w-4 h-4" />
                }
              </button>

              <div className={`space-y-1 overflow-hidden transition-all duration-300 ${isMyPubsOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                {[
                  { label: 'All', icon: <LayoutGrid className="w-4 h-4" />, cat: 'All' },
                  { label: 'Playbooks', icon: <Layers className="w-4 h-4" />, cat: 'Playbook' },
                  { label: 'Deep Dives', icon: <Microscope className="w-4 h-4" />, cat: 'Deep Dive' },
                ].map(({ label, icon, cat }) => (
                  <button
                    key={cat}
                    onClick={() => { setActiveView('MyPubs'); setActiveCategory(cat); setIsSidebarOpen(false); }}
                    className={`flex items-center w-full gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors
                      ${activeView === 'MyPubs' && activeCategory === cat
                        ? 'bg-zinc-900 dark:bg-zinc-800 text-white dark:text-zinc-100'
                        : 'text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100'
                      }`}
                  >
                    {icon} {label}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Saved */}
            <div className="mb-8">
              <button
                onClick={() => { setActiveView('Saved'); setIsSidebarOpen(false); }}
                className={`flex items-center w-full gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors
                  ${activeView === 'Saved'
                    ? 'bg-zinc-900 dark:bg-zinc-800 text-white dark:text-zinc-100'
                    : 'text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
              >
                <Bookmark className="w-4 h-4" />
                Saved Items
              </button>
            </div>

            {/* 4. Create button */}
            <div className=" pt-4 border-t border-zinc-200 dark:border-zinc-900">
              <Link
                to="/insights/create"
                className="flex items-center justify-center w-full gap-2 px-4 py-2.5 text-sm font-medium
                  text-white dark:text-zinc-950
                  bg-zinc-900 dark:bg-zinc-100
                  rounded-xl
                  hover:bg-zinc-700 dark:hover:bg-white
                  active:scale-95 transition-all shadow-sm"
              >
                <Plus className="w-4 h-4" />
                Create Insight
              </Link>
            </div>

          </div>
        </aside>

      {/* ── CENTER CONTENT ── */}
        <main className="flex-1 px-4 md:p-8 overflow-y-auto hide-scrollbar w-full">
          <div className="max-w-7xl mx-auto">

            {/* Header */}
            <div className="mb-8 pt-4">
              <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mb-2">
                {activeView === 'Explore' ? 'Knowledge Base' : activeView === 'MyPubs' ? 'My Publications' : 'Saved Resources'}
              </h1>
              <p className="text-zinc-500 dark:text-zinc-400 mb-8">
                {activeView === 'Explore'
                  ? 'Curated deep dives and actionable playbooks.'
                  : 'Manage your authored content and saved materials.'}
              </p>

              {/* Filter Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { key: 'All', label: 'All', icon: <LayoutGrid className="w-3.5 h-3.5" /> },
                  { key: 'Deep Dive', label: 'Deep Dives', icon: <Microscope className="w-3.5 h-3.5" /> },
                  { key: 'Playbook', label: 'Playbooks', icon: <Layers className="w-3.5 h-3.5" /> },
                ].map(({ key, label, icon }) => (
                  <button
                    key={key}
                    onClick={() => setActiveCategory(key)}
                    className={`flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-full transition-all border
                      ${activeCategory === key
                        ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 border-zinc-900 dark:border-zinc-100 shadow-sm'
                        : 'bg-white/60 dark:bg-zinc-900/50 text-zinc-500 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100'
                      }`}
                  >
                    {icon}
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* ── RESOURCES GRID ── */}
            {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
              {filteredResources.length > 0 ? (
                filteredResources.map((resource) => (
                  // MAGIC HAPPENS HERE: Render the correct card based on the type
                  resource.type === 'Playbook' 
                    ? <PlaybookCard key={resource.id} resource={resource} /> 
                    : <DeepDiveCard key={resource.id} resource={resource} />
                ))
              ) : (
                <div className="col-span-full py-16 flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-500">
                  <Sparkles className="w-10 h-10 mb-4 opacity-50" />
                  <p className="text-lg font-medium text-zinc-500 dark:text-zinc-400">No resources found</p>
                  <p className="text-sm">Try selecting a different category.</p>
                </div>
              )}
            </div> */}
            {/* ── RESOURCES GRID ── */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
  {isLoading ? (
    // Show a loading spinner while fetching
    <div className="col-span-full py-16 flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-500">
      <Loader2 className="w-8 h-8 mb-4 animate-spin text-zinc-400" />
      <p className="text-sm font-medium">Loading resources...</p>
    </div>
  ) : filteredResources.length > 0 ? (
    // Render the cards once data is loaded
    filteredResources.map((resource) => (
      resource.type === 'Playbook' 
        ? <PlaybookCard key={resource.id} resource={resource} /> 
        : <DeepDiveCard key={resource.id} resource={resource} />
    ))
  ) : (
    // Show empty state if nothing matches
    <div className="col-span-full py-16 flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-500">
      <Sparkles className="w-10 h-10 mb-4 opacity-50" />
      <p className="text-lg font-medium text-zinc-500 dark:text-zinc-400">No resources found</p>
      <p className="text-sm">Try selecting a different category.</p>
    </div>
  )}
</div>

          </div>
        </main>
      </div>
    </div>
  );
}