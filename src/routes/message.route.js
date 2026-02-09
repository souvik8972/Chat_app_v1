import express from "express"
const router =express.Router();

router.get("/get-messages   ",(req,res)=>{
    res.send("message route")
})

router.post("/send-message",(req,res)=>{
    res.send("send message route")
})  


export default router;