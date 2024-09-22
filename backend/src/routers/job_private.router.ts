import express from 'express'
import { JobPrivateController } from '../controllers/job_private.controller';
  
const jobPRouter = express.Router()

const multer = require('multer');
const storage = multer.diskStorage({
    destination: (req: any, file: any, cb:any) => {
        cb(null, 'Data/privateGardenLook')
    },
    filename: (req: any, file: any, cb: any) => {
        cb(null, file.originalname)
    }
})

const upload = multer({ storage })

jobPRouter.route("/addNew").post(
    (req,res)=>new JobPrivateController().addNew(req, res)
)

jobPRouter.route("/saveGardenLook").post(upload.single('look'),
    (req,res)=>new JobPrivateController().saveGardenLook(req, res)
)

jobPRouter.route("/getMaxId").get(
    (req,res)=>new JobPrivateController().getMaxId(req, res)
)

jobPRouter.route("/getAll").get(
    (req,res)=>new JobPrivateController().getAll(req, res)
)

jobPRouter.route("/newCommentRating").post(
    (req,res)=>new JobPrivateController().newCommentRating(req, res)
)

jobPRouter.route("/delete").post(
    (req,res)=>new JobPrivateController().delete(req, res)
)

jobPRouter.route("/setMaintenance").post(
    (req,res)=>new JobPrivateController().setMaintenance(req, res)
)

jobPRouter.route("/accept").post(
    (req,res)=>new JobPrivateController().accept(req, res)
)

jobPRouter.route("/setFinished").post(
    (req,res)=>new JobPrivateController().setFinished(req, res)
)

jobPRouter.route("/setFinishedDate").post(
    (req,res)=>new JobPrivateController().setFinishedDate(req, res)
)

export default jobPRouter;