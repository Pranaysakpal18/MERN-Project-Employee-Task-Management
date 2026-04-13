import jwt from "jsonwebtoken"
import { ErrorHandler } from "./error.js"


export const verifyToken=async(req,res,next)=>{
    const token=req.cookies.access_token

    if(!token){
        return next(ErrorHandler(401,"Unauthorized"))
    }

    jwt.verify(token,process.env.JWT_SECRET,(err,user)=>{
        if(err){
            return next(ErrorHandler(401,"Unauthorized"))
        }

        req.user=user
        next();
    })
} 






export const adminOnly=(req,res,next)=>{

    const token=req.cookies.access_token

    if(!token){
        return next(ErrorHandler(401,"Unauthorized"))
    }

    jwt.verify(token,process.env.JWT_SECRET,(err,user)=>{
        if(err){
            return next(ErrorHandler(401,"Unauthorized"))
        }

        req.user=user

        console.log(req.user)

        if(req.user && req.user.role ==="admin"){
    next()
  }else{
    return next(ErrorHandler(403,"Access Denied,admin Only !"))
  }
        
    })
  
}









