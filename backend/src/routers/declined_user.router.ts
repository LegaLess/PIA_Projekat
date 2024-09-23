import express from 'express'
import { DeclinedUserController } from '../controllers/declined_user.controller';
  
const declinedUserRouter = express.Router()

declinedUserRouter.route("/addNew").post(
    (req,res)=>new DeclinedUserController().addNew(req, res)
)

declinedUserRouter.route("/getAll").get(
    (req,res)=>new DeclinedUserController().getAll(req, res)
)

export default declinedUserRouter;