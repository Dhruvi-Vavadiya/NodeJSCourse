//Common js modules
export default function simple(){
    for (let i = 1; i <= 10; i++) {
        console.log(i ,"*", i ,"=", i*i );        
    }
    console.log("This is a simple function");
}

export  function firstpro() {
    console.log("This is first project");
}

export function multiple(a ,b) {
    console.log("The multiplication is ", a*b);
}

// module.exports = simple;