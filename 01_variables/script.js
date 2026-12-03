// alert("hello");
//console.log(window) u can see something
//u can directky use maths in chrome console



// var a = 20;
// var a = 40;
// console.log(a);
// let b = 10;
// // let b =90;// error
// b = 90;
// const c = 90;
// // c=89;//TypeError: Assignment to constant variable.
// console.log(typeof a, typeof b, typeof c);

// --------------------------------> Scope

// var -> Global 
// let , const -> Block 

// {
//     var a =90;
// }
// console.log(a);  //work

// {
//     let a =90;
// }
// console.log(a);  //not work

// --------------------------------> Imp Error

// console.log(a);  // Undefine // why this happend coz var can go to window on console
// var a = 90;

// console.log(a); //ReferenceError
// let a =90;

// console.log(a);  //ReferenceError
// const a =90;

//Js is a interpreted(read code times) laung and use JIT( just in time)
// compiler read line by line and excute line by line 


// --------------------------------> Data Type (Primitive & Non Primitive)

// 1.Primitive
// String 
// Boolean 
// Number 
// Undefine
// null // typeof null -> object
// Symbol

// 2. Non Primitive / Reference 
// Array --> []
// objects --> {}
// function--> ()=>{}
// maps
// date

// --------------------------------> Project 

// let name = prompt("Enter Your Name")

// console.log("Hello "+name+" Good morning ...");

// //Different way is like u can access variable directly into String

// console.log(`Hey ${name} Good Morning...`)



// --------------------------------> Operators 

// +
// 1) concagnate
// 2) addtion

// console.log(12+"30")

// - , * , ** , / , % , < , > , <= , >= 
// 1)change the string digit and use it as digit 
// 2) subs

// console.log("10"-20) //-10
// console.log(30-"20") //10
// console.log("hey"-10) //NaN
// console.log("10"/8) //1.25 // can give decimal 
// console.log("10"%6) //4
// console.log("2"**8);// 2 ki power 8
// console.log(4<"8"); // can compare string and number 
// console.log(4<"hello"); // false
// console.log(4>""); // true coz "" is a falsy value and true or false mai true dom 
// console.log("">4); // false

//TRUTHY Value ------> rest all other than falsy value is truthy
//FALSY Value ------> Undefine , null , 0 , -0 , 0n , "" . NaN , false , document.all

// console.log(" ">""); // " " is truthy and ""is falsy 


//--------> == and === and != and !==
// console.log(8=="8"); // true , checks only the value
// console.log(8==="8"); // false , also check datatype strictly checking
//!! is used to check the thruty and falsy value 

//--------> if else 
    // && , || , !(Reverses a value, so true becomes false)

//--------> Ternary Operators 
// ? :
// true ? print this if true : print this if false
// condition ? valueIfTrue : valueIfFalse



































