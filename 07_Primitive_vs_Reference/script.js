// Not Primitive or Reference type store in heap memory 
// stack memory                    // heap memory 
// static                           // dynamic 

// Spread Operator -> ... (reference ki sarri values ko copy krna)

// let obj1 ={
//     name: " dev",
//     age: 19
// }

// let obj2 = {...obj1}
// obj2.name="Raj"
// ab hum ismai edit krege toh obj 1 change nhi hoga kyuki address copy nhi hua 

// console.log(obj1)
// console.log(obj2)


// Deep copy vs Shallow Copy 

let obj ={
    name:"dev",
    age:19,
    address:{
        location:"time-square",
        city:"NYC"
    }
}

let obj2={...obj} // Shallow copy -> level 1 copy

obj2.address.city="hii" // obj2 se change krne se kya hora hai address wale key ka address same hai obj and obj2 ka abhi bhi link hai dono

console.log(obj);
console.log(obj2);
