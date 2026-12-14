// import { useState, useEffect } from "react";
// import { toast, Toaster } from "sonner";
// import FeedCard from "./FeedCard";
// import ShareModal from "../../components/models/share.model";
// import LikesModal from "../../components/models/like.model";
// import { fetchPostsService } from "../../service/media.service";

// export default function LandingFeed() {
//   const [loading, setLoading] = useState(true);
  
//   // Centralized states for modals
//   const [posts, setPosts] = useState([])
//   const [postToShare, setPostToShare] = useState(null);
//   const [likedPost, setLikedPost] = useState(null);
//   // const [uploads, setUploads]      = useState([]);
//   // const [error,        setError]        = useState(null);

//   // useEffect(() => {
//   //   const timer = setTimeout(() => {
//   //     setLoading(false);
//   //   }, 1500);
//   //   return () => clearTimeout(timer);
//   // }, []);

//   useEffect(() => {
//     const loadFeed = async () => {
//       try {
//         setLoading(true);
//         const feedData = await fetchPostsService();
//         setPosts(feedData || [])
//       } catch (error) {
//         console.error("Failed to fetch posts: ", error)
//         toast.error("Failed to fetch posts. Please try again later! ")
//       }finally{
//         setLoading(false)
//       }
//     }
//     loadFeed();
//   }, [])


//   return (
//     <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-10 relative">
//       <Toaster position='top-center' richColors theme='system'/>

//       {/* 3. Map over the real 'posts' state instead of FEED_DATA */}
//       {loading ? (
//         Array(3).fill(0).map((_, i) => <FeedCard key={i} isLoading={true} />)
//       ) : posts.length > 0 ? (
//         posts.map((post) => (
//           <FeedCard 
//             key={post._id || post.id} // MongoDB uses _id, adjust if using SQL
//             post={post} 
//             onShareClick={() => setPostToShare(post)} 
//             onLikeClick={() => setLikedPost(post)}
//           />
//         ))
//       ) : (
//         <div className="flex justify-center items-center h-40 text-zinc-500 font-Quicksand">
//           No posts available right now.
//         </div>
//       )}

//       {/* Share Modal */}
//       <ShareModal
//         isOpen={!!postToShare}
//         onClose={() => setPostToShare(null)}
//         title={postToShare?.title || ""}
//         text={postToShare?.description || ""}
//         url={postToShare ? `${window.location.origin}/media/${postToShare._id}` : ""}
//       />
      
//       {/* Likes Modal */}
//       <LikesModal
//         isOpen={!!likedPost}
//         onClose={() => setLikedPost(null)} // ✅ FIX 2: Reset to null instead of false
//         title={likedPost?.title}
//         likers={likedPost?.likers || []} 
//       />

//     </div>
//   );
// }



import { useState, useEffect } from "react";
import { toast, Toaster } from "sonner";
import FeedCard from "./FeedCard";
import ShareModal from "../../components/models/share.model";
import LikesModal from "../../components/models/like.model";
import CommentsModal from "../../components/models/model.comment";
import { fetchPostsService } from "../../service/media.service";

export default function LandingFeed() {
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState([]);
  const [postToShare, setPostToShare] = useState(null);
  const [likedPost, setLikedPost] = useState(null);
  const [comment, setComment] = useState(null)
  

  // ❌ REMOVED the setTimeout useEffect that was overriding your real loading state

  useEffect(() => {
    const loadFeed = async () => {
      try {
        setLoading(true);
        const feedData = await fetchPostsService();
        
        // Ensure you are setting the array correctly based on your API response
        // e.g., if your API returns { success: true, data: [...] }
        // you might need: setPosts(feedData.data)
        setPosts(feedData || []); 
        
      } catch (error) {
        console.error("Failed to fetch posts: ", error);
        toast.error("Failed to fetch posts. Please try again later!");
      } finally {
        setLoading(false);
      }
    };
    loadFeed();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-10 relative">
      <Toaster position='top-center' richColors theme='system'/>

      {loading ? (
        Array(3).fill(0).map((_, i) => <FeedCard key={i} isLoading={true} />)
      ) : posts.length > 0 ? (
        posts.map((post) => (
          <FeedCard 
            key={post._id || post.id}
            post={post} 
            onShareClick={() => setPostToShare(post)} 
            onLikeClick={() => setLikedPost(post)}
            onCommentClick={() => setComment(post)}
          />
        ))
      ) : (
        <div className="flex justify-center items-center h-40 text-zinc-500 font-Quicksand">
          No posts available right now.
        </div>
      )}

      <ShareModal
        isOpen={!!postToShare}
        onClose={() => setPostToShare(null)}
        title={postToShare?.title || ""}
        text={postToShare?.description || ""}
        url={postToShare ? `${window.location.origin}/media/${postToShare._id || postToShare.id}` : ""}
      />
      
      <LikesModal
        isOpen={!!likedPost}
        onClose={() => setLikedPost(null)} 
        title={likedPost?.title}
        likers={likedPost?.likers || []} 
      />
      <CommentsModal 
      isOpen={!!comment}
      onClose={() => setComment(null)}
      title={comment?.title}
      comments={comment?.commentors || []}
      onSubmitComment={async (newCommentText) => {
    // 1. Call your API to save the comment here
    // await submitCommentToApi(comment.id, newCommentText);
    
    // 2. Show a toast
    toast.success("Comment added!");
    
    // 3. (Optional) Update your local 'posts' state so the comment appears immediately 
    // without refreshing the page.
  }}
      />
    </div>
  );
}