import User from "../Models/user.model.js";
import Task from "../Models/task.model.js"
import { ErrorHandler } from "../utils/error.js";



export const getUsers=async(req,res,next)=>{
    try{
        const users=await User.find({role:"user"}).select("-password")

        const userWithTaskCounts=await Promise.all(
            users.map(async(user)=>{
                const pendingTasks=await Task.countDocuments({
                    assignedTo: user._id,
                    status:"Pending",
                })

                const inProgressTask=await Task.countDocuments({
                    assignedTo:user._id,
                    status:"In-Progress"
                })

                const completedTask=await Task.countDocuments({
                    assignedTo:user._id,
                    status:"complete"
                })

                return {
                    ...user._doc,
                    pendingTasks,
                    inProgressTask,
                    completedTask,
                }

            })
        )

        res.status(200).json(userWithTaskCounts)

    }catch(error){
        next(error)
    }
}



export const getUserById=async(req,res,next)=>{
    try{
        const user=await User.findById(req.params.id).select("-password")

        if(!user){
            return next(ErrorHandler(404,"User Not Found !"))
        }
        res.status(200).json(user)

    }catch(error){
        next(error)
    }

}