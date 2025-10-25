require('dotenv').config()
require('./DBConnection/dbConnection')
const express=require('express')
const cors=require('cors')
const router=require('./Router/router')

const backend=express()
backend.use(cors())
backend.use(express.json())
backend.use(router)


PORT=process.env.PORT || 3000

backend.listen(PORT,()=>{
    console.log(`Server Running on port ${PORT}`);
    
})

backend.get('/',(req,res)=>{
    res.status(200).send("Server Running")
})