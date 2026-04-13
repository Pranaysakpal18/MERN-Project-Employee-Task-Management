import Task from "../Models/task.model.js"
import { ErrorHandler } from "../utils/error.js"
import mongoose from "mongoose";

export const createTask=async(req,res,next)=>{
    try{
        const {title,description,priority,dueDate,assignedTo,attachments,todoCheckList}=req.body

        if(!Array.isArray(assignedTo)){
            return next(ErrorHandler(400,"AssisgnedTo must be an array of user IDs"))
        }

        const task=await Task.create({
            title,description,priority,dueDate,assignedTo,attachments,todoCheckList,
            createdBy:req.user.id,
        })

        res.status(200).json({message:"Task Created Successfully",task})

    }catch(error){
        next(error)
    }
}





export const getTask=async(req,res,next)=>{
    try {
        const {status}=req.query

        let filter={}

        if(status){
            filter.status =status
        }

        let tasks

        if(req.user.role ==="admin"){
            tasks=await Task.find(filter).populate(
                "assignedTo",
                "name email profileImageUrl"
            )
        }else{
            tasks=await Task.find({
                ...filter,
                assignedTo:req.user.id,
            }).populate("assignedTo","name email profileImageUrl")
        }

        tasks=await Promise.all(
            tasks.map(async (task)=>{
                const completedCount=task.todoCheckList.filter((item)=>item.completed).length

                return {...task._doc,completedCount:completedCount}
            })
        )

        //Status summary Count

        const allTasks=await Task.countDocuments(
            req.user.role ==="admin" ? {} :{assignedTo :req.user.id}
        )

        const pendingTasks=await Task.countDocuments({
            ...filter,
            status:"Pending",
            //If logged in user is not admin then add assigned to Filter

            //If logged in user is an  admin then nothing to do, just count

            ...(req.user.role !=="admin" && {assignedTo :req.user.id})
        })

        const inProgressTasks=await Task.countDocuments({
            ...filter,
            status:"In Progress",
            ...(req.user.role !=="admin" && {assignedTo :req.user.id}),
        })

        const completedTasks=await Task.countDocuments({
            ...filter,
            status:"Completed",
            ...(req.user.role !== "admin" && {assignedTo :req.user.id}),
        })

        res.status(200).json({
            tasks,
            statusSummary:{
                all:allTasks,
                pendingTasks,
                inProgressTasks,
                completedTasks
            }
        })
    } catch (error) {
        next(error)
        
    }

}



export const getTaskById=async(req,res,next)=>{
    try {
        const task=await Task.findById(req.params.id).populate(
            "assignedTo",
            "name email profileImageUrl"
        )

        if(!task){
            return next(ErrorHandler(404,"Task Not Found"))
        }

        res.status(200).json(task)
        
    } catch (error) {
        next(error)
    }
}



export const updateTask=async(req,res,next)=>{
    try{
        const task=await Task.findById(req.params.id)

        if(!task){
            return next(ErrorHandler(404,"Task Not Found !"))
        }

        task.title=req.body.title || task.title,
        task.description =req.body.description || task.description,
        task.priority=req.body.priority || task.priority,
        task.dueDate=req.body.dueDate || task.dueDate,
        task.todoCheckList=req.body.todoCheckList || task.todoCheckList,
        task.attachments=req.body.attachments || task.attachments

        if(req.body.assignedTo){
            if(!Array.isArray(req.body.assignedTo)){
                return next(
                    ErrorHandler(400,"Assigned must be an array od user IDs")
                )
            }

            task.assignedTo=req.body.assignedTo
        }
        const updatedTask=await task.save()

        return res.status(200).json({updatedTask,message:"Task Updated Successfully"})

    }catch(error){
        next(error)
    }

}


export const deleteTask=async(req,res,next)=>{
    try{
        const task=await Task.findById(req.params.id)

        if(!task){
            return next(ErrorHandler(404,"Task Not Found!"))
        }
        await task.deleteOne()

        res.status(200).json({message:"Task Delete Successfully"})
    }catch(error){
        next(error)
    }

}


export const updateTaskStatus=async(req,res,next)=>{
    try {
        const task=await Task.findById(req.params.id)

        if(!task){
            return next(ErrorHandler(404,"Task Not found!"))
        }

        const isAssigned=task.assignedTo.some(
            (userId)=>userId.toString()===req.user.id.toString()
        )

        if(!isAssigned && req.user.role !== "admin"){
            return next(ErrorHandler(403,"Unauthorized"))
        }

        const {status}=req.body || {};

        if(!status){
            return next(ErrorHandler(400,"Status is Required"))
        }

        task.status=status;

        if(task.status ==="Completed"){
            task.todoCheckList.forEach((item)=>(item.completed =true))
        }

        await task.save()

        res.status(200).json({message:"Task status updated",task})
    } catch (error) {
        next(error)
        
    }

}



