const express = require('express');
const { searchController, usernamecontroller } = require('./ex_controller');
const app  = express();

const port = 8000;

app.get('/',(req,res)=>{
    res.send("<h1>Hello from express server</h1>");
});

app.get('/user/:username', usernamecontroller)

app.get('/search',searchController)

console.log(`example app listening at http://localhost:${port}`);
app.listen(port);