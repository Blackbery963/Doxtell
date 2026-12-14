import React, { useState } from 'react';
import { toast } from 'sonner';
import { MapPin, ImagePlus, Star, X, Hash, Locate, Loader2 } from 'lucide-react';

// Reusable chip
const Chip = ({ active, onClick, icon: Icon, children }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    className={`shrink-0 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs sm:text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-zinc-100 ${
      active
        ? 'border-zinc-950 bg-zinc-950 text-zinc-100 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950 shadow-sm'
        : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400 dark:hover:border-zinc-600'
    }`}
  >
    <Icon size={14} />
    {children}
  </button>
);

const EditorCreateJnl = ({
  fileInputRef, handleImageUpload, cover, images, makeCover, removeImage, isTravel,
  title, setTitle, location, setLocation, today, emotions, emotion, setEmotion,
  weatherOptions, weather, setWeather, content, setContent, tags, setTags,
  tagInput, setTagInput, handleTagKeyDown, addTag
}) => {
  const [isLocating, setIsLocating] = useState(false);

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }

    setIsLocating(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          
          // Use OpenStreetMap's free Nominatim API for reverse geocoding
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10`
          );
          
          if (!response.ok) throw new Error("Failed to fetch location data");
          
          const data = await response.json();
          
          // Nominatim returns various locality granularities; pick the most accurate one
          const city = data.address.city || data.address.town || data.address.village || data.address.county || data.address.state;
          
          if (city) {
            setLocation(city);
            toast.success("Location detected!");
          } else {
            toast.error("Could not determine city name.");
          }
        } catch (error) {
          console.error("Geocoding error:", error);
          toast.error("Failed to resolve your location.");
        } finally {
          setIsLocating(false);
        }
      },
      (error) => {
        setIsLocating(false);
        if (error.code === 1) {
          toast.error("Location permission denied. Please allow access in your browser.");
        } else {
          toast.error("Unable to retrieve your location.");
        }
      },
      { timeout: 10000 } // 10 second timeout
    );
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 w-full animate-in fade-in duration-300">
      
      {/* Left Column: Images */}
      <section className="w-full lg:w-2/5 flex flex-col gap-3 min-w-0">
        <input ref={fileInputRef} type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className={`group relative flex w-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-white dark:bg-zinc-900/50 transition-all ${
            cover ? 'border border-zinc-200 dark:border-zinc-800 shadow-sm' : 'border-2 border-dashed border-zinc-300 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:hover:border-zinc-600 dark:hover:bg-zinc-900'
          } aspect-video lg:aspect-[4/3]`}
        >
          {cover ? (
            <>
              <img src={cover.url} alt="Cover" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/10" />
              <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-zinc-950/80 px-2 sm:px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-zinc-100 backdrop-blur-md">
                <Star size={10} /> <span className="hidden sm:inline">Cover</span>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-2 sm:gap-3 px-4 text-center text-zinc-400">
              <ImagePlus size={28} className="opacity-50 sm:h-8 sm:w-8" />
              <span className="text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                {isTravel ? 'Add sketches & snaps' : 'Add visual moments'}
              </span>
              <span className="text-[10px] sm:text-xs">First image acts as the cover.</span>
            </div>
          )}
        </button>

        {/* Thumbnails */}
        {images.length > 0 && (
          <div className="flex gap-4 overflow-x-auto p-2 min-w-0 w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {images.map((img, idx) => (
              <div key={img.id} className="relative h-18 w-18 sm:h-20 sm:w-20 shrink-0 group">
                <button
                  type="button"
                  onClick={() => makeCover(img.id)}
                  className={`h-full w-full overflow-hidden rounded-lg transition-all ${
                    idx === 0 ? 'ring-2 ring-zinc-950 ring-offset-1 dark:ring-zinc-100 dark:ring-offset-zinc-950' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img.url} alt="" className="h-full w-full object-cover" />
                </button>
                <button
                  type="button"
                  onClick={() => removeImage(img.id)}
                  className="absolute -right-2 -top-2 rounded-full bg-zinc-950 p-1 text-white shadow-lg sm:opacity-0 sm:transition-opacity group-hover:opacity-100"
                >
                  <X size={10} />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex h-18 w-18 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-lg border-2 border-dashed border-zinc-300 text-zinc-400 hover:border-zinc-500 hover:text-zinc-600 dark:border-zinc-700 dark:hover:border-zinc-500 transition-colors"
            >
              <ImagePlus size={16} />
            </button>
          </div>
        )}
      </section>

      {/* Right Column: Writing Desk */}
      <section className="w-full lg:w-3/5 flex flex-col gap-8 min-w-0">
        
        {/* Title & Location */}
        <div className="flex flex-col gap-3 min-w-0 w-full">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={isTravel ? 'Name this journey...' : 'Give it a headline...'}
            className="w-full bg-transparent font-serif text-2xl sm:text-3xl md:text-4xl font-bold leading-tight tracking-tight outline-none placeholder:text-zinc-300 dark:placeholder:text-zinc-700 break-words"
          />

          {isTravel && (
            <div className="flex items-center gap-2 border-b border-zinc-200 pb-3 pt-6 focus-within:border-zinc-950 dark:border-zinc-800 dark:focus-within:border-zinc-400 transition-colors w-full min-w-0 group">
              <MapPin size={16} className="text-zinc-400 shrink-0" />
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Where did this happen?"
                className="w-full min-w-0 bg-transparent text-sm font-medium outline-none placeholder:text-zinc-400 flex-1"
              />
              
              {/* Location Detection Button */}
              <button
                type="button"
                onClick={handleDetectLocation}
                disabled={isLocating}
                title="Detect current location"
                className="flex items-center justify-center p-1.5 rounded-md text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 transition-colors disabled:opacity-50 shrink-0"
              >
                {isLocating ? <Loader2 size={16} className="animate-spin" /> : <Locate size={16} />}
              </button>
            </div>
          )}
          <p className="text-[10px] sm:text-xs font-medium text-zinc-400 uppercase tracking-widest">{today}</p>
        </div>

        {/* Mood & Weather Block */}
        <div className="flex flex-col gap-4 rounded-xl sm:rounded-2xl bg-white p-4 shadow-sm border border-zinc-100 dark:bg-zinc-900/40 dark:border-zinc-800 w-full min-w-0">
          <div className="w-full min-w-0">
            <p className="mb-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-zinc-400">Vibe</p>
            <div className="flex gap-2 overflow-x-auto pb-1 w-full min-w-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {emotions.map(({ id, label, icon }) => (
                <Chip key={id} icon={icon} active={emotion === id} onClick={() => setEmotion(emotion === id ? '' : id)}>
                  {label}
                </Chip>
              ))}
            </div>
          </div>

          {isTravel && (
            <div className="pt-2 w-full min-w-0 border-t border-zinc-50 dark:border-zinc-800/50">
              <p className="mb-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-zinc-400">Weather</p>
              <div className="flex gap-2 overflow-x-auto pb-1 w-full min-w-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {weatherOptions.map(({ id, icon }) => (
                  <Chip key={id} icon={icon} active={weather === id} onClick={() => setWeather(weather === id ? '' : id)}>
                    {id}
                  </Chip>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Text Editor */}
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={isTravel ? 'Describe the scenery, the people, the feeling…' : 'Share your thoughts…'}
          className="min-h-[200px] sm:min-h-[250px] w-full resize-none bg-transparent font-serif text-base sm:text-lg leading-relaxed outline-none placeholder:text-zinc-300 dark:placeholder:text-zinc-700 flex-1 break-words"
        />

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-sm border border-zinc-200 focus-within:border-zinc-400 dark:bg-zinc-900/50 dark:border-zinc-800 dark:focus-within:border-zinc-600 transition-colors w-full min-w-0">
          <Hash size={14} className="shrink-0 text-zinc-400" />
          {tags.map((t) => (
            <span key={t} className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-2 py-1 text-xs font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 max-w-full">
              <span className="truncate">{t}</span>
              <button type="button" onClick={() => setTags(tags.filter((x) => x !== t))} className="opacity-60 hover:opacity-100 shrink-0">
                <X size={10} />
              </button>
            </span>
          ))}
          <input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagKeyDown}
            onBlur={addTag}
            placeholder="Add tags..."
            className="min-w-[80px] flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-400"
          />
        </div>
      </section>
    </div>
  );
};

export default EditorCreateJnl;