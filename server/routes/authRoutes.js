const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router()

router.post("/register",async   (req,res) => {
    const {name,email,password} = req.body;

    try{
        const hashedPassword = await bcrypt.hash(password,10);
        
        const user = new User({
            name,
            email,
            password: hashedPassword
        });

        await user.save();
        return res.json({message:"User Regidteres"});
    } catch (error) {
        res.status(500).json({error:error.message});
    }
});

router.post("/login",async(req,res) => {
    const {email,password} = req.body;
    const user =await User.findOne({email});

    if(!user){
        return res.status(400).json({
            message:"User Not Found"
        });
    }
    const isMatch = await bcrypt.compare(password,user.password);

    if(!isMatch){
        return res.status(400).json({
            message:"Invalid Password"
        });
    }
    const token = jwt.sign(
        {id:user._id},
        "mysecretkey",
        {expiresIn:"1d"}
    );

    res.json({
        token,
        user:{
            id:user._id,
            name:user.name,
            email:user.email
        }
    })
});

router.get("/profile",async(req,res)=>{
    res.json({
        message:"Profile Accessed Successfully"
    });
});
module.exports = router; 