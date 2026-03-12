const express = require("express");

const app = express()

app.get("/hello", (req, res) => {
    res.send("Hello World")
})

app.get('/hi',(req,res)=>{
    res.send("Hi there")
})

app.get('/test',(req,res)=>{
    res.send("Test message")
})

app.listen(3000, () => {
    console.log("Server is running on port 3000")
})//الاستماع لطلبات المستخدم على المنفذ 3000