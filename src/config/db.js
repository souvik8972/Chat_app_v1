import mongoose from "mongoose";
import { ENV } from "./env.js";
export const connnectDB=async()=>{
    try {
        const conn=await mongoose.connect(ENV.MONGO_URL)
        console.log(`MongoDB connected: ${conn.connection.host}`);
        
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);// Exit the process with failure 1 indicates an error
    }
}