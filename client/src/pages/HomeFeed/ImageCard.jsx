

// // import { useState, useEffect } from "react";
// // import FeedCard from "./FeedCard";
// // import { FEED_DATA } from "./FEED_DATA";

// // export default function LandingFeed() {
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     // Simulate a network request or data fetching delay
// //     const timer = setTimeout(() => {
// //       setLoading(false); // This tells the cards to stop showing skeletons!
// //     }, 1500);
    
// //     return () => clearTimeout(timer);
// //   }, []);

// //   return (
// //     <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-10">
// //       {/* If loading is true, we map empty arrays to show 3 skeletons. 
// //           Once false, we map the actual FEED_DATA */}
// //       {loading
// //         ? Array(3).fill(0).map((_, i) => <FeedCard key={i} isLoading={true} />)
// //         : FEED_DATA.map((post) => <FeedCard key={post.id} post={post} />)}
// //     </div>
// //   );
// // }


// import { useState, useEffect } from "react";
// import FeedCard from "./FeedCard";
// import { FEED_DATA } from "./FEED_DATA";
// import ShareModal from "../../components/models/share.model";
// import LikesModal from "../../components/models/like.model";

// export default function LandingFeed() {
//   const [loading, setLoading] = useState(true);
  
//   // Create a centralized state to hold the post the user wants to share
//   const [postToShare, setPostToShare] = useState(null);
//   const [likedPost, setLikedPost] = useState(null)

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setLoading(false);
//     }, 1500);
//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-10 relative">
      
//       {loading
//         ? Array(3).fill(0).map((_, i) => <FeedCard key={i} isLoading={true} />)
//         : FEED_DATA.map((post) => (
//             <FeedCard 
//               key={post.id} 
//               post={post} 
//               // Pass a function to the card that updates this top-level state
//               onShareClick={() => setPostToShare(post)} 
//               onShareClick={() => setLikedPost(post)}
//             />
//           ))}

//       {/* Render only ONE modal for the entire feed */}
//       <ShareModal
//         isOpen={!!postToShare}
//         onClose={() => setPostToShare(null)}
//         title={postToShare?.title || ""}
//         text={postToShare?.description || ""}
//         url={postToShare ? `${window.location.origin}/media/${postToShare._id}` : ""}
//       />

//         <LikesModal
//     isOpen={!!likedPost}
//     onClose={() => setLikedPost(false)}
//     title={likedPost?.title}
//     likers={likedPost?.likers || []}     // shape: {id, name, handle, avatar, medium, likedAt, isFollowing}
//     // currentUserId={currentUser?._id}
//     // onToggleFollow={(userId) => {/* call your follow endpoint */}}
//   />

//     </div>
//   );
// }


import { useState, useEffect } from "react";
import { Toaster } from "sonner";
import FeedCard from "./FeedCard";
import { FEED_DATA } from "./FEED_DATA";
import ShareModal from "../../components/models/share.model";
import LikesModal from "../../components/models/like.model";

export default function LandingFeed() {
  const [loading, setLoading] = useState(true);
  
  // Centralized states for modals
  const [postToShare, setPostToShare] = useState(null);
  const [likedPost, setLikedPost] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-10 relative">
      <Toaster position='top-center' richColors theme='system'/>
      {loading
        ? Array(3).fill(0).map((_, i) => <FeedCard key={i} isLoading={true} />)
        : FEED_DATA.map((post) => (
            <FeedCard 
              key={post.id} 
              post={post} 
              onShareClick={() => setPostToShare(post)} 
              onLikeClick={() => setLikedPost(post)} // ✅ FIX 1: Passed the prop down
            />
          ))}

      {/* Share Modal */}
      <ShareModal
        isOpen={!!postToShare}
        onClose={() => setPostToShare(null)}
        title={postToShare?.title || ""}
        text={postToShare?.description || ""}
        url={postToShare ? `${window.location.origin}/media/${postToShare._id}` : ""}
      />
      
      {/* Likes Modal */}
      <LikesModal
        isOpen={!!likedPost}
        onClose={() => setLikedPost(null)} // ✅ FIX 2: Reset to null instead of false
        title={likedPost?.title}
        likers={likedPost?.likers || []} 
      />

    </div>
  );
}