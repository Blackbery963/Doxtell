
export const validateDeepDive = ({title,contributors,mainContent,coverImage, galleryImage}) => {

    if (!title.trim())
        return "Title is required.";

    if (!contributors.trim())
        return "Summary is required.";

    if (!mainContent.trim())
        return "Content is required.";

    if (!coverImage)
        return "Cover image is required.";
    
    if(!galleryImage.length === 0)
        return "At least one gallery image is required"
    return null;
};


export const validatePlaybook = ({title,steps,coverImage, galleryImage}) => {

    if (!title.trim())
        return "Main title is required.";

    if (steps.length === 0)
        return "At least one step is required.";

    for (const step of steps) {

        if (!step.title.trim())
            return "Every step must have a title.";

        if (!step.content.trim())
            return "Every step must have a description.";
    }

    if (!coverImage)
        return "Cover image is required.";

    if(!galleryImage.length === 0)
        return "At least one gallery image is required"
    return null;
}