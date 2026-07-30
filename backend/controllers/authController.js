const User=require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt=require('bcryptjs');
const sendEmail=require('../utils/sendEmail.js');


const generateToken= (id)=>{
   return jwt.sign({id},process.env.JWT_SECRET,{expiresIn:'30d'});
};

const registerUser= async(req,res)=>{
    const {name,email,password}=req.body;

    try{
         if (!name || !email || !password) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }


        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:'User with this email already exits'});
        }

        // hashing of the password 
        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt);
        
        const otp=Math.floor(100000+Math.random()*900000).toString();

        const user=await User.create({name, email, password: hashedPassword,otp, otpExpires:Date.now()+5*60*1000, isVerified:false});


            const message = `
            <h2>Welcome to our E-commerce Platform, ${name}!</h2>
            <p>Thank you for registeration.</p>
            <p>Your one-time verification/discount OTP is: <strong>${otp}</strong></p>`;

            // for the opt verification 
            try{
                await sendEmail(email,'Welcome to E-commerece Platform- Your OTP for Registration',message);
            }
            catch(emailError){
                // remove user if verification fails
                await User.findByIdAndDelete(user._id);
                return res.status(500).json({
                message: "Failed to send verification email"
               });
            }
            res.status(201).json({
             message:'OTP sent successully , please verify it through your email',
            email: user.email,
            });
        }
    catch(error){
        console.error(error);
        res.status(500).json({message:'internal Server error'});
    }
};

const loginUser= async(req,res)=>{
     
    const {email,password}=req.body;

     try{
         const user=await User.findOne({email});

          if (!user) {
            return res.status(400).json({
                message: "Invalid email or password 1"
            });
        }

         if (!user.isVerified) {
            return res.status(401).json({
                message: "Please verify your email before logging in"
            });
        }
        // it menas it is verified as well
        if(user && (await bcrypt.compare(password,user.password)) && user.isVerified){
            res.json({
                _id:user._id,
                name:user.name,
                email:user.email,
                role: user.role,
                token:generateToken(user._id)
            });
        }
        else{
            res.status(400).json({message:'Invalid email or password'});
        }
         }

     catch(error){
        console.log(error);
      res.status(500).json({message:'Server error'});
     }
};


const getUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const verifyEmail= async(req,res)=>{
    const {email, otp}=req.body;
    try{
          const user= await User.findOne({email});

          if(!user){
            return res.status(404).json({
                message:'User not found'
            });
          }
        
          if(user.isVerified){
            return res.status(400).json({
                message:"Email already verified"
            });
          }

        if (user.otp !== otp) {
            return res.status(400).json({
                message: "Invalid OTP"
            });
        }

        if (user.otpExpires < Date.now()) {
            return res.status(400).json({
                message: "OTP expired"
            });
        }
        user.isVerified = true;
        user.otp = undefined;
        user.otpExpires = undefined;

        await user.save();

        return res.status(200).json({
            message: "Email verified successfully",
            token: generateToken(user._id),
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } 
    catch(error){
        console.error(error);
        return res.status(500).json({message:'internal server error'});
    }
}

module.exports = { registerUser, loginUser, getUsers ,verifyEmail};