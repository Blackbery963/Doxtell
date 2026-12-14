
// This automatically imports every .jpeg file in that folder
const imageModules = import.meta.glob('../../../assets/CoverImages/*.jpeg', { 
    eager: true, 
    import: 'default' 
});

// Converts the resulting object into an array of image paths
export const coverImages = Object.values(imageModules);