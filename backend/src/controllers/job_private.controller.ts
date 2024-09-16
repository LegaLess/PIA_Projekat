import express from 'express'
import JobPM from '../models/job_private'
import mongoose from 'mongoose'

export class JobPrivateController{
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

        JobPM.findOne().sort({idJP: -1}).then(job => {
            if(job) {
                if(job.idJP) req.body.idJP = job.idJP + 1
            }

            new JobPM(req.body).save().then(data => {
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
        JobPM.find().sort({idJP: -1}).limit(1).then(job => {
            if(job[0]) res.json(job[0].idJP)
            else res.json(-1)
        })
    }

    getAll = (req: express.Request, res: express.Response) => {
        JobPM.find().then(jobs => {
            res.json(jobs)
        }).catch(err => {
            console.log(err);
        })
    }

    newCommentRating = (req: express.Request, res: express.Response) => {
        let id = req.body._id
        let comm = req.body.comment
        let rat = req.body.rating 



        JobPM.findByIdAndUpdate(id, {$set: {comment: comm, rating: rat}}).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err);
            
        })
    }

    delete = (req: express.Request, res: express.Response) => {
        let id = req.body._id

        JobPM.findByIdAndDelete(id).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err);
            
        })
    }
}