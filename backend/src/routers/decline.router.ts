import express from 'express'
import { DeclineController } from '../controllers/decline.controller';
  
const declineRouter = express.Router()

declineRouter.route("/addNew").post(
    (req,res)=>new DeclineController().addNew(req, res)
)

declineRouter.route("/getAll").get(
    (req,res)=>new DeclineController().getAll(req, res)
)


export default declineRouter;