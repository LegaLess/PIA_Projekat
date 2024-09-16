import mongoose from 'mongoose'

const jobRestaurantSchema = new mongoose.Schema(
    {  
        idJR: Number,
        firm: String,
        requested: String,
        schedule_date: String,
        job_date: String,
        garden_size: Number,
        fountain_size: Number,
        greenery_size: Number,
        tables: Number,
        chairs: Number,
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

export default mongoose.model("JobsRestaurantModel", jobRestaurantSchema, "jobs_restaurant")



