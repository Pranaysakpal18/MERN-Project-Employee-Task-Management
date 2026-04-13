import express from 'express'
import {signout, signup, updateUserProfile, uploadImage} from '../Controller/Auth.controller.js'
import { signin } from '../Controller/Auth.controller.js';
import { verifyToken } from '../utils/verifyUser.js';
import { userProfile } from '../Controller/Auth.controller.js';
import upload from '../utils/multer.js';



const router=express.Router();
router.post("/sign-up",signup);

router.post("/sign-in",signin);

router.post("/sign-out",signout);

router.get("/user-profile",verifyToken,userProfile);

router.put("/update-profile",verifyToken,updateUserProfile)  //Here i put verifyToken fn because verify user hi update kar 

router.post("/upload-image",upload.single("image"),uploadImage)

export default router;              