import { Router } from "express";
import { createEmp, getEmp, getEmpById, updateEmp, patchEmp, deleteEmp } from "../controllers/empControllers.js";

export const empRouter = Router();
empRouter.route("/").get(getEmp).post(createEmp)
empRouter.route("/:id").get(getEmpById).put(updateEmp).patch(patchEmp).delete(deleteEmp)