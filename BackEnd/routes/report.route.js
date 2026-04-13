import express, { Router } from "express"
import { adminOnly, verifyToken } from "../utils/verifyUser.js";
import { exportTaskReport, exportUsersReport } from "../Controller/exel.controller.js";

const router=express.Router();

router.get("/export/tasks",verifyToken,adminOnly,exportTaskReport)

router.get("/export/users",verifyToken,adminOnly,exportUsersReport)

export default router