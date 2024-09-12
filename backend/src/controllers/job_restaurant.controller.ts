import express from 'express'
import JobRM from '../models/job_restaurant'

export class JobRestaurantController{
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

        new JobRM(req.body).save().then(data => {
            res.json(data)
        }).catch(err => {
            console.log(err);
        })
    }
}