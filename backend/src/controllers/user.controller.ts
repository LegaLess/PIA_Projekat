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
        let declinedT = false

        RegPendingM.insertMany({username: usernameT, password: passwordT, name: nameT, surname: surnameT,
            type: typeT, sex: sexT, address: addressT, contact_number: contact_numberT, email: emailT, pfp_path: pfp_pathT,
            credit_card_number: credit_card_numberT, declined: declinedT
        }).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err)
        })
    }

    profileImageUpload = (req: express.Request, res: express.Response) => {
        res.json("uspesno")
    }

    gardenImageUpload = (req: express.Request, res: express.Response) => {
        res.json("uspesno")
    }

    changeName = (req: express.Request, res: express.Response) => {
        let usernameT = req.body.username
        let nameT = req.body.name

        UserM.updateOne({username: usernameT}, {name: nameT}).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err)
        })
    }

    changeSurname = (req: express.Request, res: express.Response) => {
        let usernameT = req.body.username
        let surnameT = req.body.surname

        UserM.updateOne({username: usernameT}, {surname: surnameT}).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err)
        })
    }
    
    changeAddress = (req: express.Request, res: express.Response) => {
        let usernameT = req.body.username
        let addressT = req.body.address

        UserM.updateOne({username: usernameT}, {address: addressT}).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err)
        })
    }

    changeEmail = (req: express.Request, res: express.Response) => {
        let usernameT = req.body.username
        let emailT = req.body.email

        UserM.updateOne({username: usernameT}, {email: emailT}).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err)
        })
    }

    changeContact = (req: express.Request, res: express.Response) => {
        let usernameT = req.body.username
        let contactT = req.body.contact_number

        UserM.updateOne({username: usernameT}, {contact_number: contactT}).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err)
        })
    }

    changeCreditCard = (req: express.Request, res: express.Response) => {
        let usernameT = req.body.username
        let ccn = req.body.credit_card_number

        UserM.updateOne({username: usernameT}, {credit_card_number: ccn}).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err)
        })
    }

    changePfpPath = (req: express.Request, res: express.Response) => {
        let usernameT = req.body.username;
        let pfp_pathT = req.body.pfp_path;

        UserM.updateOne({username: usernameT}, {pfp_path: pfp_pathT}).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err)
        })
    }

    changePassword = (req: express.Request, res: express.Response) => {
        let usernameT = req.body.username;
        let passwordT = req.body.new_pass

        UserM.updateOne({username: usernameT}, {password: passwordT}).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err)
        })
    }

    setBlocked = (req: express.Request, res: express.Response) => {
        
        let usernameT = req.body.username
        let blockedT = req.body.blocked

        UserM.updateOne({username: usernameT}, {blocked: blockedT}).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err);
            
        })
    
    }

    getAll = (req: express.Request, res: express.Response) => {
        UserM.find().then(data => {
            res.json(data)
        }).catch(err => {
            console.log(err);
            
        })
    }

    setActive = (req: express.Request, res: express.Response) => {
        let usernameT = req.body.username
        let activeT = req.body.active

        UserM.findOneAndUpdate({username: usernameT}, {$set: {active: activeT}}).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err);
            
        })
    }

    getAllPendingRegs = (req: express.Request, res: express.Response) => {
        RegPendingM.find().then(data => {
            res.json(data)
        }).catch(err => {
            console.log(err);
            
        })
    }

    addNewUser = (req: express.Request, res: express.Response) => {
        new UserM(req.body).save().then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err);
            
        })
    }

    deletePendingReg = (req: express.Request, res: express.Response) => {
        let _idT = req.body._id

        RegPendingM.findByIdAndDelete(_idT).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err);
            
        })
    }

    setWorksFor = (req: express.Request, res: express.Response) => {
        let usernameT = req.body.username
        let works_forT = req.body.works_for

        UserM.findOneAndUpdate({username: usernameT}, {$set: {works_for: works_forT}}).then(code => {
            res.json(code)
        }).catch(err => {
            console.log(err);
            
        })
    }

    getUserByUsername = (req: express.Request, res: express.Response) => {
        let usernameT = req.body.username

        UserM.findOne({username: usernameT}).then(usr => {
            res.json(usr)
        }).catch(err => {
            console.log(err);
            
        })
    
    }
}