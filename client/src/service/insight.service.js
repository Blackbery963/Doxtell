import {accessTokenStore} from '../utils/tokenStore.utils.js'

const BASE_URL = import.meta.env.VITE_API_BASE_URL


//for depdive creation service 

export const createDeepdive = async (deepdiveData) => {

    const token = accessTokenStore.get()

    if(!token){
        throw new Error ("Unauthorized. Please login first.")
    };

    try {
        const formData = new FormData()

        if(deepdiveData.title) formData.append("title", deepdiveData.title);
        if(deepdiveData.summary) formData.append("summary", deepdiveData.summary);
        if(deepdiveData.content) formData.append("content", deepdiveData.content)
        if(deepdiveData.readTime) formData.append("readTime", deepdiveData.readTime)

            if(deepdiveData.tags){
                formData.append("tags", JSON.stringify(deepdiveData.tags))
            }

            //handling cover image single
            if(deepdiveData.coverImage){
                formData.append("coverImage", deepdiveData.coverImage)
            }

            //gallery images multiple max 6 min 1 
            if(deepdiveData.galleryImages?.length){
                deepdiveData.galleryImages.forEach((images) => {
                    formData.append("galleryImages", images)
                })
            }

            const res = await fetch (`${BASE_URL}/api/insight/createDeepdive`, {
                method: "POST",
                headers: { 
                    Authorization: `Bearer ${token}`
                },
                body: formData
            })

            const data = await res.json()

            if(!res.ok){
                throw new Error (data.message || "Failed to create deepdive")
            }

            return data
    } catch (error) {
        throw new Error( error.message ||"Deepdive creation failled" );
    }
}


// for playbook creation service

export const createPlaybook = async(playbookData) => {
    const token = accessTokenStore.get()

    if(!token){
        throw new Error ("Unauthorized. Please login first.")
    }

    try {
        const formData = new FormData();

        if(playbookData.mainTitle) formData.append("mainTitle", playbookData.mainTitle)
        if(playbookData.readTime)  formData.append("readTime", playbookData.readTime)

            //handeling the steps for each title and description 
            if(playbookData.steps){
                formData.append("steps", JSON.stringify(playbookData.steps))
            }

            if(playbookData.tags){
                formData.append("tags", JSON.stringify(playbookData.tags))
            }

            if(playbookData.coverImage){
                formData.append("coverImage", playbookData.coverImage)
            }
            if(playbookData.galleryImages?.length){
                playbookData.galleryImages.forEach((image) => {
                    formData.append("galleryImages", image)
                })
            }

            const res = await fetch (`${BASE_URL}/api/insight/createPlaybook`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: formData
            })

            const data = await res.json()

            if(!res.ok){
                throw new Error (data.message || "Failed to create playbook.")
            }
             return data;
    } catch (error) {
        throw new Error ( error.message || "Playbook creation failed")
    }
} 