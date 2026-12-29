//Role-based middleware
export default function authorize(...roles){
    console.log("roles: ",roles)
    
    return(req,res,next)=>{
        console.log("req.user: ",req.user)
        if(!roles.includes(req.user.role)){
            return res.status(403).json({
                message:"access denied"
            })
        }
        next()
    }
}