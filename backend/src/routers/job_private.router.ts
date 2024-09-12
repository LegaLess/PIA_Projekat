import express from 'express'
import { JobPrivateController } from '../controllers/job_private.controller';
  
const jobPRouter = express.Router()

jobPRouter.route("/addNew").post(
    (req,res)=>new JobPrivateController().addNew(req, res)
)


export default jobPRouter;