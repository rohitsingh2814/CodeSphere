
import jwt from "jsonwebtoken"
const isAuth=async (req,res,next)=>{
    try{
       let {token}=req.cookies;
       if(!token){
          return res.status(401).json({message:"Authentication required. Please log in"});
       }

       const verifyToken=jwt.verify(token,process.env.JWT_SECRET)
       

       req.userId= verifyToken.userId;
       next();
    }catch(error){
       console.error("Authentication middleware error:", error.message);

    return res.status(401).json({
      message: "Invalid or expired token. Please log in again.",
    });
           
       
    } 
}

export default isAuth;