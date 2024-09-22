import express from 'express'
import { UserController } from '../controllers/user.controller'

const multer = require('multer');
const storage = multer.diskStorage({
    destination: (req: any, file: any, cb:any) => {              
        if(file.fieldname == "garden_image"){
            cb(null, 'Data/gallery')
        } else {
            cb(null, 'Data/Profile\ images')
        }
    },
    filename: (req: any, file: any, cb: any) => {
        cb(null, file.originalname)
    }
})
  
const upload = multer({ storage })
const userRouter = express.Router()

userRouter.route("/login").post(
    (req,res)=>new UserController().login(req,res)
)

userRouter.route("/register").post(
    (req,res)=>new UserController().register(req,res)
)

userRouter.route("/pfpUpload").post(upload.single('image'),
    (req,res)=>new UserController().profileImageUpload(req,res)
)

userRouter.route("/gardenImageUpload").post(upload.single('garden_image'),
    (req,res)=>new UserController().gardenImageUpload(req,res)
)

userRouter.route("/changeName").post(
    (req,res)=>new UserController().changeName(req,res)
)

userRouter.route("/changeSurname").post(
    (req,res)=>new UserController().changeSurname(req,res)
)

userRouter.route("/changeAddress").post(
    (req,res)=>new UserController().changeAddress(req,res)
)

userRouter.route("/changeEmail").post(
    (req,res)=>new UserController().changeEmail(req,res)
)

userRouter.route("/changeContactNumber").post(
    (req,res)=>new UserController().changeContact(req,res)
)

userRouter.route("/changeCCN").post(
    (req,res)=>new UserController().changeCreditCard(req,res)
)

userRouter.route("/changePfp_path").post(
    (req,res)=>new UserController().changePfpPath(req,res)
)

userRouter.route("/changePassword").post(
    (req,res)=>new UserController().changePassword(req,res)
)

userRouter.route("/setBlocked").post(
    (req,res)=>new UserController().setBlocked(req,res)
)


export default userRouter;