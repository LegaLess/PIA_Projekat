import mongoose from 'mongoose'

const maintenanceSchema = new mongoose.Schema(
    {   
        firm: String,
        request_date: String,
        requested_by: String,
        job_id: String,
        job_type: String,
        planned_finish: String,
        accepted_by: String

    },
    {
        versionKey:false  
    }
);

export default mongoose.model("MaintenanceModel", maintenanceSchema, "maintenance_requests")



