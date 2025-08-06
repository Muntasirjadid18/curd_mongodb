const express = require("express");
const {MongoClient} = require("mongodb");
const app = express();
const PORT = 5001;
const uri = "localhost:27017"
const client = new MongoClient(uri);
client connect()
app.get("/",(req,res)=>{
res.json({messaga:"hello!"})
})
app.listen(PORT,()=>{
console.log("Server is running on PORT:" + PORT);


})