// post.service.js
// Make sure to import your access token store wherever it is located
import { accessTokenStore } from "../utils/tokenStore.utils";
const API_URL = import.meta.env.VITE_API_BASE_URL

export const fetchPostsService = async () => {
  const token = accessTokenStore.get();
  
  if (!token || accessTokenStore.isExpired()) {
    throw new Error('Session expired. Please log in again.');
  }
  try {
    const res = await fetch(`${API_URL}/api/post/get-posts`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.message || `Server error: ${res.status}`);
  }

  let data = await res.json();

  // Unwrap envelope
  if (!Array.isArray(data)) {
    if (Array.isArray(data.posts)) data = data.posts;
    else if (Array.isArray(data.data)) data = data.data;
    else throw new Error('Unexpected response shape from server.');
  }

  // Format and return the data
  return data.map((item) => {
    // Ensure media array exists
    const mediaArray = (item.mediaFiles && item.mediaFiles.length > 0) 
      ? item.mediaFiles 
      : [{ url: item.imageUrl || item.url || null, type: 'image' }];

    // Merge all tag arrays
    const mergedTags = [
      ...(item.categoryTags || []), 
      ...(item.styleTags || []), 
      ...(item.generalTags || [])
    ];

    // Determine category based on schema fields
    const firstMediaType = mediaArray[0]?.type || 'image';
    const hasPrice = item.price && item.price > 0;
    
    let category = 'artworks';
    if (item.forSale || hasPrice) {
      category = 'store';
    } else if (firstMediaType === 'video') {
      category = 'videos';
    }

    return {
      id:            item._id,
      category,      
      coverImage:    mediaArray[0]?.url,
      mediaFiles:    mediaArray,
      title:         item.title        || '',
      description:   item.description  || '',
      tags:          mergedTags,
      isVideo:       firstMediaType === 'video',
      // price:         hasPrice ? `${item.currency || 'INR'} ${item.price}` : null,
      price: item.price ? new Intl.NumberFormat('en-IN', 
      { style: 'currency', currency: item.currency || 'INR',}).format(item.price): null,
      stocks: item.stocks || 1,

      // isAwardWinning: item.isAwardWinning || false,
      likesCount:    item.likesCount   || 0,
      viewsCount:    item.viewsCount   || 0,
      commentsCount: item.commentsCount|| 0,
      sharesCount:   item.sharesCount  || 0,
    };
  });
  } catch (error) {
    throw new Error("Internal server error", error.message)
  }};



//for only store items which only for sale which is not just for showcasing in normally 
export const fetchStoreComponents = async () => {

    //fetching access token form module memory 
    const token = accessTokenStore.get()

    //checking the access token 
    if(!token || accessTokenStore.isExpired()){
        throw new Error ("Unauthorized. Please log in again.")
    }

    try {
        const res = await fetch (`${API_URL}/api/post/get-posts`,{
            method: "GET",
            headers: {Authorization: `Bearer ${token}`}
        })

        if(!res.ok){
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || `Server error: ${res.status}`);
        }

        const data = await res.json()

        // Unwrap the data if it's wrapped in envelopes
        
        if (!Array.isArray(data)) {
        if (Array.isArray(data.posts)) data = data.posts;
        else if (Array.isArray(data.data)) data = data.data;
        else throw new Error('Unexpected response shape from server.');
        }

        const storeItems = data.filter(item => item.forSale === true || (item.price && item.price >0))
        const formattedStoreItems = storeItems.map((item) => {
          const mediaArray = (item.mediaFiles && item.mediaFiles.length > 0) 
                ? item.mediaFiles 
                : [{ url: item.imageUrl || item.url || null, type: 'image' }];

            const mergedTags = [
                ...(item.categoryTags || []), 
                ...(item.styleTags || []), 
                ...(item.generalTags || [])
            ];

            return {
                id:            item._id,
                category:      'store', // We already know these are store items
                coverImage:    mediaArray[0]?.url,
                mediaFiles:    mediaArray,
                title:         item.title        || '',
                description:   item.description  || '',
                tags:          mergedTags,
                isVideo:       mediaArray[0]?.type === 'video',
                // price:         item.price ? `${item.currency || 'INR'} ${item.price}` : null,
                price: item.price ? new Intl.NumberFormat('en-IN', 
                { style: 'currency', currency: item.currency || 'INR',}).format(item.price): null, 
                stocks:        item.stocks       || 1,
                // isAwardWinning: item.isAwardWinning || false,
                likesCount:    item.likesCount   || 0,
                viewsCount:    item.viewsCount   || 0,
            }
        })

        return formattedStoreItems;

    } catch (error) {
        throw new Error("Internal server error", error.message
        )
    }

}

