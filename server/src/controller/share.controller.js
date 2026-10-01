import {Media} from '../models/media.model.js'

export const getMediaForShare = async (req, res) => {
    try {
    const mediaForShare = await Media.findById(req.params.id)
    .select("title description mediaFiles")
    .populate("artist", "username name prifileImage")

    if(!mediaForShare){
        return res.status(404).json({
            message: "Artwork not found. Please Try again. "
        })
    }

    return res.status(200).json(mediaForShare)

    } catch (error) {
            return res.status(500).json({
            message: "Failed to fetch media",
            error: error.message
        })
    }
}