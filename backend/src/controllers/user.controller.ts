import express from 'express'
import UserM from '../models/user'

export class UserController{
    login = (req: express.Request, res: express.Response)=>{
       let usernameT = req.body.username
       let passwordT = req.body.password
       UserM.findOne({username: usernameT, password: passwordT}).then(usr => {
        res.json(usr)
       }).catch(err => {
        console.log(err)
       })
    }
}