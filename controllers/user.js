import bcrypt from "bcryptjs";
import User from "../models/userSchema.js";
import jwt from 'jsonwebtoken'
export const register = async(req,res)=>{
    const {name , email , password} = req.body;
    if(!name || !email || !password){
        return res.status(400).json({message: "Please enter all the fields"});
    }
    else{
        const userExists = await User.findOne({email});
        if(userExists){
            return res.status(400).json({message: "User already exists"});
        }
        else{                   
            const hashedPassword = await bcrypt.hash(password,10);
            const user = new User({name,email,password: hashedPassword});
            await user.save();
            return res.status(201).json({message: "User registered successfully"});
        }
    }

}

export const login = async(req,res) => {
    const {email,password} = req.body;
    if(!email || !password){
        return res.status(400).json({message: "Please enter all the fields"});
    }
    const user = await User.findOne({email});
    if(!user){
        return res.status(404).json({message: "user doesn't exist"});
    }
    else{
        const match = await bcrypt.compare(password,user.password)
        if(!match){
            return res.status(400).json({message: "Invalid password"});
        }
        else{
            //token gen and secret key
            //authenticat in auth using this 
            const token = jwt.sign({user:user._id},process.env.JWT_KEY,{
                expiresIn : "1d"
            })
            return res.status(200).json({message: "Login successful",name : user.name,
                token
            });
        }
 
    }
}