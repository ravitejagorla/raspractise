import { model, Schema } from "mongoose";

export const EmpModel = model("employee details", new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: Number, required: true },
    salary: { type: Number, required: true },
    address: { type: String, required: true },
}, { timestamps: true }));