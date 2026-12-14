// import React from 'react';
// import { motion } from 'framer-motion';
// import { UserPlus, BadgeCheck } from 'lucide-react';

// export default function UserCard({ user, onFollow, isFollowing, onClick }) {
//   // Simulating a "following" count since it wasn't in the original data
//   const followingCount = Math.floor(user.followers * 0.12);

//   return (
//     <motion.div
//       whileHover={{ y: -4 }}
//       onClick={onClick}
//       className="group relative overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer aspect-[4/5] w-full min-w-[280px]"
//     >
//       {/* Full Background Image */}
//       <img
//         src={user.avatar}
//         alt={user.name}
//         className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
//       />

//       {/* Dark Gradient Overlay for text readability */}
//       <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-900/40 to-transparent opacity-95" />

//       {/* Card Content */}
//       <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col justify-end">
        
//         {/* Name & Verified Badge */}
//         <div className="flex items-center gap-1.5 mb-1.5">
//           <h3 className="text-xl font-medium text-white tracking-tight">{user.name}</h3>
//           {user.isPopular && <BadgeCheck className="w-4 h-4 text-white/80" />}
//         </div>

//         {/* Minimal Bio */}
//         <p className="text-sm text-zinc-300 line-clamp-2 leading-relaxed mb-5 font-light">
//           {user.bio}
//         </p>

//         {/* Footer: Stats & Follow Button */}
//         <div className="flex items-center justify-between mt-auto">
//           <div className="flex gap-3 text-xs text-zinc-400">
//             <span><strong className="text-white font-medium">{followingCount.toLocaleString()}</strong> Following</span>
//             <span><strong className="text-white font-medium">{user.followers.toLocaleString()}</strong> Followers</span>
//           </div>

//           <button
//             onClick={(e) => {
//               e.stopPropagation();
//               onFollow(user.id);
//             }}
//             className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border ${
//               isFollowing 
//                 ? 'bg-white text-zinc-900 border-white hover:bg-zinc-200' 
//                 : 'bg-zinc-800/40 text-white border-white/20 hover:bg-zinc-700/60 backdrop-blur-md'
//             }`}
//           >
//             {isFollowing ? 'Following' : 'Follow'}
//             {!isFollowing && <UserPlus className="w-3.5 h-3.5" />}
//           </button>
//         </div>
//       </div>
//     </motion.div>
//   );
// }



// import React from 'react';
// import { Plus, Check } from 'lucide-react';

// const focusRing =
//   'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:focus-visible:ring-zinc-600';

// const formatFollowers = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : n);

// export function FollowButton({ following, onToggle, fullWidth = false }) {
//   return (
//     <button
//       type="button"
//       aria-pressed={!!following}
//       onClick={(e) => {
//         e.stopPropagation();
//         onToggle();
//       }}
//       className={`inline-flex h-8 items-center justify-center gap-1 rounded-full px-3 text-[11px] font-semibold transition-colors ${focusRing} ${
//         fullWidth ? 'w-full' : ''
//       } ${
//         following
//           ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
//           : 'border border-zinc-200 bg-zinc-50 text-zinc-800 hover:bg-zinc-200/70 dark:border-zinc-700 dark:bg-zinc-800/70 dark:text-zinc-200 dark:hover:bg-zinc-800'
//       }`}
//     >
//       {following ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
//       {following ? 'Following' : 'Follow'}
//     </button>
//   );
// }

// export default function MakerCard({ user, following, onFollow, onOpen }) {
//   return (
//     <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-2 transition-colors hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-zinc-900 dark:hover:border-zinc-700">
//       <button
//         type="button"
//         onClick={() => onOpen(user)}
//         className={`block w-full rounded-xl text-left ${focusRing}`}
//       >
//         <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-zinc-200 dark:bg-zinc-800">
//           <img
//             src={user.avatar}
//             alt={user.name}
//             loading="lazy"
//             className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
//           />
//           <span className="absolute bottom-2 left-2 rounded-full bg-zinc-950/60 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-md">
//             {formatFollowers(user.followers)}
//           </span>
//         </div>

//         <div className="px-0.5 pt-2.5">
//           <h3 className="truncate text-[13.5px] font-semibold leading-tight text-zinc-900 dark:text-zinc-100">
//             {user.name}
//           </h3>
//           <p className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">
//             {user.role}
//           </p>
//         </div>
//       </button>

//       <div className="mt-2.5 px-0.5 pb-0.5">
//         <FollowButton following={following} onToggle={() => onFollow(user.id)} fullWidth />
//       </div>
//     </article>
//   );
// }



import React from "react";
import { Plus, CircleCheck } from "lucide-react";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:focus-visible:ring-zinc-600";

const formatFollowers = (n = 0) => {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toString();
};

export function FollowButton({ following, onToggle }) {
  return (
    <button
      type="button"
      aria-pressed={!!following}
      onClick={(e) => {
        e.stopPropagation();
        onToggle?.();
      }}
      className={`
        inline-flex h-7 shrink-0 items-center justify-center
        gap-1 rounded-full px-2.5 text-[11px]
        font-semibold transition-all duration-200
        active:scale-95 ${focusRing}
        ${
          following
            ? "border border-zinc-200 bg-zinc-100 text-zinc-700 dark:border-white/10 dark:bg-white/[0.08] dark:text-zinc-200"
            : "bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        }
      `}
    >
      {following ? <CircleCheck size={10} /> : <Plus size={12} />}
      {following ? "Following" : "Follow"}
    </button>
  );
}

export default function MakerCard({
  user,
  following,
  onFollow,
  onOpen,
}) {
  return (
    <article className="group min-w-0">
      <button
        type="button"
        onClick={() => onOpen?.(user)}
        className={`block w-full rounded-xl text-left ${focusRing}`}
      >
        <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-zinc-200 dark:bg-zinc-800">
          <img
            src={user.avatar}
            alt={user.name}
            loading="lazy"
            className="
              h-full w-full object-cover
              transition-transform duration-500
              group-hover:scale-[1.03]
            "
          />
        </div>

        <h3 className="mt-2 truncate text-[13px] font-semibold leading-tight text-zinc-900 dark:text-zinc-100">
          {user.name}
        </h3>

        <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
          {user.role}
        </p>
      </button>

      <div className="mt-2 flex items-center justify-between gap-2">
        <span className="truncate text-[11px] font-medium tabular-nums text-zinc-500 dark:text-zinc-400">
          {formatFollowers(user.followers)} followers
        </span>

        <FollowButton
          following={following}
          onToggle={() => onFollow(user.id)}
        />
      </div>
    </article>
  );
}
