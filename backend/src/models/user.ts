import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
    {   
        username: String,
        password: String,
        name: String,
        surname: String,
        type: String,
        sex: String,
        address: String,
        contact_number: String,
        email: String,
        pfp_path: String,
        credit_card_number: String,
        blocked: Boolean,
        active: Boolean,
        works_for: String
    },
    {
        versionKey:false  
    }
);

export default mongoose.model("UserModel", userSchema, "users")



