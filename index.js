const express = require("express");
const app = express();
const PORT = 5001;

app.get("/",(req,res)=>{
res.json({messaga:"hello!"})
})
app.listen(PORT,()=>{
console.log("Server is running on PORT:" + PORT);


})