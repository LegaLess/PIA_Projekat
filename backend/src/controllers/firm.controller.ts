import express from 'express'
import FirmM from '../models/firm'

export class FirmController{
    getAllSearch = (req: express.Request, res: express.Response)=>{
        const search = req.query.search
        const by = req.query.by
        if(by == "name"){
            FirmM.find({name: new RegExp('.*' + search + '.*')}).then(firms => {
                res.json(firms)
            }).catch(err => {
                console.log(err)
            })
        } else if (by == "address"){
            FirmM.find({address: new RegExp('.*' + search + '.*')}).then(firms => {
                res.json(firms)
            }).catch(err => {
                console.log(err)
            })
        }
    }

}