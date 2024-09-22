import mongoose from 'mongoose'

const declineSchema = new mongoose.Schema(
    {   
        declined_by: String,
        job_id: String,
        maintenance_id: String,
        comment: String
    },
    {
        versionKey:false  
    }
);

export default mongoose.model("DeclineModel", declineSchema, "declines")



