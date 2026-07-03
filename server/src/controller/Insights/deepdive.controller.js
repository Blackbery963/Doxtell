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

        // Read Time Validation
        const parsedReadTime = Number(readTime);

        if (isNaN(parsedReadTime) || parsedReadTime <= 0) {
            return res.status(400).json({
                success: false,
                message: "Read time must be a valid number."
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

        const files = req.files;

        // Cover Image Validation
        if (!files?.coverImage?.length) {
            return res.status(400).json({
                success: false,
                message: "Cover image is required."
            });
        }

        const coverFile = files.coverImage[0];
        const galleryFiles = files.galleryImages || [];

        if (galleryFiles.length > 6) {
            return res.status(400).json({
                success: false,
                message: "Maximum 6 gallery images are allowed."
            });
        }

        // -------------------------
        // Upload Cover Image
        // -------------------------

        const coverResult = await DeepdiveCloudinary(
            coverFile.path,
            "/Deepdive"
        );

        const uploadCover = {
            url: coverResult.secure_url,
            fileKey: coverResult.public_id
        };

        // -------------------------
        // Upload Gallery Images
        // -------------------------

        let uploadGallery = [];

        if (galleryFiles.length > 0) {

            const galleryResults = await Promise.all(
                galleryFiles.map(file =>
                    DeepdiveCloudinary(file.path, "/Deepdive")
                )
            );

            uploadGallery = galleryResults.map(result => ({
                url: result.secure_url,
                fileKey: result.public_id
            }));
        }

        // -------------------------
        // Create Deepdive
        // -------------------------

        const newDeepdive = await Deepdive.create({
            author: userId,
            title,
            summary,
            content,
            tags,
            readTime: parsedReadTime,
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