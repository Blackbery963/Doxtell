import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, BadgeCheck } from 'lucide-react';

export default function UserCard({ user, onFollow, isFollowing, onClick }) {
  // Simulating a "following" count since it wasn't in the original data
  const followingCount = Math.floor(user.followers * 0.12);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer aspect-[4/5] w-full min-w-[280px]"
    >
      {/* Full Background Image */}
      <img
        src={user.avatar}
        alt={user.name}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Dark Gradient Overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-900/40 to-transparent opacity-95" />

      {/* Card Content */}
      <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col justify-end">
        
        {/* Name & Verified Badge */}
        <div className="flex items-center gap-1.5 mb-1.5">
          <h3 className="text-xl font-medium text-white tracking-tight">{user.name}</h3>
          {user.isPopular && <BadgeCheck className="w-4 h-4 text-white/80" />}
        </div>

        {/* Minimal Bio */}
        <p className="text-sm text-zinc-300 line-clamp-2 leading-relaxed mb-5 font-light">
          {user.bio}
        </p>

        {/* Footer: Stats & Follow Button */}
        <div className="flex items-center justify-between mt-auto">
          <div className="flex gap-3 text-xs text-zinc-400">
            <span><strong className="text-white font-medium">{followingCount.toLocaleString()}</strong> Following</span>
            <span><strong className="text-white font-medium">{user.followers.toLocaleString()}</strong> Followers</span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onFollow(user.id);
            }}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border ${
              isFollowing 
                ? 'bg-white text-zinc-900 border-white hover:bg-zinc-200' 
                : 'bg-zinc-800/40 text-white border-white/20 hover:bg-zinc-700/60 backdrop-blur-md'
            }`}
          >
            {isFollowing ? 'Following' : 'Follow'}
            {!isFollowing && <UserPlus className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </motion.div>
  );
}


