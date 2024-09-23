import express from 'express';
import cors from 'cors'
import mongoose from 'mongoose'
import userRouter from './routers/user.router';
import path from 'path';
import firmRouter from './routers/firm.router';
import jobPRouter from './routers/job_private.router';
import jobRRouter from './routers/job_restaurant.router';
import maintenanceRouter from './routers/maintenance.router';
import declineRouter from './routers/decline.router';
import declinedUserRouter from './routers/declined_user.router';

const app = express();

app.use(cors())
app.use(express.json())
app.use('/profile-images', express.static(path.join(__dirname.slice(0, __dirname.length-4), 'Data/Profile images')));
app.use('/gallery', express.static(path.join(__dirname.slice(0, __dirname.length-4), 'Data/gallery')));


mongoose.connect('mongodb://127.0.0.1:27017/VMVB-DB')
const conn = mongoose.connection
conn.once('open', ()=>{
    console.log("DB ok")
})

const router = express.Router()
router.use('/user', userRouter)
router.use('/firm', firmRouter)
router.use('/job-private', jobPRouter)
router.use('/job-restaurant', jobRRouter)
router.use('/maintenance', maintenanceRouter)
router.use('/decline', declineRouter)
router.use('/declined-user', declinedUserRouter)




app.use("/" ,router)
app.listen(4000, () => console.log(`Express server running on port 4000`));