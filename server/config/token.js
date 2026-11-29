import jwt from "jsonwebtoken"

const gentoken =async(userId)=>{
    try{
         if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing from environment variables");
  }
         const token =jwt.sign({userId},process.env.JWT_SECRET,{expiresIn:"7d"})
         return token
    }catch(error){
        console.log(error);
        
    }
   
}
export default gentoken;