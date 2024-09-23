import mongoose from 'mongoose'

const declinedUserSchema = new mongoose.Schema(
    {   
        username: String,
        email: String
    },
    {
        versionKey:false  
    }
);

export default mongoose.model("DeclinedUserModel", declinedUserSchema, "declined_users")



