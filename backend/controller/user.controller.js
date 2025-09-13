import User from "../model/user.model.js"
import bcrypt from 'bcryptjs';
import {success, z} from "zod"
import {generateTokenAndSaveInCookies} from '../jwt/token.js'


const userSchema=z.object({
    email:z.string().email({message:"Invalid email address"}),
    username:z.string().min(3,{message:"User name must atleast 3 character long"}),
    password:z.string().min(6,{message:"Password atleast 6 character long."})
})

export const register = async(req,res)=>{
    try{
    const {username,email,password} = req.body;

    if(!username||!email||!password){
        return res.status(400).json({
            error:"All input are required."
        })
    }
    const validation = userSchema.safeParse(req.body)
    if (!validation.success) {
        const errorMessage = validation.error.issues.map((err)=>err.message)
        return res.status(400).json({ 
            success:false,
            error:errorMessage });
    }

    const existingUser = await User.findOne({email});
    if(existingUser){
        return res.status(400).json({
            error:"Email is already registered."
        })
    }

    const hashPassword = await bcrypt.hash(password,10)

    const newUser = await User.create({username,email,password:hashPassword});
    if(newUser){
        const token = await generateTokenAndSaveInCookies(newUser._id,res);
        return res.status(201).json({
            message:"User registered successfully.",
            data:newUser,
        })
    }

    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Internal server error."
        })
    }
}

export const login = async(req,res)=>{
    const {email,password} = req.body;
    try{
    if(!email||!password){
        return res.status(400).json({
            message:"All input are required."
        })
    }
    const user = await User.findOne({email}).select("+password");
    if((!user||!(await bcrypt.compare(password,user.password)))){
        return res.status(400).json({
            message:"Invalid Username or Passworld"
        })
    }
    const token = await generateTokenAndSaveInCookies(user._id,res);
    return res.status(200).json({
        message:"User loged in successfully.",
        data:user,
    })
    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Internal server error."
        })        
    }
}

export const logout = async(req,res)=>{
    try{
        res.clearCookie("jwt",{
            path:"/"
        })
        res.status(200).json({message:"User logout successfully."});
    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Internal server error."
        })
    }
}