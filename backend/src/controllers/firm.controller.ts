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
}