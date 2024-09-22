import express from 'express'
import DeclineM from '../models/decline'

export class DeclineController{
    addNew = (req: express.Request, res: express.Response) => {
        new DeclineM(req.body).save().then(data => {
            res.json(data)
        }).catch(err => {
            console.log(err);
            
        })
    }

    getAll = (req: express.Request, res: express.Response) => {
        DeclineM.find().then(declines => {
            res.json(declines)
        }).catch(err => {
            console.log(err);
            
        })
    }
}