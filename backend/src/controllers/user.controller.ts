import express from 'express'
import UserM from '../models/user'
import RegPendingM from '../models/pending_registration'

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

    register = (req: express.Request, res: express.Response) => {
        let usernameT = req.body.username
        let passwordT = req.body.password
        let nameT = req.body.name
        let surnameT = req.body.surname
        let typeT = req.body.type
        let sexT = req.body.sex
        let addressT = req.body.address
        let contact_numberT = req.body.contact_number
        let emailT = req.body.email
        let pfp_pathT = req.body.pfp_path
        let credit_card_numberT = req.body.credit_card_number

        RegPendingM.insertMany({username: usernameT, password: passwordT, name: nameT, surname: surnameT,
            type: typeT, sex: sexT, address: addressT, contact_number: contact_numberT, email: emailT, pfp_path: pfp_pathT,
            credit_card_number: credit_card_numberT
        }).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err)
        })
    }

    profileImageUpload = (req: express.Request, res: express.Response) => {
        console.log('uspesno')
    }
}