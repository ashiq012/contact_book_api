import mongoose from "mongoose";
import Contact from "../models/contactSchema.js"

export const newcontact = async(req,res) => {
    const {name,email,phone,type} = req.body;
    if(!name || !email || !phone || !type){
        return res.json({
            message : " all field are required"
        })
    }
    try{
        const saveContact = await Contact.create({
            name,
            email,
            phone,
            type,
            user:req.user
        })
        await saveContact.save();
        return res.json({
            message: "data saved...."
        })
    }

    catch(err){
        return res.json({
            message : "failed to save in Database",
            error : err.message
        })
    }
}

export const getAllContact = async(req,res) => {
    const allContact = await Contact.find();
    if(!allContact) return res.json({message:"fetching error"});
    res.json({
        message : "all contact fetched",
        All_Contact : allContact
    })
}

export const getContactById = async(req,res) =>{
    const id = req.params.id;
    if(!id) return res.json({message : "enter id"});

    try{
        const contact = await Contact.findById(id)
        return res.json({
        message:"contact found",
        contact : contact
        })
    }
    catch(err){
        return res.json({
            message:"not found",
        })
    }
}

export const updateContactById = async(req,res) => {
    const id  = req.params.id;
    const {name,email,phone,type} = req.body;
    const updateContact = await Contact.findByIdAndUpdate(
        id,
        {
            name,
            email,
            type,
            phone,
        },
        {new:true}
    )
    if(!updateContact) return res.json({ message : "no contact found"})
    return res.json({
        message:"contact updated..",
        updated_contact : updateContact
    })
}

export const deleteById = async(req,res) => {
    const id = req.params.id;
    try{
        await Contact.findByIdAndDelete(id);
        res.json({
            message:"contact deleted.."
        })
    }
    catch(err){
        return res.json({
            message : "user not deleted or found.",
            error : err.message
        })
    }
}