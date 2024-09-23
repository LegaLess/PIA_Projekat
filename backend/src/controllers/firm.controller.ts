import express from 'express'
import FirmM from '../models/firm'

export class FirmController{
    getAllSearch = (req: express.Request, res: express.Response)=>{
        const searchName = req.query.searchName
        const searchAddress = req.query.searchAddress
        if(searchName != "" && searchAddress == ""){
            FirmM.find({name: new RegExp('.*' + searchName + '.*')}).then(firms => {
                res.json(firms)
            }).catch(err => {
                console.log(err)
            })
        } else if(searchAddress != "" && searchName == ""){
            FirmM.find({address: new RegExp('.*' + searchAddress + '.*')}).then(firms => {
                res.json(firms)
            }).catch(err => {
                console.log(err)
            })
        } else if(searchAddress != "" && searchName != ""){
            FirmM.find({name: new RegExp('.*' + searchName + '.*'), address: new RegExp('.*' + searchAddress + '.*')}).then(firms => {
                res.json(firms)
            }).catch(err => {
                console.log(err)
            })
        } else {
            FirmM.find().then(firms => {
                res.json(firms)
            }).catch(err => {
                console.log(err)
            })
        }
    }

    addNew = (req: express.Request, res: express.Response) => {
        new FirmM(req.body).save().then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err);
            
        })
    }

    addComment = (req: express.Request, res: express.Response) => {
        let nameT = req.body.name
        let commentT = req.body.comment

        FirmM.findOneAndUpdate({name: nameT}, {$push: {comments: commentT}}).then(data => {
            res.json(data)
        }).catch(err => {
            console.log(err);
            
        })
    }

    setRating = (req: express.Request, res: express.Response) => {
        let nameT = req.body.name
        let ratingT = req.body.rating

        FirmM.findOneAndUpdate({name: nameT}, {$set: {rating: ratingT}}).then(data => {
            res.json(data)
        }).catch(err => {
            console.log(err);
            
        })
    }
}