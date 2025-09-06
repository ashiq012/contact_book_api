import jwt from 'jsonwebtoken'
import User from '../models/userSchema.js'

export const isAuth = async(req,res,next) => {
    const token = req.header("auth");
    if(!token) return res.json({message : "login first"})
    const decode = jwt.verify(token,process.env.JWT_KEY);
    const id = decode.user
    const user = await User.findById(id);
    if(!user) return res.json({message : "user not found."});
    //global variable bna liya req.user naam se then we can save in contact schema after login user 
    req.user = user;
    next();
}