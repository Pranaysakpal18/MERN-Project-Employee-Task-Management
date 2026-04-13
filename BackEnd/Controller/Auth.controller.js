import bcryptjs from "bcryptjs";
import User from "../Models/user.model.js";
import { ErrorHandler } from "../utils/error.js";
import jwt from "jsonwebtoken";

export const signup = async (req, res, next) => {
  const { name, email, password, profileImageUrl, adminJoinCode } = req.body;

  if (
    !name ||
    !email ||
    !password ||
    name === "" ||
    email === "" ||
    password === ""
  ) {
    return next(ErrorHandler(400, "All Fields Are Required"));
  }

  //check user Exist Or not
  const isAlreadyExist = await User.findOne({ email });

  if (isAlreadyExist) {
    return next(ErrorHandler(400, "User Alredy Exist"));
  }

  //check user Role

  let role = "user";

  if (adminJoinCode && adminJoinCode === process.env.ADMIN_JOIN_CODE) {
    role = "admin";
  }

  //Hashing Password
  const hashedPassword = bcryptjs.hashSync(password, 10);

  const newUser = new User({
    name,
    email,
    password: hashedPassword,
    profileImageUrl,
    role,
  });

  try {
    await newUser.save();
    res.json("Signup Successfully");
  } catch (error) {
    next(error);
  }
};

//This is very Imp Every Interviewer ask About this Que How to store token in cookie.
export const signin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password || email === "" || password === "") {
      return next(ErrorHandler(400, "All Fields Are Required"));
    }

    const ValidUser = await User.findOne({ email }).select("+password");

    if (!ValidUser) {
      return next(ErrorHandler(404, "User Not Found!"));
    }

    //for Comparing Pass Here We Are Using bycript js
    const validPassword = bcryptjs.compareSync(password, ValidUser.password);

    if (!validPassword) {
      return next(ErrorHandler(400, "Invalid Credintionals"));
    }

    //Here We Doing token Base Authontication.with the help of JWT
    const token = jwt.sign({ id: ValidUser._id,role:ValidUser.role}, process.env.JWT_SECRET);
    


    //Jitne Bbhi details Ayenge User ke usko send karenge but password ko nahi
    const { password: pass, ...rest } = ValidUser._doc;

    res
      .status(200)
      .cookie("access_token", token, { httpOnly: true })
      .json(rest);
  } catch (error) {
    next(error);
  }
};









export const userProfile=async(req,res,next)=>{
  try{
    const user=await User.findById(req.user.id)

    if(!user){
      return next(ErrorHandler(404,"User Not Found!"))
    }

    const {password:pass,...rest}=user._doc
    res.status(200).json(rest)
  }catch(error){
    next(error)
  }

}



export const updateUserProfile=async(req,res,next)=>{
  try{
    const user=await User.findById(req.user.id)

    if(!user){
      return next(ErrorHandler(404,"User Not Found!"))
    }
    user.name=req.body.name || user.name
    user.email=req.body.email || user.email

    if(req.body.password){
      user.password=bcryptjs.hashSync(req.body.password,10)
    }

    const updateUser=await user.save()  //updateuser database me save kiya 

    const {password:pass,...rest}=user._doc

    res.status(200).json(rest)

  }catch(error){
    next(error)
  }

}


export const uploadImage=async(req,res,next)=>{
  try{
    if(!req.file){
      return next(ErrorHandler(400,"No file Uploaded"))
    }

    const imageUrl=`${req.protocol}://${req.get("host")}/uploads/${
      req.file.filename
    }`

    res.status(200).json({imageUrl})

  }catch(error){
    next(error)
  }

}



export const signout=async(req,res,next)=>{
  try {
    res.clearCookie("access_token").status(200).json("User has benn loggedOut Successfully!")
  } catch (error) {
    next(error)
  }
}