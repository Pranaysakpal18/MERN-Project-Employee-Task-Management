import express from "express"
import { adminOnly, verifyToken } from "../utils/verifyUser.js"
import { getUserById, getUsers } from "../Controller/user.controller.js";

const router=express.Router()

//User management route
router.get("/get-users",verifyToken,adminOnly,getUsers)

router.get("/:id",verifyToken,getUserById)

export default router;