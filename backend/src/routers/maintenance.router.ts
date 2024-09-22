import express from 'express'
import { MaintenanceController } from '../controllers/maintenance.controller';
  
const maintenanceRouter = express.Router()

maintenanceRouter.route("/addNew").post(
    (req,res)=>new MaintenanceController().addNew(req, res)
)

maintenanceRouter.route("/getAll").get(
    (req,res)=>new MaintenanceController().getAll(req, res)
)

maintenanceRouter.route("/accept").post(
    (req,res)=>new MaintenanceController().accept(req, res)
)

maintenanceRouter.route("/getByJobId").post(
    (req,res)=>new MaintenanceController().getByJobId(req, res)
)


export default maintenanceRouter;