export const updateTaskCheckList=async(req,res,next)=>{
    try {
        const {todoCheckList}=req.body

        const task=await Task.findById(req.params.id)

        if(!task){
            return next(ErrorHandler(404,"Task Not Found!"))
        }

        if(!task.assignedTo.includes(req.user.id) && req.user.role !=="admin"){
            return next(ErrorHandler(403,"Not authorized to update checkList"))
        }
        task.todoCheckList=todoCheckList

        const completedCount=task.todoCheckList.filter(
            (item)=>item.completed
        ).length


        const totalItems=task.todoCheckList.length

        task.progress=totalItems >0 ? Math.round((completedCount /totalItems)*100) :0

        //4 task,1 Completed ..completedCount/totalItems=(1/4)*100 =25

        if(task.progress ===100){
            task.status ="Completed"
        }else if(task.progress >0){
            task.status="In Progress"
        }else{
            task.status ="Pending"
        }

        await task.save()

        const updatedTask=await Task.findById(req.params.id).populate(
            "assignedTo", "name email profileImageUrl"
        )

        res.status(200).json({message:"Task checkList updated",task:updatedTask})
        
    } catch (error) {
        next(error)
    }
}



export const getDashBoardData=async(req,res,next)=>{
    try {
        //Fetch statistics
        const totalTasks=await Task.countDocuments()
        const pendingTasks=await Task.countDocuments({
            status:"Pending"
        })

        const completedTasks = await Task.countDocuments({
      status: "Completed",
    });

        const overdueTasks =await Task.countDocuments({
            status:{$ne:"Completed"},
            dueDate:{$lt:new Date()},
        })

        const taskStatuses=["Pending","In Progress","Completed"]

        const taskDistributionRaw=await Task.aggregate(
            [
                {
                    $group:{
                        _id:"$status",
                        count:{$sum:1},
                    },
                },
            ]
        )

        const taskDistribution=taskStatuses.reduce((acc,status)=>{
            const formattedkey=status.replace(/\s+/g,"") //remove spaces for response key

            acc[formattedkey]=taskDistributionRaw.find((item)=>item._id ===status) ?.count || 0

            return acc
        },{})

        taskDistribution["All"]=totalTasks

        const taskPriorities=["Low","Medium","High"]

        const taskPriorityLevelRaw=await Task.aggregate([
            {
                $group:{
                    _id:"$priority",
                    count:{$sum:1}
                },
            },

        ])

        const taskPriorityLevel=taskPriorities.reduce((acc,priority)=>{
            acc[priority]=taskPriorityLevelRaw.find((item)=>item._id === priority)?.count ||0

            return acc
        },{})

        //Fetch recent 10 tasks
        const recentTasks=await Task.find()
        .sort({createdAt: -1})
        .limit(10)
        .select("title status priority dueDate createdAt")

        res.status(200).json({
            statistics:{
                totalTasks,
                pendingTasks,
                completedTasks,
                overdueTasks
            },
            charts:{
                taskDistribution,
                taskPriorityLevel,
            },
            recentTasks,
        })



    } catch (error) {
        next(error)
        
    }

}



export const userDashBoardData=async(req,res,next)=>{
    try {
        // const userId=req.user.id
        const userId = new mongoose.Types.ObjectId(req.user.id)
        // console.log(userId)

        //fetch statistics for user-specific tasks
        const totalTasks=await Task.countDocuments({assignedTo:userId})

        const pendingTasks=await Task.countDocuments({
            assignedTo:userId,
            status:"Pending",
        })

        const completedTasks=await Task.countDocuments({
            assignedTo:userId,
            status:"Completed",
        })

        const overdueTasks=await Task.countDocuments({
            assignedTo:userId,
            status:{$ne:"Completed"},
            dueDate:{$lt:new Date()},
        })

        //Task distribution by status
        const taskStatuses=["Pending","In Progress","Completed"]

        const taskDistributionRaw=await Task.aggregate([
            {
                $match:{assignedTo :userId},
            },{
                $group:{_id:"$status",count:{$sum:1}}
            },
        ])

        const taskDistribution =taskStatuses.reduce((acc,status)=>{
            const formattedKey=status.replace(/\s+/g,"")

            acc[formattedKey]=taskDistributionRaw.find((item)=>item._id === status)?.count ||0
            return acc
        },{})

        taskDistribution["All"]=totalTasks

        //Task distribution by Priority
        const taskPriorities=["Low","Medium","High"]

        const taskPriorityLevelRaw=await Task.aggregate([
            {$match:{assignedTo:userId}},
            {
                $group:{
                    _id:"$priority",
                    count:{$sum:1}
                },
            },
        ])

        const taskPriorityLevel=taskPriorities.reduce((acc,priority)=>{
            acc[priority]=taskPriorityLevelRaw.find((item)=>item._id ===priority)?.count ||0
            return acc
        },{})

        const recentTasks=await Task.find({assignedTo:userId})
        .sort({createdAt:-1})
        .limit(10)
        .select("title status priority dueDate createdAt")

        res.status(200).json({
            statistics:{
                totalTasks,
                pendingTasks,
                completedTasks,
                overdueTasks,
            },
            charts:{
                taskDistribution,
                 taskPriorityLevel
            },
            recentTasks,
        })

        
    } catch (error) {
        next(error)
        
    }

}