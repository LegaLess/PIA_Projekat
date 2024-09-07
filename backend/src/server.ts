import express from 'express';
import cors from 'cors'
import mongoose from 'mongoose'
import userRouter from './routers/user.router';
import path from 'path';
import firmRouter from './routers/firm.router';

const app = express();

app.use(cors())
app.use(express.json())
app.use('/profile-images', express.static(path.join(__dirname.slice(0, __dirname.length-4), 'Data/Profile images')));

mongoose.connect('mongodb://127.0.0.1:27017/VMVB-DB')
const conn = mongoose.connection
conn.once('open', ()=>{
    console.log("DB ok")
})

const router = express.Router()
router.use('/user', userRouter)
router.use('/firm', firmRouter)

app.use("/" ,router)
app.listen(4000, () => console.log(`Express server running on port 4000`));