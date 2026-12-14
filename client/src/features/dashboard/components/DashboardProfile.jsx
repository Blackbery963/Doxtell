import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Link2, UserPen } from 'lucide-react';

export default function DashboardProfile({ user, postCount }) {
  return (
    <div className="bg-white dark:bg-[#121212] border border-gray-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm">
      <div className="h-32 w-full relative">
        <img 
          src={user?.coverImage || user.cover || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600"} 
          alt="Cover" 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>
      
      <div className="px-6 pb-6 relative">
        <div className="absolute -top-24 left-6">
          <img 
            src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"} 
            alt="Profile" 
            className="w-24 h-24 rounded-full object-cover border-4 border-white dark:border-[#121212] bg-white" 
          />
        </div>
        
        <div className="mt-14">
          <h2 className="text-xl font-bold">{user?.username || "Anonymous"}</h2>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-sm text-gray-500 dark:text-zinc-400">{user?.nickname || "username"}</p>
            <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-zinc-700" />
            <span className="text-[11px] uppercase tracking-wider font-bold text-[#5C1A24] dark:text-[#b06060]">{user.profession || "Creator"}</span>
          </div>
          <p className="mt-4 text-sm text-gray-700 dark:text-zinc-300 leading-relaxed">{user.bio || "No bio added yet."}</p>
          
          <div className="flex flex-wrap gap-3 mt-4 text-xs text-gray-500 dark:text-zinc-400">
            {user.location && (
              <div className="flex items-center gap-1"><MapPin size={14}/> {user.location}</div>
            )}
            {user.website && (
              <div className="flex items-center gap-1"><Link2 size={14}/> <a href={`https://${user.website.replace('https://', '')}`} target="_blank" rel="noreferrer" className="hover:text-[#5C1A24] transition">{user.website}</a></div>
            )}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 divide-x divide-gray-200 dark:divide-zinc-800 text-center border-y border-gray-100 dark:border-zinc-800 py-2 bg-gray-50/50 dark:bg-zinc-900/30 rounded-xl">
          <div><div className="font-bold text-lg">{postCount}</div><div className="text-[10px] uppercase tracking-wider text-gray-500">Posts</div></div>
          <div><div className="font-bold text-lg">{user.followers || 0}</div><div className="text-[10px] uppercase tracking-wider text-gray-500">Followers</div></div>
          <div><div className="font-bold text-lg">{user.following || 0}</div><div className="text-[10px] uppercase tracking-wider text-gray-500">Following</div></div>
        </div>

        <div className="mt-5">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="font-semibold">Profile Complete</span>
            <span className="text-gray-500">{user.completion || 50}%</span>
          </div>
          <div className="h-1.5 w-full bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
            <div className="h-full bg-[#5C1A24] rounded-full transition-all duration-500" style={{ width: `${user.completion || 50}%` }} />
          </div>
        </div>

        <Link to="/profile/edit" className="mt-6 bg-zinc-900 dark:bg-white text-white dark:text-black text-sm font-semibold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-[#5C1A24] dark:hover:bg-[#b06060] dark:hover:text-white transition w-full">
          <UserPen size={16} /> Edit Profile
        </Link>
      </div>
    </div>
  );
}