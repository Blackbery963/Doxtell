import {Playbook} from '../../models/playbook.model.js'
import {PlaybookCloudinary} from '../../service/cloudinary/playbook.service.js' 


export const createPlaybook = async (req, res) => {
    try {
        const userId = req.user?._id;
        if(!userId){
            return res.status(401).json({
                message: "Unauthorized. Please login first."
            })
        }

        const {
            mainTitle,
            readTime,
        } = req.body

        const trimmedTitle = mainTitle.trim()

        if(!trimmedTitle){
            return res.status(400).json({
                success: false,
                message: "Main title is required "
            })
        }

        //Read time validation 
        // const parsedReadTime = Number(readTime)

        // if(isNaN(parsedReadTime)  || parsedReadTime <= 0){
        //     return res.status(400).json({
        //         success: false,
        //         message: "Read time must be a valid number "
        //     })
        // }

        //Parse steps and it's title and description 

        let steps = [];

        try{
            steps = req.body.steps ? JSON.parse(req.body.steps) : []

            if(!Array.isArray(steps)){
               return res.status(400).json({
                succcess: false,
                message: "Steps must be a valid array "
               })
            }
        }catch (error){
            return res.status(400).json({
                message: "Invalid array format"
            })
        }

        // Validate every title and description of steps 
        for( const step of steps) {
            if (!step.title.trim() || !step.description.trim()) {
                return res.status(400).json({ 
                    message: "Every step must have a title and description "
                })
            }

            if ( typeof step.title !== "string" || typeof step.description !== "string") {
                return res.status(400).json({
                    message: " Step title and description must be a valid string"
                })
            }

            step.title = step.title.trim()
            step.description = step.description.trim()
        }

        // for calculating total number of steps 
        const totalSteps = steps.length;

        // Parse tags 
        let tags = [];

        try{
            tags = req.body.tags ? JSON.parse(req.body.tags) : []

            if(!Array.isArray(tags)){
                tags =  [];
            }
        }catch{

            tags = []
        }


        const files = req.files

        // cover image validation 
        if(!files?.coverImage?.length){
            return res.status(400).json({
                succcess: false,
                message: "Cover image is required"
            })
        }

        const galleryFiles = files.galleryImages || []

        // gallery image validation 
        if(galleryFiles.length > 6 ) {
            return res.status(400).json({
                success: false,
                message:"Maximum 6 gallery images are allowed "
            })
        }


        let uploadCover = {url: "", fileKey: ""};
        let uploadGallery = []


        try {
            const coverFile = files.coverImage[0]
            const coverResult = await PlaybookCloudinary(coverFile.path, "/Playbook")

            uploadCover ={
                url: coverResult.secure_url,
                fileKey: coverResult.public_id
            }


            if(galleryFiles.length > 0){
                const galleryResult = await Promise.all(
                    galleryFiles.map(file => PlaybookCloudinary(file.path, "/Playbook"))
                )

                uploadGallery = galleryResult.map( result => ({
                    url: result.secure_url,
                    fileKey: result.public_id
                }))
            }

        } catch (error) {
             console.error("Cloudinary Upload Error:", error);
            return res.status(500).json({ 
                success: false,
                message: "Failed to upload images to Cloudinary",
                details: error.message 
            });
        }

        // const coverFile  = files.coverImage[0];
        // const galleryFiles = files.galleryImages || []
        

        // //-------------------
        // // Upload Cover Image
        // //-------------------


        // const coverResult = await PlaybookCloudinary(
        //     coverFile.path,
        //     "/Playbook"
        // );

        // const uploadCover = {
        //     url: coverResult,
        //     fileKey: coverResult.public_id || ""
        // }


        // //-----------------
        // //Upload gallery images
        // //-----------------

        // let uploadGallery = [];

        // if(galleryFiles.length > 0){
        //     const galleryResults = await Promise.all(
        //         galleryFiles.map(file => 
        //         PlaybookCloudinary(file.path, "/Playbook"))
        //     );

        //     uploadGallery = galleryResults.map(result => ({
        //         url: result,
        //         fileKey: result.public_id || ""
        //     }))
        // }

        // console.log("CLOUDINARY RESULT:", coverResult);
        // console.log("WHAT IM SAVING:", uploadCover);


        // console.log("GALLERY RESULTS:", galleryResults)
        // console.log("WHAT IM SAVING:", uploadGallery)


        const newPlaybook = await Playbook.create(
            {
                author: userId,
                mainTitle,
                steps,
                tags,
                readTime,
                totalSteps,
                coverImage: uploadCover,
                galleryImages: uploadGallery
            }
        )

        await newPlaybook.populate(
            "author",
            "username name profileImage"
        )

        return res.status(201).json({
            succcess: true,
            message: " Playbook created successfully ",
            data: newPlaybook
        })
    } catch (error) {
        
        console.error("Create Playbook error", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error ",
            error: error.message
        })
    }
}




export const getAllPlaybooks = async (req, res) => {
    try {
        const userId = req.user?._id;

        if(!userId){
            throw new Error("Unauthorized. Please login first ")
        }

        const playbook = await Playbook.find({author: userId}).sort({createdAt: -1}).populate("author", "username name profileImage")
        res.json(playbook)

    } catch (error) {
        console.error("Error in getAllPlaybooks:", error);
        
        res.status(500).json({
            message: "Failed to fetch playbooks",
            error: error.message
        })
    }
}