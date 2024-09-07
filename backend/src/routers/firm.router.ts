import express from 'express'
import { FirmController } from '../controllers/firm.controller';
  
const firmRouter = express.Router()

firmRouter.route("/getAllSearch").get(
    (req,res)=>new FirmController().getAllSearch(req, res)
)


export default firmRouter;