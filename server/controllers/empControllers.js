import { EmpModel } from "../models/empModels.js";

export const createEmp = async (req, res) => {
    try {
        const emp = await EmpModel.create(req.body);
        if (!emp) return res.status(400).json({ status: "fail", message: "Employee creation failed" });
        res.status(201).json({ status: "success", data: emp });
    } catch (error) {
        res.status(400).json({ status: "fail", message: error.message });
    }
}

export const getEmp = async (_, res) => {
    try {
        const emp = await EmpModel.find({
            /*
            *   $or: [
            *       { name: { $regex: "ravi", $options: "i" } },
            *       { email: { $regex: "ravi", $options: "i" } }
            *   ]
            */
        });
        res.status(200).json({ status: "success", data: emp });
    } catch (error) {
        res.status(404).json({ status: "fail", message: error.message });
    }
};

export const getEmpById = async (req, res) => {
    try {
        const emp = await EmpModel.findById(req.params.id);
        if (!emp) return res.status(404).json({ status: "fail", message: "Employee not found" });
        res.status(200).json({ status: "success", data: emp });
    } catch (error) {
        res.status(400).json({ status: "fail", message: error.message });
    }
};

export const updateEmp = async (req, res) => {
    try {
        const emp = await EmpModel.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after', runValidators: true });
        if (!emp) return res.status(404).json({ status: "fail", message: "Employee not found" });
        res.status(200).json({ status: "success", data: emp });
    } catch (error) {
        res.status(400).json({ status: "fail", message: error.message });
    }
};

export const patchEmp = async (req, res) => {
    try {
        const emp = await EmpModel.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after', runValidators: true });
        if (!emp) return res.status(404).json({ status: "fail", message: "Employee not found" });
        res.status(200).json({ status: "success", data: emp });
    } catch (error) {
        res.status(400).json({ status: "fail", message: error.message });
    }
};

export const deleteEmp = async (req, res) => {
    try {
        const emp = await EmpModel.findByIdAndDelete(req.params.id);
        if (!emp) return res.status(404).json({ status: "fail", message: "Employee not found" });
        res.status(204).json({ status: "success", data: null });
    } catch (error) {
        res.status(400).json({ status: "fail", message: error.message });
    }
};