import express from "express";
const api =express.Router();
import jobRoutes from "./job.routes.js"
api.use("/jobs",jobRoutes);
export default api;