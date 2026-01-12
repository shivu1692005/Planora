import mongoose, { connect } from "mongoose";
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
    try {
        const res = await mongoose.connect(process.env.MONGO_URL);
        if(res){
            console.log("✅ Database Connect SuccessFully");
        }
        else{
            console.log("❌ Failed to Connect Database");
        }
    } catch (error) {
        console.log("❌ Error while Connecting to Database");
        console.log("Error : ",error.message);
        process.exit(1);
    }
}

export default connectDB;
