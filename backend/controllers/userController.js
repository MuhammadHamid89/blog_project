// //user for user register password hashing sign up use
// import User from "../models/User.js"
// import bcrypt from "bcryptjs"
// import jwt from 'jsonwebtoken'
// export  async function registerUser(req,res){
//     try{
//         const {name,email,password}=req.body
//         if(!name || !email || !password){
//             return res.status(400).json({message:"All field are required"})
//         }

//         const normalizedEmail = email.toLowerCase().trim() // CHANGE: duplicate email check ke liye normalize
//         // const existing = await User.findOne({ email }) // key value same we can write it like this
//         const existing = await User.findOne({ email: normalizedEmail })
//         if(existing){
//             return res.status(400).json({message:"email already exist"})
//         }
//         const hashadpassword=await bcrypt.hash(password,10)
//         const user=await User.create({
//             name,email:normalizedEmail,password:hashadpassword,
//         })
//         return res.status(201).json({message:'user registered successfully',
//             user : {id:user._id,name:user.name,email:user.email, password:user.password}
//     })
//     } catch(error){
//         res.status(500).json({message:"server error",error:error})
//     }
// }


// // Login USE

// export async function LoginUser(req,res){
//     try{
//     const {email,password}=req.body

//     // const user=await User.findOne({email})
//     const normalizedEmail = email.toLowerCase().trim() 
//     const user=await User.findOne({email:normalizedEmail})
//     if(!user) return res.status(400).json({message:"invalid credential"});
//     const ok=await bcrypt.compare(password,user.password);

//     if(!ok) return res.status(400).json({message:'invalid credential'});
//     const  token= jwt.sign({id:user._id,email:user.email,role:user.role},process.env.JWT_SECRET,{expiresIn:"1d"})
//     res.json({message:"login successfully",token})
//     }
//     catch(error){
//         res.status(500).json({message:"server error",error:error})
//     }
// }


//---------------------------------------------------------------------------------------

//------------ seconf code ----------------------------

import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function registerUser(req, res) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All field are required" });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(400).json({ message: "email already exist" });
    }

    const hashadpassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email: normalizedEmail,
      password: hashadpassword,
    });

    return res.status(201).json({
      message: "user registered successfully",
      // FIX 1: Response se password hata diya taake hash leak na ho
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    res.status(500).json({ message: "server error", error: error.message });
  }
}

export async function LoginUser(req, res) {
  try {
    const { email, password } = req.body;

    // FIX 2: Missing email/password check pehle lagaya taake .toLowerCase() par crash na ho
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) return res.status(400).json({ message: "invalid credential" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: "invalid credential" });

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ message: "login successfully", token });
  } catch (error) {
    res.status(500).json({ message: "server error", error: error.message });
  }
}
