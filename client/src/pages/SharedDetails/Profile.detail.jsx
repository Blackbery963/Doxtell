import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  Share2,
  MapPin,
  Link2,
  Grid,
  UserPlus,
  Users,
  Check,
  Sparkles
} from "lucide-react";
import { toast, Toaster } from "sonner";
import ShareModal from "../../components/models/share.model";
import BrandLogo from "../../components/common/BrandLogo";
import { getProfileInfo } from "../../service/profile.service";

export default function SharedProfilePage() {
  const navigate = useNavigate();

  const [isFollowing, setIsFollowing] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [followedSimilar, setFollowedSimilar] = useState({});
  const [user, setUser] = useState(null)

  // Mock Profile Data
  const profile = {
    id: "user_123",
    name: "Swarnadip Biswas",
    username: "@blackberry",
    avatar: "https://i.pravatar.cc/150?img=12",
    cover: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1200&q=80",
    profession: "Digital Artist & Painter",
    bio: "Exploring colors, light, and emotions. Lover of minimalist landscapes and abstract acrylics. Creating peace through art every single day.",
    location: "Siliguri, India",
    website: "blackberry.art",
    followers: 12400,
    following: 145,
    portfolio: [
      { id: 1, title: "Sunset Over Mountains", img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&q=80" },
      { id: 2, title: "Ocean Whispers", img: "https://images.unsplash.com/photo-1518998053401-878c735c020c?w=400&q=80" },
      { id: 3, title: "Urban Dreams", img: "https://images.unsplash.com/photo-1506744626753-1fa44df31c2f?w=400&q=80" },
      { id: 4, title: "Forest Light", img: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=400&q=80" },
      { id: 5, title: "Minimalist Space", img: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=400&q=80" },
      { id: 6, title: "Abstract Flow", img: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&q=80" },
      { id: 7, title: "Midnight Hue", img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=80" },
      { id: 8, title: "Golden Hour", img: "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=400&q=80" },
    ]
  };

  // Mock Similar Profiles Data
  const similarProfiles = [
    { id: "s1", name: "Aria Vance", username: "@aria_v", avatar: "https://i.pravatar.cc/150?img=47", profession: "Concept Artist" },
    { id: "s2", name: "Leo Das", username: "@leodraws", avatar: "https://i.pravatar.cc/150?img=11", profession: "Digital Painter" },
    { id: "s3", name: "Mia Chen", username: "@miachen_art", avatar: "https://i.pravatar.cc/150?img=5", profession: "Illustrator" },
    { id: "s4", name: "Rohan K.", username: "@rohan_creates", avatar: "https://i.pravatar.cc/150?img=60", profession: "3D Generalist" },
    { id: "s5", name: "Elena Rostova", username: "@elenar", avatar: "https://i.pravatar.cc/150?img=44", profession: "Watercolorist" },
  ];

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    if (!isFollowing) toast.success(`You are now following ${profile.name}`);
  };

  const handleSimilarFollow = (id, name) => {
    setFollowedSimilar(prev => ({ ...prev, [id]: !prev[id] }));
    if (!followedSimilar[id]) toast.success(`Followed ${name}`);
  };

  const formatNumber = (num) => {
    return num >= 10000 ? (num / 1000).toFixed(1) + "k" : num.toLocaleString();
  };

  useEffect(() => {
    const profileData = async () =>  {
        try {
            const data = await getProfileInfo()
            setUser(data.user)
        } catch (error) {
            console.error("Failed to fetch user", error)
        }
    }
    profileData()
  }, [])

  return (
    <div className="min-h-screen bg-zinc-50 font-Quicksand text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 selection:bg-zinc-200 dark:selection:bg-zinc-800 pb-16 overflow-x-hidden">
      <Toaster position="top-center" richColors theme="system" />
      
      {/* Subtle Background Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden h-[45vh]">
        <img
          src={profile.cover}
          alt=""
          className="h-full w-full object-cover opacity-[0.04] blur-[100px] dark:opacity-[0.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-50 dark:to-zinc-950" />
      </div>

      <div className="relative mx-auto max-w-4xl px-2 py-4 md:px-6 md:py-8">
        
        {/* Navigation */}
        <div className="flex items-center justify-between px-2 mb-6">
            <BrandLogo/>
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 group"
          >
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
            Back
          </button>
        </div>

        {/* Profile Card Section */}
        <div className="rounded-[24px] border border-zinc-200/60 bg-white shadow-sm dark:border-zinc-800/60 dark:bg-zinc-900 overflow-hidden">
          
          {/* Cover Image */}
          <div className="h-40 md:h-56 w-full relative">
            <img 
              src={user?.coverImage} 
              alt="Cover" 
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60" />
          </div>

          {/* Profile Info Container */}
          <div className="px-6 pb-8 md:px-10 relative">
            
            {/* Avatar & Action Buttons Row */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12 sm:-mt-16 mb-4 relative z-10">
              
              <img 
                src={user?.avatar} 
                alt={profile.name}
                className="h-24 w-24 sm:h-32 sm:w-32 rounded-full object-cover border-4 border-white dark:border-zinc-900 bg-white dark:bg-zinc-900 shadow-md"
              />

              <div className="flex items-center gap-3 self-start sm:self-end mt-2 sm:mt-0 pb-1">
                <button 
                  onClick={() => setIsShareOpen(true)}
                  className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors active:scale-95"
                >
                  <Share2 size={18} strokeWidth={2} />
                </button>
                <button 
                  onClick={handleFollow}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95 ${
                    isFollowing 
                      ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700"
                      : "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-white"
                  }`}
                >
                  {isFollowing ? (
                    <><Check size={16} strokeWidth={2.5}/> Following</>
                  ) : (
                    <><UserPlus size={16} strokeWidth={2.5}/> Follow</>
                  )}
                </button>
              </div>
            </div>

            {/* Names & Bio */}
            <div className="max-w-2xl space-y-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                  {user?.username}
                </h1>
                <div className="flex items-center gap-2 mt-1">
                  <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                    {user?.nickname}
                  </p>
                  <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400">
                    {user?.profession}
                  </span>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {user?.bio}
              </p>

              {/* Links & Location */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-zinc-500 dark:text-zinc-400 pt-1">
                {user?.location && (
                  <div className="flex items-center gap-1.5">
                    <MapPin size={14} />
                    <span>{user?.location}</span>
                  </div>
                )}
                {profile.website && (
                  <div className="flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
                    <Link2 size={14} />
                    <a href={`https://${profile.website}`} target="_blank" rel="noreferrer">
                      {profile.website}
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div className="h-px bg-zinc-200/80 dark:bg-zinc-800/80 my-5" />

            {/* Stats */}
            <div className="flex items-center gap-8">
              <div className="flex flex-col">
                <span className="text-lg font-bold text-zinc-900 dark:text-zinc-50">{formatNumber(profile.portfolio.length)}</span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Posts</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-zinc-900 dark:text-zinc-50">{formatNumber(profile.followers)}</span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Followers</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-zinc-900 dark:text-zinc-50">{formatNumber(profile.following)}</span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Following</span>
              </div>
            </div>

          </div>
        </div>

        {/* Similar Profiles Section */}
        {/* <div className="mt-8">
          <div className="flex items-center gap-2 mb-4 px-2">
            <Sparkles size={16} className="text-rose-500" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Similar Creators</h3>
          </div>
          
          <div className="flex overflow-x-auto gap-3 pb-4 no-scrollbar snap-x px-2 ">
            {similarProfiles.map((sim) => (
              <div 
                key={sim.id}
                className="flex w-36 shrink-0 snap-start flex-col items-center rounded-2xl border border-zinc-200/60 bg-white p-4 shadow-sm dark:border-zinc-800/60 dark:bg-zinc-900 transition-transform hover:-translate-y-1"
              >
                <img 
                  src={sim.avatar} 
                  alt={sim.name} 
                  className="mb-3 h-14 w-14 rounded-full object-cover border border-zinc-200 dark:border-zinc-700"
                />
                <h4 className="w-full truncate text-center text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  {sim.name}
                </h4>
                <p className="w-full truncate text-center text-[10px] font-medium text-zinc-500 dark:text-zinc-400 mt-0.5">
                  {sim.profession}
                </p>
                <button
                  onClick={() => handleSimilarFollow(sim.id, sim.name)}
                  className={`mt-3 w-full rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                    followedSimilar[sim.id]
                      ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
                      : "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-white"
                  }`}
                >
                  {followedSimilar[sim.id] ? "Following" : "Follow"}
                </button>
              </div>
            ))}
          </div>
        </div>
         */}

<div className="mt-10">
  {/* Section heading */}
  <div className="mb-5 flex items-end justify-between px-1">
    <div>
      <div className="mb-2 flex items-center gap-2">
        <span className="h-px w-5 bg-rose-400" />
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-500">
          Your creative orbit
        </span>
      </div>

      <h3 className="text-2xl font-medium tracking-tight text-zinc-950 dark:text-zinc-100">
        People to <span className="font-serif italic">discover.</span>
      </h3>
    </div>

    <span className="pb-1 text-xs text-zinc-500">
      {similarProfiles.length} creators
    </span>
  </div>

  {/* Horizontal discovery rail */}
  <div className=" flex snap-x snap-mandatory gap-4 overflow-x-auto px-2 pb-5 pt-1 hide-scrollbar">
    {similarProfiles.map((sim, index) => (
      <article
        key={sim.id}
        className="group relative flex h-[340px] w-[230px] shrink-0 snap-start flex-col overflow-hidden rounded-[22px] border border-zinc-200 bg-zinc-100 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-600"
      >
        {/* Creator visual */}
        <div className="absolute inset-0">
          <img
            src={sim.cover || sim.avatar}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/90" />
        </div>

        {/* Editorial index */}
        <div className="relative flex items-center justify-between p-4">
          <span className="rounded-full border border-white/25 bg-black/20 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md">
            Creator / {String(index + 1).padStart(2, "0")}
          </span>

          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 text-sm text-white transition-transform duration-300 group-hover:rotate-45">
            ↗
          </span>
        </div>

        {/* Identity and action */}
        <div className="relative mt-auto p-4">
          <div className="mb-3 flex items-center gap-3">
            <img
              src={sim.avatar}
              alt={sim.name}
              loading="lazy"
              className="h-12 w-12 rounded-full border border-white/70 object-cover"
            />

            <div className="min-w-0">
              <p className="truncate text-base font-semibold tracking-tight text-white">
                {sim.name}
              </p>
              <p className="mt-0.5 truncate text-[10px] uppercase tracking-[0.12em] text-white/65">
                {sim.profession}
              </p>
            </div>
          </div>

          <div className="mb-4 h-px bg-white/20" />

          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] tracking-wide text-white/65">
              Worth discovering
            </span>

            <button
              type="button"
              onClick={() => handleSimilarFollow(sim.id, sim.name)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                followedSimilar[sim.id]
                  ? "border border-white/40 bg-transparent text-white"
                  : "bg-white text-zinc-950 hover:bg-zinc-200"
              }`}
            >
              {followedSimilar[sim.id] ? "Following ✓" : "+ Follow"}
            </button>
          </div>
        </div>
      </article>
    ))}
  </div>
</div>


        {/* Portfolio / Grid Section (Made visually less dominant with smaller thumbnails) */}
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-4 px-2">
            <Grid size={16} className="text-zinc-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Collection</h3>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {profile.portfolio.map((post) => (
              <Link 
                key={post.id} 
                to={`/media/${post.id}`} 
                className="group relative aspect-square overflow-hidden rounded-xl bg-zinc-200 dark:bg-zinc-800 border border-zinc-200/50 dark:border-zinc-800/50"
              >
                <img 
                  src={post.img} 
                  alt={post.title} 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center backdrop-blur-[2px]">
                  <p className="text-white font-semibold text-xs translate-y-2 group-hover:translate-y-0 transition-all duration-300 px-2 text-center line-clamp-2">
                    {post.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </div>

      {/* Share Modal */}
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        title={profile.name}
        text={`Check out ${profile.name}'s amazing portfolio on Hearthen!`}
        url={window.location.href}
      />
    </div>
  );
}