// import { Schema } from "mongoose";
import mongoose, {Schema} from "mongoose";

const deepdiveSchema  = new Schema({
    title:{
        type: String,
        maxLength: [250, "Title should not exceed 250 characters"],
        required: true,
        trim: true,
        index: true
    },

    author:{
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    summary:{
        type:String,
        required: true,
        trim: true,
        maxLength: 250
    },

    content:{
        type: String,
        required: true,
        trim: true
    },

    readTime:{
        type: String,
        required: true,
        trim: true
    },

    tags: [
        {
            type: String,
            lopwercase: true,
            trim: true
        }
    ],

    likeCount:{
        type: Number,
        default: 0
    },

    viewCount:{
        type: Number,
        default:0
    },

    coverImage: {
        url: { type: String, default: "" },
        fileKey: { type: String, default: "" }
    },

    galleryImages: {
        type:[
            {
            url: {type: String, default: ""},
            fileKey:{type: String, default: ""},
            }
        ],
        validate: [arrayLimit, '{PATH} exceeds the limit of 6 images']
    },
    
    status: {
        type: String,
        default: "published"
    },

    isDeleted:{
        type: Boolean,
        default: false
    }
},{timestamps: true})


function arrayLimit(val){
    return val.length <= 6
}

//=============== ADVANCED INDEXES =======================
deepdiveSchema.index(
    { title: "text", tags: "text",content: "text",},
    {weights: {title: 5, tags: 3, content: 1}}
)

deepdiveSchema.index(
    {author: 1, createdAt: -1},
    {partialFilterExpression: {status: "published", isDeleted: false}}
)

deepdiveSchema.index(
    {tags: 1},
    {partialFilterExpression: {status: "published", isDeleted: false}}
)


export const Deepdive = mongoose.model("Deepdive", deepdiveSchema)