import mongoose from 'mongoose'

const firmSchema = new mongoose.Schema(
    {   
        name: String,
        address: String,
        location: Object,
        employed: Array,
        rating: Number,
        services: Array,
        phone_number: String,
        comments: Array,
        anual_leave: String
    },
    {
        versionKey:false  
    }
);

export default mongoose.model("FirmModel", firmSchema, "firms")



