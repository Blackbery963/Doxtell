import { Router } from "express";
import { upload } from "../middlewares/upload.middleware.js";
// import { DeepdiveCloudinary } from "../service/cloudinary/deepdive.service.js";
// import { PlaybookCloudinary } from "../service/cloudinary/playbook.service.js";
import * as deepdiveController from '../controller/Insights/deepdive.controller.js'
import * as playbookController from '../controller/Insights/playbook.controller.js'
import authMiddleware from "../middlewares/auth.middleware.js";

const insightsRouter = Router();



// for deeep dive services 

insightsRouter.post(
    "/create-playbook",
    upload.fields([
        {name: "coverImage", maxCount: 1},
        {name: "galleryImages", maxCount: 6}
    ]),
    authMiddleware,
    playbookController.createPlaybook
)


insightsRouter.get(
    '/get-deepdive',
    authMiddleware,
    deepdiveController.getAllDeepdives
)


// for the playbook services 

insightsRouter.post(
    "/create-deepdive",
    upload.fields([
        {name: "coverImage", maxCount: 1},
        {name: "galleryImages", maxCount: 6}
    ]),
    authMiddleware,
    deepdiveController.createDeepdive
)


insightsRouter.get(
    "/get-playbook",
    authMiddleware,
    playbookController.getAllPlaybooks
)



export default insightsRouter;