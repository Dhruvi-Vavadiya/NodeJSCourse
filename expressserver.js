const express = require('express');
const fs = require('fs');

const app = express();

// app.get('/',()=>{});
app.get('/',(req,res)=>{
    res.send("<h1>Hello from express server</h1>");
});

app.get('/about',(req,res)=>{
    res.send("<h1>This is about us page</h1>");
});

app.get('/home',(req,res)=>{
   fs.readFile('./index.html','utf-8',(err,data)=>{
    if(err){
        res.status(500).send("Error in reading file");
    }else{
        res.send(data);
    }
   })
});

// app.listen(8000,()=>{});
app.listen(8000,(req,res)=>{
    console.log(`example app listening at http://localhost:8000`);
});