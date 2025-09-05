import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.MONGODB_URL)
        console.log(`MongoDB connected: ${connect.connection.host}`);
    } catch (error) {
        console.error("Error in DB connection", error);
    }
}

export default connectDB;