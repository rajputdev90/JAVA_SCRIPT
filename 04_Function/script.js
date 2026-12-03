// function hello(){
//     console.log("hello");
    
// }
// hello();


// function sum (iske andr jo aayega thats called parameters){

//     }

// sum(iske andr jo ayega thata called arguments )

// function sum(num1 , num2){
//     let res = num1+num2
//     return res
// }

// console.log(sum(10,20));


//------------------------------Types of Function

//Before es6

//1. Function statement

// function greet(){
//     console.log("hello");
    
// }
// greet()

//2. Function Expression

// let greet =function(){
//     console.log("hello");
// }
// greet()

//3. Anonymous Functions
// function(){
//     console.log("Anonymous Functions");
    
// }
//how to call -- using iife

// IIFEI Immediately invoked Function

// ()();
// (function(){
//     console.log("Anonymous Functions");
    
// })();//it will create an run on the same time 


//After es6

//1. Fat arrow function

// let greet = ()=>{
//     console.log("hello");
    
// }

//2. Fat arrow with implict return

let greet = (n1 , n2)=> n1 + n2 ;
console.log(greet(10 , 30));

//3. Fat arrow with implict return with one param;
let sum = a=> a;
console.log(10);


