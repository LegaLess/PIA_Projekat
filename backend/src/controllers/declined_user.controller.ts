import express from 'express'
import DeclinedUserM from '../models/declined_user'

export class DeclinedUserController{
    addNew = (req: express.Request, res: express.Response) => {
        new DeclinedUserM(req.body).save().then(data => {
            res.json(data)
        }).catch(err => {
            console.log(err);
            
        })
    }

    getAll = (req: express.Request, res: express.Response) => {
        DeclinedUserM.find().then(data => {
            res.json(data)
        }).catch(err => {
            console.log(err);
            
        })
    }
}