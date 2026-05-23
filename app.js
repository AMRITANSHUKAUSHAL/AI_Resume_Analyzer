import express from "express";
import cors from "cors";
import resumeRoute from "./routes/resumeRoute.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/resume",resumeRoute);


export default app;