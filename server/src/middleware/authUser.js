import { json } from "node:stream/consumers";

const authAdmin = (req,res,next)=>{
    const  admin = "user";
    const {role} = req.user;
    if(!(user !== role)){
        return res.status(403),json({
            message:"you are not autherized"
        })
    }

    next();
}