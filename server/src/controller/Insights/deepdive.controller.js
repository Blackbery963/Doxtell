import { Deepdive } from "../../models/deepdive.model.js";
import { DeepdiveCloudinary } from "../../service/cloudinary/deepdive.service.js";

export const createDeepdive = async (req, res) => {
    try {
        const userId = req.user?._id;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized. Please login first."
            });
        }

        const {
            title,
            summary,
            content,
            readTime
        } = req.body;

        // Required fields
        if (!title || !summary || !content) {
            return res.status(400).json({
                success: false,
                message: "Title, summary and content are required."
            });
        }

        // Parse Tags
        let tags = [];

        try {
            tags = req.body.tags ? JSON.parse(req.body.tags) : [];

            if (!Array.isArray(tags)) {
                tags = [];
            }

        } catch {
            tags = [];
        }


        // // Cover Image Validation
        // if (!files?.coverImage?.length) {
        //     return res.status(400).json({
        //         success: false,
        //         message: "Cover image is required."
        //     });
        // }

        // const coverFile = files.coverImage[0];
        // const galleryFiles = files.galleryImages || [];

        // if (galleryFiles.length > 6) {
        //     return res.status(400).json({
        //         success: false,
        //         message: "Maximum 6 gallery images are allowed."
        //     });
        // }

        // // -------------------------
        // // Upload Cover Image
        // // -------------------------

        // const coverResult = await DeepdiveCloudinary(
        //     coverFile.path,
        //     "/Deepdive"
        // );

        // const uploadCover = {
        //     url: coverResult,
        //     fileKey: coverResult.public_id || ""
        // };

        // // -------------------------
        // // Upload Gallery Images
        // // -------------------------

        // let uploadGallery = [];

        // if (galleryFiles.length > 0) {

        //     const galleryResults = await Promise.all(
        //         galleryFiles.map(file =>
        //             DeepdiveCloudinary(file.path, "/Deepdive")
        //         )
        //     );

        //     uploadGallery = galleryResults.map(result => ({
        //         url: result,
        //         fileKey: result.public_id ||  ""
        //     }));
        // }

        const files = req.files;

        if (!files.coverImage.length === 0 ){
            return res.status(400).json({
                success: false,
                message: "Cover image is required"
            })
        }

        const galleryFiles = files.galleryImages || [];

        if(galleryFiles?.length > 6){
           return res.status(400).json({
                success: false,
                message: "Maximum 6 gallery images are allowed"
            })
        }

        let uploadCover = {url: "", fileKey: ""}
        let uploadGallery = []


        try {
            const coverFile = files.coverImage[0];
            const coverResult = await DeepdiveCloudinary(coverFile.path, "/Deepdive")

            uploadCover ={
                url: coverResult.secure_url,
                fileKey: coverResult.public_id
            }


            if (galleryFiles.length > 0){
                const galleryResult = await Promise.all(
                    galleryFiles.map( file => DeepdiveCloudinary(file.path, "/Deepdive"))
                )

                uploadGallery = galleryResult.map(
                 result => ({
                    url: result.secure_url,
                    fileKey: result.public_id
                 })   
                )
            }
        } catch (error) {
            console.error("Cloudinary Upload Error:", error);
            return res.status(500).json({ 
                success: false,
                message: "Failed to upload images to Cloudinary",
                details: error.message 
            });
        }


        // console.log("CLOUDINARY RESULT:", coverResult);
        console.log("WHAT IM SAVING:", uploadCover);


        // -------------------------
        // Create Deepdive
        // -------------------------

        const newDeepdive = await Deepdive.create({
            author: userId,
            title,
            summary,
            content,
            tags,
            readTime,
            coverImage: uploadCover,
            galleryImages: uploadGallery
        });

        await newDeepdive.populate(
            "author",
            "username name profileImage"
        );

        return res.status(201).json({
            success: true,
            message: "Deepdive created successfully.",
            data: newDeepdive
        });

    } catch (error) {

        console.error("Create Deepdive Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error.",
            error: error.message
        });
    }
};



export const getAllDeepdives = async (req, res) => {
    try {
        
        const userId = req.user?._id;

    if(!userId){
        throw new Error("Unauthorized. Please login first.")
    }

    
    const deepdive = await Deepdive.find({author: userId}).sort({createdAt: -1}).populate("author", "username name profileimage");
    res.json(deepdive)

    } catch (error) {
       console.error("Error in getAllDeepdives:", error);
       return res.status(500).json({
            message: "Failed to fetch deepdives",
            error: error.message
        })
    }
    
}


