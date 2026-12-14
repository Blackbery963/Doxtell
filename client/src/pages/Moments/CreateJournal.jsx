import React, { useState, useRef, useEffect } from 'react';
import { toast, Toaster } from 'sonner';
import { Link } from 'react-router-dom';
import {
  Lightbulb, Smile, CloudDrizzle, Flame, Leaf,
  Sun, Cloud, CloudRain, Snowflake, Wind, CloudLightning,
  Eye, PenLine, Send, Loader2, Check, PlayingCardsFan,
  MapPinned, 
  Sparkles,
  History,
  Telescope,
  Heart,
  Sunrise,
  Moon,
  Activity,
  Compass,
  Brain,
  CloudMoon,
  Crown,
  HeartHandshake,
  BatteryLow,
  Zap,
  CloudSun,
  CloudFog,
  CloudHail,
  Waves,
  Sunset,
  MoonStar,
  ThermometerSnowflake,
  ThermometerSun,
} from 'lucide-react';
import { createDiary } from '../../service/diary.service';
import BrandLogo from '../../components/common/BrandLogo';

import EditorCreateJnl from './CreateMomentsComponents/EditorCreateJnl';
import PreviewCreateJnl from './CreateMomentsComponents/PreviewCreateJnl';

// --- Options & Constants ---
const entryTypes = [
  { id: 'travelDiaries', title: 'Travel log', icon: MapPinned },
  { id: 'idea', title: 'Creative blog', icon: Lightbulb },
];


const emotions = [
  { id: 'joyful', label: 'Joyful', icon: Smile },
  { id: 'melancholic', label: 'Melancholic', icon: CloudDrizzle },
  { id: 'inspired', label: 'Inspired', icon: Flame },
  { id: 'peaceful', label: 'Peaceful', icon: Leaf },
  { id: 'excited', label: 'Excited', icon: Sparkles },
  { id: 'nostalgic', label: 'Nostalgic', icon: History },
  { id: 'curious', label: 'Curious', icon: Telescope },
  { id: 'grateful', label: 'Grateful', icon: Heart },
  { id: 'hopeful', label: 'Hopeful', icon: Sunrise },
  { id: 'lonely', label: 'Lonely', icon: Moon },
  { id: 'anxious', label: 'Anxious', icon: Activity },
  { id: 'adventurous', label: 'Adventurous', icon: Compass },
  { id: 'reflective', label: 'Reflective', icon: Brain },
  { id: 'dreamy', label: 'Dreamy', icon: CloudMoon },
  { id: 'confident', label: 'Confident', icon: Crown },
  { id: 'love', label: 'Loved', icon: HeartHandshake },
  { id: 'tired', label: 'Exhausted', icon: BatteryLow },
  { id: 'motivated', label: 'Motivated', icon: Zap },
];


const weatherOptions = [
  { id: 'Sunny', icon: Sun },
  { id: 'Cloudy', icon: Cloud },
  { id: 'Raining', icon: CloudRain },
  { id: 'Snowing', icon: Snowflake },
  { id: 'Windy', icon: Wind },
  { id: 'Stormy', icon: CloudLightning },
  { id: 'Partly Cloudy', icon: CloudSun },
  { id: 'Foggy', icon: CloudFog },
  { id: 'Drizzling', icon: CloudDrizzle },
  { id: 'Thunderstorm', icon: CloudLightning },
  { id: 'Hail', icon: CloudHail },
  { id: 'Mist', icon: Waves },
  { id: 'Sunset', icon: Sunset },
  { id: 'Sunrise', icon: Sunrise },
  { id: 'Night Sky', icon: MoonStar },
  { id: 'Freezing', icon: ThermometerSnowflake },
  { id: 'Hot', icon: ThermometerSun },
];


const getCurrentSeason = () => {
  const m = new Date().getMonth();
  if (m === 11 || m <= 1) return 'Winter';
  if (m <= 4) return 'Spring';
  if (m <= 7) return 'Summer';
  return 'Autumn';
};

