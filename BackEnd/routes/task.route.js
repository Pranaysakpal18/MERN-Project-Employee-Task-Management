import express from "express";
import { adminOnly, verifyToken } from "../utils/verifyUser.js";
import { createTask, deleteTask, getDashBoardData, getTask, getTaskById, updateTask, updateTaskCheckList, updateTaskStatus, userDashBoardData } from "../Controller/Task.controller.js";


const router=express.Router();

router.post("/create",verifyToken,adminOnly,createTask)

router.get("/",verifyToken,getTask)

router.get("/dashboard-data",verifyToken,adminOnly,getDashBoardData)

router.get("/user-dashboard-data",verifyToken,userDashBoardData)

router.get("/:id",verifyToken,getTaskById)

router.put("/:id",verifyToken,updateTask)

router.delete("/:id",verifyToken,adminOnly,deleteTask)

router.put("/:id/status",verifyToken,updateTaskStatus)

router.put("/:id/todo",verifyToken,updateTaskCheckList)

export default router;
