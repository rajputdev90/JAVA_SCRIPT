//Objects

// let student1= {
//     name: "Dev Rajput",
//     age: 15,
//     house_number: 67,
//     Street: "Civil Line 1st"
// }
// let student2= {
//     name: "Akshita",
//     age: 15,
//     house_number: 67,
//     Street: "Civil Line 1st"
// }
// let student3= {
//     name: "hardik",
//     age: 15,
//     house_number: 67,
//     Street: "Civil Line 1st"
// }

// let arr=[student1,"Student2","Student3"];
//     console.log(arr);
    

// let Student= {
//     name: "Dev Rajput",
//     age: 15,
//     house_number: 67,
//     Street: "Civil Line 1st"
// }
// // accssibility
// //1. dot notation
// console.log(Student.name); // dev rajput

// //2. bracket notation
// console.log(Student["name"]); // must be in String 

// //3. how to add or update or delete thing 
// Student.sport="F1" // add sports key and value f1
// Student.age = 90 // upddate the age value to 90
// delete Student.age

//--------------------------> nested obj 

// let Student= {
//     name: "Dev Rajput",
//     age: 15,
//     house_number: 67,
//     Street: "Civil Line 1st",
//     hobby:{
//         game:"bgmi",
//         id: 12346,
//     }
// }
// // delete Student.age

// //safe delete 
// // if(Student.age){
// //     delete Student.age
// // }

// console.log(Student.hobby.game)

// // to access all the keys of obj
// let res = Object.keys(Student)
// // console.log(res);
// for(let i =0;i<res.length;i++){
//     console.log(res[i]+":", Student[res[i]]);
    
// }
// //--------------------------------------forEach 
// //forEach ye bhi bs r=triversing ke liye use hota hai return nhi krta kuch bhi
// res.forEach((val)=>{
//     console.log(val+":" , Student[val]);
// })

// //--------------------------------------for in (in obj )
// // access the index value of array(in array)
// // for in in obj is udes to access the keys 
// for(let i in Student){
//     console.log([i]);
    
//} 


//--------------------------------------> Object Method
// mehod in object 

// let student= {
//     name: "dev",
//     age: 19,
//     sum : ()=>{
//         console.log("if keys ko function bna do toh wo method hota hai ");
        

//     }
// }
// console.log(student.sum());

// console.log( Object.entries(student))

// console.log( Object.keys(student))
// console.log( Object.values(student))


// Object.freeze(student)
// delete student.age // ye work nhi krega kyuki freez ho rakhi hai obj 

// console.log(student)







