import mongoose, {Schema} from "mongoose";

const playbookSchema = new Schema ({

    mainTitle: {
        type: String,
        maxLength: [200, "Title cannot exceed 200 charactors"] ,
        required: true,
        trim: true,
        index: true
    },

    totalSteps :{
        type: Number,
        default: 1
    },

    author: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    steps:[
        {
            title:{
                type: String,
                trim: true,
                required: true
            },
            description: {
                type: String,
                trim: true,
                required: true
            }
        }
    ],

    readTime: {
        type: String,
        required: true
    },

    tags: [
        {
        type: String,
        lopwercase: true,
        trim: true
        }
    ],

    
    coverImage:{
        url:{type: String, default: ""},
        fileKey:{type: String, default: ""}
    },

    galleryImages: {
        type:[
            {
            url:{type: String, default: ""},
            fileKey:{type: String, default:""},
            }
        ],
        validate: [arrayLimit, '{PATH} exceeds the limit of 6 images ']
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


function arrayLimit(val) {
    return val.length <= 6
}

//===================== ADVANCHED INDEXING ========================


playbookSchema.index(
    {mainTitle: "text", tags: "text"},
    { partialFilterExpression: {mainTitle: 3, tags: 1}}
)


playbookSchema.index(
    {author: 1, createdAt: -1},
    {partialFilterExpression: {status: "published", isDeleted: false}}
)


export const  Playbook = mongoose.model("Playbook", playbookSchema)