import express from 'express'
import { FirmController } from '../controllers/firm.controller';
  
const firmRouter = express.Router()

firmRouter.route("/getAllSearch").get(
    (req,res)=>new FirmController().getAllSearch(req, res)
)

firmRouter.route("/addNew").post(
    (req,res)=>new FirmController().addNew(req, res)
)

firmRouter.route("/addComment").post(
    (req,res)=>new FirmController().addComment(req, res)
)

firmRouter.route("/setRating").post(
    (req,res)=>new FirmController().setRating(req, res)
)


export default firmRouter;