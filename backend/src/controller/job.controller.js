import db from "../models/index.js";
const { Jobs } = db;
import { Op } from "sequelize";
//=========================> Create Job Api <===========
export async function createJob(req, res, next) {
    try {
        const data = await Jobs.create(req.body);
        res.status(201).send({
            status: "success",
            message: "",
            data: data
        })
    } catch (error) {
        next(error)
    }
}
//=======================> Update Job Api <================
export async function updateJobs(req, res, next) {
    try {
        req.body.updatedAt = new Date();
        let data = await Jobs.update(req.body, {
            where: { id: req.params.id },
        });
        res.status(200).send({
            status: "success",
            message: "update data successfully",
            data: data,
        });
    } catch (error) {
        next(error);
    }
}
//========================> Delete Job By Id <============
export async function deleteJobs(req, res, next) {
    try {
        let data = await Jobs.destroy({
            where: {
                id: req.params.id,
            }
        });
        if (data) {
            res.status(200).send({
                status: "success",
                message: "delete Job successfully",
                data: data,
            });
        } else {
            res.status(404).send({
                status: "error",
                message: "job data not found",
                data: data,
            });
        }
    } catch (error) {
        next(error);
    }
}
//========================> Get Job By Id <=================
export async function getJobsById(req, res, next) {
    let query = {};
    try {
        console.log(req.params.id);
        query['where'] = { id: req.params.id }
        query["attributes"] = [
            "id",
            "title",
            "description",
            "priority",
            "status",
            "tags",
            "assignee",
            "due_date",
            "createdAt",
            "updatedAt"
        ];
        let data = await Jobs.findOne(query);
        if (!data) {
            return res.status(404).send({
                status: "error",
                message: "no data found",
                data: data,
            });
        }
        res.status(200).send({
            status: "success",
            message: "",
            data,
        });
    } catch (error) {
        console.log(error)
        next(error);
    }
}
//========================> Get Job  Listing Api <===========
export async function getJobs(req, res, next) {
  let query = {};
  try {
    let limit = req?.query?.limit ? Number(req.query.limit) : 10;
    if (req.query?.page) {
      query["limit"] = limit;
      query["offset"] = (Number(req.query.page) - 1) * limit;
    }
    let order = req.query?.order ? req.query?.order : "desc";
    if (req.query?.orderBy) {
      query["order"] = [[req.query?.orderBy, order]];
    } else {
      query["order"] = [["id", order]];
    }
    query["where"] = {
      status: {
        [Op.or]: ["OPEN", "IN_PROGRESS","BLOCKED","DONE"],
      },
    };

    if (req.query?.search) {
      query["where"][Op.or] = [
        { title: { [Op.like]: "%" + req.query?.search + "%" } },
        { description: { [Op.like]: "%" + req.query?.search + "%" } },
        { assignee: { [Op.like]: "%" + req.query?.search + "%" } },
      ];
    }
    query["attributes"]=[
        "id",
        "title",
        "description",
        "priority",
        "status",
        "tags",
        "assignee",
        "due_date",
        "createdAt",
        "updatedAt"

    ]
    let data = await Jobs.findAndCountAll(query);


    res.status(200).send({
      status: "success",
      message: "",
      total: data.count,
      data: data.rows,
    });
  } catch (error) {
    console.log("Printing error",error);
    next(error);
  }
}




