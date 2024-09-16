import mongoose from 'mongoose'

const jobPrivateSchema = new mongoose.Schema(
    {   
        idJP: Number,
        firm: String,
        requested: String,
        schedule_date: String,
        job_date: String,
        garden_size: Number,
        pool_size: Number,
        greenery_size: Number,
        tables_and_chairs_size: Number,
        details: String,
        comment: String,
        services: String,
        finished: Boolean,
        rating: Number,
    },
    {
        versionKey:false  
    }
);

export default mongoose.model("JobsPrivateModel", jobPrivateSchema, "jobs_private")



