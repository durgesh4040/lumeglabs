import express from "express";
import { createJob,updateJobs,deleteJobs,getJobsById,getJobs } from "../controller/job.controller.js";
import  {createJobEvent,getJobEvent} from "../controller/job.event.controller.js";
const api =express.Router();
api.post("/",createJob);
api.get("/",getJobs);
api.get("/:id",getJobsById);
api.patch("/:id",updateJobs);
api.delete("/:id",deleteJobs);
api.get("/:id/events",getJobEvent);
api.post("/:id/comments",createJobEvent);

export default api;