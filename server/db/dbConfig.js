import { connect } from "mongoose";

export const dbConfig = async () => {
    try {
        await connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully");
    } catch (err) {
        throw new Error(`MongoDB connection failed: ${err.message}`);
    } finally { };
};