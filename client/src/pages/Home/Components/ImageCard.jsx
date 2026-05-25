// import FeedCard from "./FeedCard";
// import { FEED_DATA } from "./FEED_DATA";
// import { useEffect, useState } from "react";
 
// export default function LandingFeed() {
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     const timer = setTimeout(() =>{
//       setLoading(false)
//     }, 1500)
//     return () => clearTimeout(timer)
//   }, [])

//   return (
//     <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-10">
//       {/* Once false, we map the actual FEED_DATA */} 
//       {loading
//         ? Array(3).fill(0).map((_, i) => <FeedCard key={i} isLoading={true} />)
//         : FEED_DATA.map((post) => <FeedCard key={post.id} post={post} />)}
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import FeedCard from "./FeedCard";
import { FEED_DATA } from "./FEED_DATA";

export default function LandingFeed() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate a network request or data fetching delay
    const timer = setTimeout(() => {
      setLoading(false); // This tells the cards to stop showing skeletons!
    }, 1500);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-10">
      {/* If loading is true, we map empty arrays to show 3 skeletons. 
          Once false, we map the actual FEED_DATA */}
      {loading
        ? Array(3).fill(0).map((_, i) => <FeedCard key={i} isLoading={true} />)
        : FEED_DATA.map((post) => <FeedCard key={post.id} post={post} />)}
    </div>
  );
}