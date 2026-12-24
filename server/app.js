import cors from 'cors';
import dotenv from "dotenv";
import express from 'express';
import { dbConfig } from "./db/dbConfig.js";
import { empRouter } from "./routing/empRouting.js";

dotenv.config();

export const app = express();
await dbConfig();
app.use(cors())
const customMiddleware = (req, _, next) => {
    console.log(req.method, req.url);
    next();
};
app.use(customMiddleware);
app.use(express.json());
app.use("/emp", empRouter);
app.use((_, res) => res.status(404).send('Page Not Found'));