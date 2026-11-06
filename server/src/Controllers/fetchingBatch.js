

import pool from "../config/db.js";

export const fetchingbatch = async(req,res)=>{

    try{
         const [data] = await pool.execute(`SELECT * FROM batches`);

        return res.status(200).json({
            success:true,
            message:"successfully fetch",
            totalBatch:data.length,
            batches:data
        });
    }catch(error){
        console.log(error)

         return res.status(500).json({
            success:false,
            message:"Failed to fetch data",
        });
    } 
}