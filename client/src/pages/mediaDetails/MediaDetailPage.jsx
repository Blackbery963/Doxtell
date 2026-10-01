import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Eye,
  Calendar,
  MessageCircleCheck,
} from "lucide-react";
import { toast, Toaster } from "sonner";
import { Link } from "react-router-dom";
import ShareModal from "../../components/models/share.model";
import LikesModal from "../../components/models/like.model";


// Import your actual data if needed, or rely on the mock below
// import { FEED_DATA } from "../components/FEED_DATA"; 

export default function MediaDetailsPage() {
  const navigate = useNavigate();
  // const { id } = useParams(); // Use this if fetching dynamically

  // Modal & Action states
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isLikesOpen, setIsLikesOpen] = useState(false);

  // Mock data (Replace with fetched data based on ID)
  const media = {
    _id: "123",
    title: "Sunset Over Mountains",
    artist: "Blackberry",
    avatar: "https://i.pravatar.cc/150?img=12",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1200&q=80",
    description: "Acrylic on canvas inspired by peaceful evenings in the mountains. This artwork explores warm colors, light, and nature with a calm minimalist composition. Every brushstroke reflects serenity and balance.",
    likes: 245,
    comments: 36,
    views: 2145,
    createdAt: "July 16, 2026",
    tags: ["Landscape", "Nature", "Acrylic", "Sunset"],
    likers: [], // Add mock likers if needed for the modal
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    if (!isLiked) toast.success("Added to favorites");
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
    if (!isSaved) toast.success("Saved to bookmarks");
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 selection:bg-zinc-200 dark:selection:bg-zinc-800">
      <Toaster position="top-center" richColors theme="system" />
      
      {/* Subtle Background Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden h-[50vh]">
        <img
          src={media.image}
          alt=""
          className="h-full w-full object-cover opacity-[0.03] blur-[100px] dark:opacity-[0.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-50 dark:to-zinc-950" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-12">
        
        {/* Navigation */}
        <div className=" flex items-center justify-between px-2 mb-4">
         <Link to={'/'}>
         <h1 className=" text-lg font-bold text-gray-800 dark:text-gray-300 font-Lugrasimo ">Hearthen</h1>
         </Link>
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm  font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
          Back to feed
        </button>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16 items-start">
          
          {/* Left Column: The Artwork */}
          <div className="flex flex-col gap-4">
            <div className="overflow-hidden rounded-[20px] border border-zinc-200/60 bg-white shadow-sm dark:border-zinc-800/60 dark:bg-zinc-900">
              <img
                src={media.image}
                alt={media.title}
                className="w-full h-auto max-h-[80vh] object-contain"
              />
            </div>
            
            {/* Quick Actions (Under Image) */}
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-1.5 group">
                  <button onClick={handleLike} className="p-2 -ml-2 transition-transform active:scale-90">
                    <Heart size={20} strokeWidth={1.5} className={isLiked ? "fill-red-500 text-red-500" : "text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-300"} />
                  </button>
                  <button onClick={() => setIsLikesOpen(true)} className="text-sm font-medium hover:underline">
                    {isLiked ? media.likes + 1 : media.likes}
                  </button>
                </div>
                
                <div className="flex items-center gap-1.5 text-zinc-500 group">
                  <button className="p-2 -ml-2 transition-transform active:scale-90">
                    <MessageCircleCheck size={20} strokeWidth={1.5} className="group-hover:text-zinc-900 dark:group-hover:text-zinc-300" />
                  </button>
                  <span className="text-sm font-medium">{media.comments}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button onClick={() => setIsShareOpen(true)} className="p-2 text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-zinc-300 active:scale-90">
                  <Share2 size={20} strokeWidth={1.5} />
                </button>
                <button onClick={handleSave} className="p-2 text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-zinc-300 active:scale-90">
                  <Bookmark size={20} strokeWidth={1.5} className={isSaved ? "fill-zinc-900 text-zinc-900 dark:fill-zinc-100 dark:text-zinc-100" : ""} />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Details & Metadata */}
          <div className="flex flex-col gap-8 lg:pt-4">
            
            {/* Header: Title & Artist */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-semibold tracking-tight lg:text-4xl">
                  {media.title}
                </h1>
                {/* <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                  {media.medium}
                </p> */}
              </div>

              {/* Artist Profile Bar */}
              <div className="flex items-center justify-between rounded-full border border-zinc-200/80 bg-white/50 p-2 pr-4 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-900/50">
                <div className="flex items-center gap-3">
                  <img src={media.avatar} alt={media.artist} className="h-10 w-10 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-semibold">{media.artist}</p>
                  </div>
                </div>
                <button className="text-sm font-medium text-zinc-900 hover:underline dark:text-zinc-100">
                  Follow
                </button>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">About this piece</h3>
              <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {media.description}
              </p>
            </div>

            {/* Tags */}
            <div className="space-y-3">
               <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Tags</h3>
               <div className="flex flex-wrap gap-2">
                 {media.tags.map((tag) => (
                   <span key={tag} className="rounded-lg bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                     #{tag}
                   </span>
                 ))}
               </div>
            </div>

            {/* Footer Meta */}
            <div className="mt-auto flex items-center justify-between border-t border-zinc-200 pt-6 text-xs text-zinc-500 dark:border-zinc-800">
              <div className="flex items-center gap-1.5">
                <Calendar size={14} />
                <span>{media.createdAt}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Eye size={14} />
                <span>{media.views.toLocaleString()} views</span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Modals */}
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        title={media.title}
        text={media.description}
        url={window.location.href}
      />
      
      <LikesModal
        isOpen={isLikesOpen}
        onClose={() => setIsLikesOpen(false)}
        title={media.title}
        likers={media.likers}
      />
    </div>
  );
}