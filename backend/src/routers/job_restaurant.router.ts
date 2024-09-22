import express from 'express'
import { JobRestaurantController } from '../controllers/job_restaurant.controller';
  
const jobRRouter = express.Router()

const multer = require('multer');
const storage = multer.diskStorage({
    destination: (req: any, file: any, cb:any) => {
        cb(null, 'Data/restaurantGardenLook')
    },
    filename: (req: any, file: any, cb: any) => {
        cb(null, file.originalname)
    }
})

const upload = multer({ storage })

jobRRouter.route("/addNew").post(
    (req,res)=>new JobRestaurantController().addNew(req, res)
)

jobRRouter.route("/saveGardenLook").post(upload.single('look'),
    (req,res)=>new JobRestaurantController().saveGardenLook(req, res)
)

jobRRouter.route("/getMaxId").get(
    (req,res)=>new JobRestaurantController().getMaxId(req, res)
)

jobRRouter.route("/getAll").get(
    (req,res)=>new JobRestaurantController().getAll(req, res)
)

jobRRouter.route("/newCommentRating").post(
    (req,res)=>new JobRestaurantController().newCommentRating(req, res)
)

jobRRouter.route("/delete").post(
    (req,res)=>new JobRestaurantController().delete(req, res)
)

jobRRouter.route("/setMaintenance").post(
    (req,res)=>new JobRestaurantController().setMaintenance(req, res)
)

jobRRouter.route("/accept").post(
    (req,res)=>new JobRestaurantController().accept(req, res)
)

jobRRouter.route("/setFinished").post(
    (req,res)=>new JobRestaurantController().setFinished(req, res)
)

jobRRouter.route("/setFinishedDate").post(
    (req,res)=>new JobRestaurantController().setFinishedDate(req, res)
)

export default jobRRouter;