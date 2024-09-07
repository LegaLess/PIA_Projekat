import mongoose from 'mongoose'

const firmSchema = new mongoose.Schema(
    {   
        name: String,
        address: String,
        employed: Array,
        rating: Number
    },
    {
        versionKey:false  
    }
);

export default mongoose.model("FirmModel", firmSchema, "firms")



