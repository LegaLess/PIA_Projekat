import express from 'express'
import JobRM from '../models/job_restaurant'
import mongoose from 'mongoose'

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

        JobRM.findOne().sort({idJR: -1}).then(job => {
            if(job) {
                if(job.idJR) req.body.idJR = job.idJR + 1
            }

            new JobRM(req.body).save().then(data => {
                res.json(data)
            }).catch(err => {
                console.log(err);
            })
        })
    }

    saveGardenLook = (req: express.Request, res: express.Response) => {
        res.json("uspesno")
    }

    getMaxId = (req: express.Request, res: express.Response) => {
        JobRM.find().sort({idJR: -1}).limit(1).then(job => {
            if(job[0]) res.json(job[0].idJR)
            else res.json(-1)
        }).catch(err => {
            console.log(err);
            
        })
    }

    getAll = (req: express.Request, res: express.Response) => {
        JobRM.find().then(jobs => {
            res.json(jobs)
        }).catch(err => {
            console.log(err);
        })
    }

    newCommentRating = (req: express.Request, res: express.Response) => {
        let id = req.body._id
        let comm = req.body.comment
        let rat = req.body.rating       

        JobRM.findByIdAndUpdate(id, {$set: {comment: comm, rating: rat}}).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err);
            
        })
    }

    delete = (req: express.Request, res: express.Response) => {
        let id = req.body._id

        JobRM.findByIdAndDelete(id).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err);
            
        })
    }

    setMaintenance = (req: express.Request, res: express.Response) => {
        let id = req.body._id
        let status = req.body.maintenance



        JobRM.findByIdAndUpdate(id, {$set: {maintenance: status}}).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err);
            
        })
    }

    accept = (req: express.Request, res: express.Response) => {
        let username = req.body.username
        let id = req.body._id

        JobRM.findByIdAndUpdate(id, {$set: {accepted_by: username}}).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err);
            
        })
    }

    setFinished = (req: express.Request, res: express.Response) => {
        let finishedT = req.body.finished
        let id = req.body._id

        JobRM.findByIdAndUpdate(id, {$set: {finished: finishedT}}).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err);
            
        })

    }

    setFinishedDate = (req: express.Request, res: express.Response) => {
        let finished_date = req.body.finished_date
        let _idT = req.body._id        

        JobRM.findByIdAndUpdate(_idT, {$set: {job_finished_date: finished_date}}).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err);
            
        })
    }
}