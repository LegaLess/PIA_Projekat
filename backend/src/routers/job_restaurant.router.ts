import express from 'express'
import { JobRestaurantController } from '../controllers/job_restaurant.controller';
  
const jobRRouter = express.Router()

jobRRouter.route("/addNew").post(
    (req,res)=>new JobRestaurantController().addNew(req, res)
)


export default jobRRouter;