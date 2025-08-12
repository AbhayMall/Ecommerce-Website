const userModel =  require('../models/userModel.js');
const {hashPassword} = require('../helper/authHelper.js');


 const registerController=async(req,res)=>{
    try {
        const {name,email,phoneno,password,address}=req.body
        //vallidate user
        if(!name){
            return res.send("Name is Required!");
        }
        if(!email){
            return res.send("Email is Required!");
        }
        if(!phoneno){
            return res.send("Phone Number is Required!");
        }
        if(!password){
            return res.send("Password is Required!");
        }
        if(!address){
            return res.send("Address is Required!");
        }
        //check user
        const existinguser = await userModel.findOne({email});

        //existing user 
        if(existinguser){
            res.status(409).send({
                success:false,
                message:"User Already Register please Login"
            })
        }

        //register user

        const hashedPassword = await hashPassword(password);

        //save
        const user = await new userModel({name,email,phoneno,address,password:hashedPassword}).save();

        res.status(201).send({
            success:true,
            message:'User Successfully register',
            user,
        })

        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success:false,
            message:'Error in Registration',error
        })
        
    }
};

module.exports = { registerController };