const CreateDiary = () => {
  const fileInputRef = useRef(null);

  // App State
  const [activeMode, setActiveMode] = useState('travelDiaries');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState('');
  const [images, setImages] = useState([]);
  const [emotion, setEmotion] = useState('');
  const [location, setLocation] = useState('');
  const [weather, setWeather] = useState('');
  
  // UI Flags
  const [showPreview, setShowPreview] = useState(false);
  const [publishStatus, setPublishStatus] = useState('idle');

  const isTravel = activeMode === 'travelDiaries';
  const today = new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;

  useEffect(() => () => images.forEach((i) => URL.revokeObjectURL(i.url)), []); // eslint-disable-line

  const startNewCreation = () => {
    images.forEach((i) => URL.revokeObjectURL(i.url));
    setTitle(''); setContent(''); setTags([]); setTagInput('');
    setImages([]); setLocation(''); setWeather(''); setEmotion('');
    setShowPreview(false);
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setImages((prev) => [
      ...prev,
      ...files.map((file) => ({
        id: Math.random().toString(36).slice(2, 11),
        url: URL.createObjectURL(file),
        file,
      })),
    ]);
    e.target.value = '';
  };

  const removeImage = (id) => setImages((prev) => prev.filter((i) => i.id !== id));
  
  const makeCover = (id) =>
    setImages((prev) => {
      const pick = prev.find((i) => i.id === id);
      return pick ? [pick, ...prev.filter((i) => i.id !== id)] : prev;
    });

  const addTag = () => {
    const t = tagInput.trim().replace(/^#/, '');
    if (t && !tags.includes(t)) setTags([...tags, t]);
    setTagInput('');
  };

  const handleTagKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag();
    } else if (e.key === 'Backspace' && !tagInput && tags.length) {
      setTags(tags.slice(0, -1));
    }
  };

  const handlePublish = async () => {
    if (!title.trim()) return toast.error('Every masterpiece should have a title.');
    if (!content.trim()) return toast.error('Content should not be empty.');
    if (images.length === 0) return toast.error('At least one image is required.');
    if (tags.length === 0) return toast.error('Please add at least one tag.');
    if (isTravel && !location.trim()) return toast.error('Please add a location.');

    setPublishStatus('loading');
    try {
      let vibe = emotion ? emotion.charAt(0).toUpperCase() + emotion.slice(1) : undefined;
      if (vibe === 'Peaceful') vibe = 'Calm';

      await createDiary({
        diaryType: isTravel ? 'Travel_Log' : 'Creative_Blog',
        title,
        description: content,
        vibe,
        location,
        weather,
        travelDate: new Date().toISOString(),
        season: getCurrentSeason(),
        tags,
        sketches: images.map((i) => i.file),
      });

      setPublishStatus('success');
      toast.success('Published successfully!');
      setTimeout(() => {
        startNewCreation();
        setPublishStatus('idle');
      }, 2000);
    } catch (error) {
      console.error('Publish error:', error);
      toast.error(error.message || 'Failed to publish entry.');
      setPublishStatus('idle');
    }
  };

  // const publishBtn = () => {
  //   const base = 'flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-zinc-100';
  //   if (publishStatus === 'loading')
  //     return (
  //       <button disabled className={`${base} cursor-wait bg-zinc-200 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400`}>
  //         <Loader2 size={16} className="animate-spin" /> Publishing
  //       </button>
  //     );
  //   if (publishStatus === 'success')
  //     return (
  //       <button disabled className={`${base} bg-zinc-950 text-zinc-100 dark:bg-zinc-100 dark:text-zinc-950`}>
  //         <Check size={16} /> Published
  //       </button>
  //     );
  //   return (
  //     <button
  //       onClick={handlePublish}
  //       disabled={!content.trim()}
  //       className={`${base} bg-zinc-950 text-zinc-100 hover:bg-zinc-800 hover:shadow-lg disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-400 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-300 dark:disabled:bg-zinc-800 dark:disabled:text-zinc-600 active:scale-95`}
  //     >
  //       <Send size={16} /> Publish
  //     </button>
  //   );
  // };

  const publishBtn = () => {
    const base =
      'flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1A24] dark:focus-visible:outline-[#a63b4d]';

    const burgundy =
      'bg-[#5C1A24] text-white shadow-sm shadow-[#5C1A24]/20 dark:bg-[#822637]';

    if (publishStatus === 'loading')
      return (
        <button disabled className={`${base} ${burgundy} cursor-wait opacity-70`}>
          <Loader2 size={16} className="animate-spin" /> Publishing
        </button>
      );

    if (publishStatus === 'success')
      return (
        <button disabled className={`${base} ${burgundy}`}>
          <Check size={16} /> Published
        </button>
      );

    return (
      <button
        onClick={handlePublish}
        disabled={!content.trim()}
        className={`${base} ${burgundy} hover:bg-[#4a1520] hover:shadow-md dark:hover:bg-[#962d40] enabled:active:scale-95 disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-400 disabled:shadow-none dark:disabled:bg-zinc-800 dark:disabled:text-zinc-500`}
      >
        <Send size={16} /> Publish
      </button>
    );
  };

  const cover = images[0];

  return (
    <div className="flex h-[100dvh] flex-col w-full bg-zinc-50 font-Quicksand text-zinc-950 dark:bg-zinc-950 dark:text-zinc-100 selection:bg-zinc-200 dark:selection:bg-zinc-800">
      <Toaster position="top-center" richColors theme="system" />

      {/* Header */}
      <header className="shrink-0 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-900 dark:bg-zinc-950/80 z-20">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <BrandLogo/>
          <Link
            to="/moments"
            aria-label="Open my journal"
            className="rounded-full p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            <PlayingCardsFan size={20} />
          </Link>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main className="flex-1 w-full overflow-y-auto">
        <div className="mx-auto w-full max-w-6xl px-2 py-6 sm:p-6 lg:p-8">
          
          {/* Mode Toggle */}
          <div className="mb-6 sm:mb-8 flex justify-center lg:justify-start">
            <div role="tablist" aria-label="Entry type" className="inline-flex rounded-full bg-zinc-200/60 p-1 dark:bg-zinc-900">
              {entryTypes.map(({ id, title: t, icon: Icon }) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={activeMode === id}
                  onClick={() => setActiveMode(id)}
                  className={`flex items-center gap-1.5 rounded-full px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all ${
                    activeMode === id
                      ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-950 dark:text-zinc-100 dark:border dark:border-zinc-700'
                      : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200'
                  }`}
                >
                  <Icon size={16} /> {t}
                </button>
              ))}
            </div>
          </div>

          {showPreview ? (
            <PreviewCreateJnl 
              cover={cover}
              title={title}
              today={today}
              isTravel={isTravel}
              location={location}
              weather={weather}
              emotion={emotion}
              images={images}
              content={content}
              tags={tags}
            />
          ) : (
            <EditorCreateJnl 
              fileInputRef={fileInputRef}
              handleImageUpload={handleImageUpload}
              cover={cover}
              images={images}
              makeCover={makeCover}
              removeImage={removeImage}
              isTravel={isTravel}
              title={title}
              setTitle={setTitle}
              location={location}
              setLocation={setLocation}
              today={today}
              emotions={emotions}
              emotion={emotion}
              setEmotion={setEmotion}
              weatherOptions={weatherOptions}
              weather={weather}
              setWeather={setWeather}
              content={content}
              setContent={setContent}
              tags={tags}
              setTags={setTags}
              tagInput={tagInput}
              setTagInput={setTagInput}
              handleTagKeyDown={handleTagKeyDown}
              addTag={addTag}
            />
          )}
        </div>
      </main>

      {/* Sticky Bottom Dock */}
      <footer className="shrink-0 border-t border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-900 dark:bg-zinc-950/90 z-20 safe-area-bottom">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:h-16">
          <p className="hidden text-xs font-medium uppercase tracking-widest text-zinc-400 md:block truncate pr-4">
            {wordCount} {wordCount === 1 ? 'word' : 'words'} · {images.length} {images.length === 1 ? 'image' : 'images'}
          </p>
          <div className="flex w-full md:w-auto items-center justify-between gap-2 sm:gap-3 flex-1 md:flex-none">
            <button
              type="button"
              onClick={() => setShowPreview(!showPreview)}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-zinc-700 shadow-sm transition-all duration-300 ease-out hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 hover:shadow active:scale-95 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              {showPreview ? <PenLine size={14} /> : <Eye size={14} />}
              {showPreview ? 'Edit' : 'Preview'}
            </button>
            {publishBtn()}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CreateDiary;