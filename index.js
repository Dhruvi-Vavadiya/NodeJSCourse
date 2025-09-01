// basically two types of modules
// 1. Common js modules
// 2. ES6 modules  // ECMA Script modules
const harry = require('./secoend');
console.log('Hello, World!',harry);

const path = require('path');

console.log(path.extname('D:\\New folder\\extrafolder\\index.js'));

console.log(path.extname(__dirname));

const fs = require('fs');

// fs.readFile('notes.txt','utf-8',(err,data)=>{
//     console.log(err,data);
// });

const a = fs.readFileSync('notes.txt','utf-8');
console.log(a);

console.log('After calling readFile');