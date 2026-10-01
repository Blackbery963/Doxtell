import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, ChevronLeft, ChevronRight, Zap, Award, X, MapPin, Users, MessageCircle, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import UserCard from '../../components/models/user.model';
import UserLightbox from '../../components/lightbox/user/user.lightbox';

// Mock comprehensive user data (Kept the same)
const allUsers = [
  { id: 1, name: 'Alex Rivera', role: 'Digital Artist', location: 'New York, USA', interests: ['Illustration', 'UI Design', 'Character Design'], avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop', bio: 'Just a Digital Artist who is obsessed with clarity, craft, and human-first experiences.', followers: 2400, specialty: 'UI Design', isPopular: true },
  { id: 2, name: 'Jordan Hayes', role: 'Photographer', location: 'California, USA', interests: ['Landscape', 'Nature'], avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop', bio: 'Capturing stories through light and composition across the world.', followers: 3200, specialty: 'Landscape Photography', isPopular: true },
  { id: 3, name: 'Morgan Smith', role: 'Illustrator', location: 'Toronto, Canada', interests: ['Character Design', 'Animation'], avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=500&fit=crop', bio: 'Digital illustrator telling stories through art and motion.', followers: 2800, specialty: 'Character Design', isPopular: false },
  { id: 4, name: 'Sam Chen', role: 'Motion Designer', location: 'San Francisco, USA', interests: ['Animation', '3D', 'VFX'], avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop', bio: 'Motion design enthusiast with 5+ years experience building visual systems.', followers: 1800, specialty: 'Animation', isPopular: false },
  { id: 5, name: 'Casey Lin', role: 'UI/UX Designer', location: 'Seattle, USA', interests: ['UI Design', 'Web Design'], avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop', bio: 'Designing intuitive interfaces for complex problems in the modern web.', followers: 1900, specialty: 'UI Design', isPopular: true },
  { id: 6, name: 'Alex Jordan', role: 'Concept Artist', location: 'Los Angeles, USA', interests: ['3D', 'Game Design'], avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop', bio: 'Bringing imaginative worlds to life through digital art and 3D modeling.', followers: 3500, specialty: '3D Art', isPopular: true },
];

const categoryCategories = [
  { id: 'ui', name: 'Master UI Designers', specialty: 'UI Design', icon: '💻' },
  { id: 'landscape', name: 'Best of Landscape Photography', specialty: 'Landscape Photography', icon: '🏔️' },
  { id: 'animation', name: 'Popular in Animation', specialty: 'Animation', icon: '🎬' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.1 }
  }
};

export default function DiscoverPeople() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [followingUsers, setFollowingUsers] = useState({});
  const scrollRefs = useRef({});

  const randomUsers = useMemo(() => {
    return [...allUsers].sort(() => Math.random() - 0.5).slice(0, 6);
  }, []);

  const getCategoryUsers = (specialty) => {
    return allUsers.filter(u => u.specialty === specialty).sort((a, b) => b.followers - a.followers);
  };

  const toggleFollow = (userId) => {
    setFollowingUsers(prev => ({ ...prev, [userId]: !prev[userId] }));
  };

  const scrollHorizontal = (direction, refKey) => {
    const ref = scrollRefs.current[refKey];
    if (ref) {
      ref.scrollBy({ left: direction === 'left' ? -400 : 400, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-zinc-100 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300 overflow-x-hidden font-Quicksand">
      
      {/* Header */}
      {/* <header className="sticky w-full top-0 z-40 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-200 dark:border-zinc-800/60">
          <div className="absolute inset-0 z-0">
          <img 
            src="https://images.pexels.com/photos/3109168/pexels-photo-3109168.jpeg" 
            alt="Artistic Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-50 dark:from-zinc-950 to-transparent" />
        </div> 
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-4 z-10 relative">
          <div className="flex items-center justify-between mb-8">
            <Link to={"/"}>
              <h1 className="text-xl font-bold tracking-tight font-Lugrasimo">Hearthen</h1>
            </Link>
          </div>

          <div className="flex flex-col min-h-44 md:flex-row md:items-center justify-between gap-6 mb-2">
            <div>
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight flex items-center gap-3">
                <Sparkles className="h-7 w-7 text-zinc-900 dark:text-white" />
                Discover Creators
              </h1>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-2">Find amazing artists based on interests & who you follow</p>
            </div>

            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400" />
              <input
                type="text"
                placeholder="Search creators..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100 transition-all placeholder:text-zinc-400"
              />
            </div>
          </div>
        </div>
      </header>  */}

{/* =========================================================
    Premium Minimal Header + Hero
========================================================= */}

<header className="relative">

  <div className="">
    <div className='max-w-7xl mx-auto px-4 sm:px-6'>
    {/* -------------------------------------------------------
        Navigation
    -------------------------------------------------------- */}

    <nav
      className="
        h-14
        flex items-center justify-between
      "
    >

      <Link
        to="/"
        className="
          font-Lugrasimo
          text-lg
          font-bold
          tracking-tight
          text-zinc-900
          dark:text-zinc-100
        "
      >
        Hearthen
      </Link>


      <div className="flex items-center gap-4">
{/* 
        <span
          className="
            hidden sm:block
            text-[11px]
            text-zinc-400
            dark:text-zinc-500
          "
        >
          Discover
        </span>

        <div
          className="
            w-7 h-7
            rounded-full

            flex items-center justify-center

            bg-zinc-100
            dark:bg-zinc-900

            ring-1
            ring-zinc-200/80
            dark:ring-zinc-800
          "
        >
          <Sparkles
            className="
              w-3 h-3
              text-zinc-500
              dark:text-zinc-400
            "
          />
        </div> */}
        <User className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />

      </div>

    </nav>


    {/* -------------------------------------------------------
        Subtle Divider
    -------------------------------------------------------- */}

    <div
      className="
        h-px
        bg-zinc-100
        dark:bg-zinc-900
      "
    />


    {/* -------------------------------------------------------
        Hero
    -------------------------------------------------------- */}

    <div
      className="
        py-8
        sm:py-9

        flex
        flex-col
        sm:flex-row
        sm:items-center
        sm:justify-between

        gap-6
      "
    >

      {/* Heading */}

      <div>

        <div
          className="
            flex items-center gap-2
            mb-2
          "
        >

          <span
            className="
              w-1.5
              h-1.5
              rounded-full
              bg-zinc-400
              dark:bg-zinc-500
            "
          />

          <span
            className="
              text-[10px]
              uppercase
              tracking-[0.18em]
              font-medium
              text-zinc-400
              dark:text-zinc-500
            "
          >
            Explore
          </span>

        </div>


        <h1
          className="
            text-[27px]
            sm:text-[30px]

            font-semibold
            tracking-[-0.035em]
            leading-none

            text-zinc-950
            dark:text-white
          "
        >
          Discover creators
        </h1>


        <p
          className="
            mt-2

            text-[13px]
            sm:text-sm

            text-zinc-400
            dark:text-zinc-500

            tracking-[-0.01em]
          "
        >
          Find people whose work inspires you.
        </p>

      </div>


      {/* -----------------------------------------------------
          Search
      ------------------------------------------------------ */}

      <div
        className="
          w-full
          sm:w-[280px]
          md:w-[300px]

          shrink-0
        "
      >

        <div
          className="
            group
            relative

            h-10

            flex items-center

            rounded-xl

            bg-zinc-50
            dark:bg-zinc-900/70

            ring-1
            ring-zinc-200/80
            dark:ring-zinc-800

            shadow-[0_1px_2px_rgba(0,0,0,0.03)]
            dark:shadow-none

            transition-all
            duration-200

            focus-within:bg-white
            dark:focus-within:bg-zinc-900

            focus-within:ring-zinc-300
            dark:focus-within:ring-zinc-700

            focus-within:shadow-[0_4px_16px_rgba(0,0,0,0.06)]
            dark:focus-within:shadow-none
          "
        >

          <Search
            className="
              ml-3.5
              w-[15px]
              h-[15px]

              shrink-0

              text-zinc-400
              dark:text-zinc-500
            "
          />


          <input
            type="text"
            placeholder="Search creators"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="
              w-full
              h-full

              px-3

              bg-transparent

              text-[13px]

              text-zinc-900
              dark:text-zinc-100

              placeholder:text-zinc-400
              dark:placeholder:text-zinc-600

              outline-none
            "
          />
        </div>

      </div>

    </div>
    </div>

  </div>

</header>
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        
        {/* Recommended Grid */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <Zap className="h-5 w-5 text-zinc-900 dark:text-white" />
            <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white">Recommended For You</h2>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {randomUsers.map(user => (
              <UserCard
                key={user.id}
                user={user}
                isFollowing={followingUsers[user.id]}
                onFollow={toggleFollow}
                onClick={() => setSelectedUser(user)}
              />
            ))}
          </motion.div>
        </motion.div>

        {/* Categories */}
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-16">
          {categoryCategories.map((category) => {
            const categoryUsers = getCategoryUsers(category.specialty);
            return categoryUsers.length > 0 ? (
              <div key={category.id}>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-2xl">{category.icon}</span>
                  <h3 className="text-2xl font-semibold text-zinc-900 dark:text-white">{category.name}</h3>
                </div>

                <div className="relative group">
                  <div
                    ref={el => scrollRefs.current[category.id] = el}
                    className="flex gap-6 overflow-x-auto pb-4 scroll-smooth no-scrollbar"
                  >
                    {categoryUsers.map(user => (
                      <div key={user.id} className="w-[300px] flex-shrink-0">
                        <UserCard
                          user={user}
                          isFollowing={followingUsers[user.id]}
                          onFollow={toggleFollow}
                          onClick={() => setSelectedUser(user)}
                        />
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => scrollHorizontal('left', category.id)}
                    className="absolute right-10 -bottom-12 -translate-y-1/2 z-10 p-1 rounded-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shadow-lg  transition-all hover:scale-105"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => scrollHorizontal('right', category.id)}
                    className="absolute -right-0  -bottom-12 -translate-y-1/2 z-10 p-1 rounded-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shadow-lg transition-all hover:scale-105"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ) : null;
          })}
        </motion.div>
      </main>

      {/* Basic Modal (Optional, kept minimal) */}
{/* Lightbox Modal in DiscoverPeople.jsx */}
      <AnimatePresence>
        {selectedUser && (() => {
          // Find the index of the currently selected user to determine prev/next
          const currentIndex = allUsers.findIndex(u => u.id === selectedUser.id);
          const hasPrev = currentIndex > 0;
          const hasNext = currentIndex < allUsers.length - 1;

          const handlePrev = () => {
            if (hasPrev) setSelectedUser(allUsers[currentIndex - 1]);
          };

          const handleNext = () => {
            if (hasNext) setSelectedUser(allUsers[currentIndex + 1]);
          };

          return (
            <UserLightbox 
              user={selectedUser}
              onClose={() => setSelectedUser(null)}
              isFollowing={followingUsers[selectedUser.id]}
              onFollow={toggleFollow}
              onPrev={handlePrev}
              onNext={handleNext}
              hasPrev={hasPrev}
              hasNext={hasNext}
            />
          );
        })()}
      </AnimatePresence>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
