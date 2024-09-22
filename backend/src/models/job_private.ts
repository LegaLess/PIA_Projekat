import mongoose from 'mongoose'

const jobPrivateSchema = new mongoose.Schema(
    {   
        idJP: Number,
        firm: String,
        accepted_by: String,
        requested: String,
        schedule_date: String,
        job_date: String,
        job_finished_date: String,
        garden_size: Number,
        pool_size: Number,
        greenery_size: Number,
        tables_and_chairs_size: Number,
        details: String,
        comment: String,
        services: String,
        finished: Boolean,
        maintenance: Boolean,
        rating: Number,
    },
    {
        versionKey:false  
    }
);

export default mongoose.model("JobsPrivateModel", jobPrivateSchema, "jobs_private")



