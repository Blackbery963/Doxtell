import React, { useEffect, useState } from 'react';
import { MoreVertical, CheckCircle2, UserPen, Plus, Scan, } from 'lucide-react';
import { FiFacebook, FiInstagram, FiLinkedin, FiTwitter, FiYoutube } from 'react-icons/fi';

import { Link } from 'react-router-dom';
import { accessTokenStore } from '../../../utils/tokenStore.utils';
import { getProfileInfo } from '../../../service/profile.service';

// Import our isolated Modals
import ConnectionsModal from '../../../components/profile/ConnectionsModal.jsx';
import ProfileAboutModal from '../../../components/profile/ProfileAboutModal.jsx';
import ProfileLightbox from '../../../components/profile/ProfileLightbox.jsx';

export default function SidebarProfile({ profileData }) {
  // Modal states
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showLightbox, setShowLightbox] = useState(false); 
  const [connectionsConfig, setConnectionsConfig] = useState({ isOpen: false, type: 'followers' });
  
  // Data states
  const [postCount, setPostCount] = useState(0);
  const [user, setUser] = useState(null);

  const Social = [
    {
      name: "Facebook",
      icon: FiFacebook,
      url: user?.facebook ? (user.facebook.startsWith("http") ? user.facebook : `https://facebook.com/${user.facebook}`) : null
    },
    {
      name: "Instagram",
      icon: FiInstagram,
      url: user?.instagram ? (user.instagram.startsWith("http") ? user.instagram : `https://instagram.com/${user.instagram}`) : null
    },
    {
      name: "Twitter",
      icon: FiTwitter,
      url: user?.twitter ? (user.twitter.startsWith("http") ? user.twitter : `https://x.com/${user.twitter}`) : null
    },
    {
      name: "LinkedIn",
      icon: FiLinkedin,
      url: user?.linkedin ? (user.linkedin.startsWith("http") ? user.linkedin : `https://linkedin.com/in/${user.linkedin}`) : null
    },
    {
      name: "YouTube",
      icon: FiYoutube ,
      url: user?.youtube ? (user.youtube.startsWith("http") ? user.youtube : `https://youtube.com/@${user.youtube}`) : null
    }
  ];

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getProfileInfo();
        setUser(data.user); 
      } catch (error) {
        console.log("Failed to load profile info", error);
      }
    }
    loadProfile();
  }, []);

  useEffect(() => {
    const fetchPostCount = async () => { 
      const token = accessTokenStore.get();
      if (!token) return;

      try {
        const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/post/get-posts`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data)) setPostCount(data.length);
          else if (data.posts && Array.isArray(data.posts)) setPostCount(data.posts.length);
          else if (data.data && Array.isArray(data.data)) setPostCount(data.data.length);
          else if (typeof data.totalPosts === 'number') setPostCount(data.totalPosts);
        }
      } catch (error) {
        console.error("Failed to load stats", error);
      }
    };

    fetchPostCount();
  }, []);

  const displayAvatar = user?.avatar || `https://ui-avatars.com/api/?name=${user?.username || 'A'}&background=random&size=512`;

  return (
    <div className="relative flex flex-col items-start text-center lg:text-left px-2">

      {/* Avatar Container */}
      <div 
        className="relative -mt-16 md:-mt-20 mb-4 group cursor-pointer"
        onClick={() => setShowLightbox(true)}
      >
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white dark:border-[#09090b] bg-zinc-100 dark:bg-zinc-800 overflow-hidden relative z-10 transition-transform duration-300 shadow-sm group-hover:scale-105">
          <img 
            src={displayAvatar} 
            alt={user?.username} 
            className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-80"
            fetchPriority="high" 
          />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <Scan size={28} className="text-white drop-shadow-lg" strokeWidth={2.5} />
          </div>
        </div>
      </div>

      {/* Header Info */}
      <div className="flex items-start justify-between w-full">
        <div>
          <h1 className="text-2xl font-bold flex items-center font-Quicksand justify-start gap-2 text-zinc-900 dark:text-white transition-colors duration-300">
            {user?.username || "Loading..."}
            {profileData?.isVerified && <CheckCircle2 size={18} className="text-blue-500 fill-blue-100 dark:fill-blue-500/20" />}
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-0.5 text-start">{user?.nickname || "artist"}</p>
        </div>

        <button 
          onClick={() => setShowAboutModal(true)}
          className="p-2 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors duration-200"
        >
          <MoreVertical size={18} />
        </button>
      </div>

      {/* Badge & Bio */}
      <div className="mt-2 flex items-center justify-center">
        <span className="px-1 pt-1 rounded text-[12px] tracking-wider border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 transition-colors duration-300">
          {user?.profession || "Artist"}
        </span>
      </div>
      <p className="mt-4 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed transition-colors duration-300">
        {user?.bio || "A story waiting to be told."}
      </p>

      {/* Stats Line */}
      <div className="flex items-center justify-start gap-4 mt-6 py-2 border-y border-zinc-200 dark:border-zinc-800/50 w-full transition-colors duration-300">
        <Stat 
          value={profileData?.stats?.following || 0} 
          label="Following" 
          onClick={() => setConnectionsConfig({ isOpen: true, type: 'following' })}
        />
        <Stat 
          value={profileData?.stats?.followers || 0} 
          label="Followers" 
          onClick={() => setConnectionsConfig({ isOpen: true, type: 'followers' })}
        />
        <Stat value={postCount} label="Posts" />
      </div>

      {/* Action Buttons */}
      <div className="w-full flex gap-3 mt-6">
        <Link
         to={'/profile/edit'}
         className='flex-1 bg-zinc-900 px-2 text-white dark:bg-white dark:text-black font-semibold py-1.5 rounded-lg text-sm hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2'>
          <UserPen size={18} />
          Edit Profile
        </Link>

        <Link to={'/upload'}
        className='flex-1 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white font-semibold py-1.5 rounded-lg text-sm hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2'>
          <Plus size={18} />
          Create
        </Link>
      </div>

      {/* --- EXTERNAL MODALS --- */}
      
      <ProfileLightbox 
        isOpen={showLightbox}
        onClose={() => setShowLightbox(false)}
        imageSrc={displayAvatar}
        altText={`${user?.username} large`}
      />

      <ProfileAboutModal
        isOpen={showAboutModal}
        onClose={() => setShowAboutModal(false)}
        user={user}
        socialLinks={Social}
      />

      <ConnectionsModal 
        isOpen={connectionsConfig.isOpen}
        type={connectionsConfig.type}
        onClose={() => setConnectionsConfig(prev => ({ ...prev, isOpen: false }))}
      />
      
    </div>
  );
}

// Reusable Stat Component
const Stat = ({ value, label, onClick }) => (
  <div 
    className={`flex items-center gap-1.5 text-sm ${onClick ? 'cursor-pointer hover:opacity-75 transition-opacity' : ''}`}
    onClick={onClick}
  >
    <span className="font-bold text-zinc-900 dark:text-white">{value}</span>
    <span className="text-zinc-500 dark:text-zinc-400 ">{label}</span>
  </div>
);