import express from 'express'
import MainM from '../models/maintenance'
import mongoose from 'mongoose'

export class MaintenanceController{
    addNew = (req: express.Request, res: express.Response)=>{
        // let sch_date = req.body.schedule_date
        // let j_date = req.body.job_date
        // let garden = req.body.garden_size
        // let pool = req.body.pool_size
        // let greenery = req.body.greenery_size
        // let tac = req.body.tables_and_chairs_size
        // let det = req.body.details
        // let serv = req.body.services
        // let fin = req.body.finished
        // let rat = req.body.rating

        new MainM(req.body).save().then(data => {
            res.json(data)
        }).catch(err => {
            console.log(err);
        })
    }

    getAll = (req: express.Request, res: express.Response) => {
        MainM.find().then(data => {
            res.json(data)
        }).catch(err => {
            console.log(err);
            
        })
    }

    accept = (req: express.Request, res: express.Response) => {
        let _idT = req.body._id
        let planned_finishT = req.body.planned_finish
        let accepted_byT = req.body.accepted_by

        MainM.findByIdAndUpdate(_idT, {$set: {planned_finish: planned_finishT, accepted_by: accepted_byT}}).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err);
            
        })

    }

    getByJobId = (req: express.Request, res: express.Response) => {
        let job_idT = req.body.job_id

        MainM.findOne({job_id: job_idT}).then(main => {
            res.json(main)
        }).catch(err => {
            console.log(err);
            
        })
    }
}