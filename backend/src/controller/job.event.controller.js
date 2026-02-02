import db from "../models/index.js";
const { Job_Event } = db;
import { Op } from "sequelize";
//=========================> Create Job Api <===========
export async function createJobEvent(req, res, next) {
    try {
        req.body.job_id=req.params.id;
        console.log(req.body)
        const data = await Job_Event.create(req.body);
        res.status(201).send({
            status: "success",
            message: "",
            data: data
        })
    } catch (error) {
        next(error)
    }
}
//==============================> Get Job Details Api <===========
export async function  getJobEvent(req,res,next){
    try{
       const data =await Job_Event.findOne(
        {
          where:{id:req.params.id},
          attributes:[
            "job_id",
            "type",
            "message",
             "meta",
             "createdAt"
          ]
        
        }
       )
    }catch(error){
        next(error)
    }
}