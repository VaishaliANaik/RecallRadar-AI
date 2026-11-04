const createBatch = (req,res)=>{
    const {product_id,supplier_id,batch_number,quantity,status,manufacturing_date,expiry_date} = req.body ||
    {};

    if(!product_id || !supplier_id || !batch_number || !quantity || !status || !manufacturing_date || !expiry_date){
       return res.status(401).json({
            message:"All fields required"
        })
    }
}