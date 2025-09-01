const EventEmitter = require('events');
class MyEmitter extends EventEmitter {}

const myemitter = new MyEmitter();

myemitter.on('messageLogged', () => {
    console.log('plz,turn off the motorr');
    setTimeout(()=>{
        console.log('plz turn off motor!! its gentle reminder');
        for (let i = 1; i <= 10; i++) {
        console.log(i ,"*", i ,"=", i*i );        
    }
    },3000);
});
// 'D:\Msc_ICT\Sem3\OSWD\NodeJSCourse\package.json' contains "type": "module"
console.log('Before emitter');
myemitter.emit('messageLogged');
console.log('After emitter');
