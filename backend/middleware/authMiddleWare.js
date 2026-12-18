import jwt from "jsonwebtoken"
export function authMiddleware(req,res,next){
    const authHeader=req.headers.authorization
    if(!authHeader || !authHeader.startsWith("Bearer")){
        return res.status(401).json({message:"token missing"})
    }
    const token=authHeader.split(" ")[1];
    console.log('Token: ',token)
    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        console.log('decoded: ',decoded)
        req.user=decoded;
        next() // request pass to next middleware
    } catch(error){
        return res.status(401).json({message:"invalid or expired token"})
    }
}
