import { connect } from "mongoose";

export const dbConfig = async () => {
    try {
        await connect("mongodb://localhost:27017/rasdb");
        console.log("MongoDB connected successfully");
    } catch (err) {
        throw new Error(`MongoDB connection failed: ${err.message}`);
    } finally { };
};