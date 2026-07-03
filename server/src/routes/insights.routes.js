import { Router } from "express";
import { upload } from "../middlewares/upload.middleware.js";
// import { DeepdiveCloudinary } from "../service/cloudinary/deepdive.service.js";
// import { PlaybookCloudinary } from "../service/cloudinary/playbook.service.js";
import * as deepdiveController from '../controller/Insights/deepdive.controller.js'
import * as playbookController from '../controller/Insights/playbook.controller.js'
import authMiddleware from "../middlewares/auth.middleware.js";

const insightsRouter = Router();

insightsRouter.post(
    "/create-playbook",
    upload.fields([
        {name: "coverImage", maxCount: 1},
        {name: "galleryImages", maxCount: 6}
    ]),
    authMiddleware,
    playbookController.createPlaybook
)


insightsRouter.post(
    "/create-deepdive",
    upload.fields([
        {name: "coverImage", maxCount: 1},
        {name: "galleryImages", maxCount: 6}
    ]),
    authMiddleware,
    deepdiveController.createDeepdive
)

export default insightsRouter;