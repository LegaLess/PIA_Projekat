import express from 'express'
import { UserController } from '../controllers/user.controller'

const multer = require('multer');
const storage = multer.diskStorage({
    destination: (req: any, file: any, cb:any) => {
      cb(null, 'Data/Profile\ images')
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

export default userRouter;