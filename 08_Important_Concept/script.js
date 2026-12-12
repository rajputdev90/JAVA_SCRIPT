
//------------------------------> IMPORTANT CONCEPT TO KNOW

//------------->Spread Operator
// its just copy the reference datatype okay

// let arr =[1,2,3]
// let arr2=[4,5,6]

// let arr3=[...arr,...arr2]
// console.log(arr3)

//-------------> DeStructuring 

// let bag ={
//     book1:"maths",
//     book2:"science",
//     book3:"physics",
//     book4:"hindi"
// };

// console.log(bag.book1,bag.book2,bag.book4);

// //better way 
// let{book1,book2,book4}=bag

// console.log(book1,book2,book4);


// const student = {
//     id: 101,
//     name: "Aarav Sharma",
//     age: 19,
//     gender: "Male",
//     isEnrolled: true,

//     education: {
//         college: "Vedam University",
//         degree: "B.Tech",
//         branch: "Computer Science (AI)",
//         semester: 1,
//         cgpa: 8.9,

//         marks: {
//             mathematics: 46,
//             java: 48,
//             webDevelopment: 45,
//             communication: 42
//         }
//     },

//     contact: {
//         email: "aarav@example.com",
//         phone: "9876543210",

//         address: {
//             city: "Pune",
//             state: "Maharashtra",
//             country: "India",
//             pincode: 411001
//         }
//     },

//     skills: [
//         "HTML",
//         "CSS",
//         "JavaScript",
//         "Java",
//         "React"
//     ],

//     projects: [
//         {
//             title: "Expense Tracker",
//             technology: ["React", "Supabase"],
//             completed: true
//         },
//         {
//             title: "Portfolio Website",
//             technology: ["HTML", "CSS", "JavaScript"],
//             completed: false
//         },
//         {
//             title: "School Management System",
//             technology: ["React", "Node.js", "MongoDB"],
//             completed: true
//         }
//     ],

//     socialLinks: {
//         github: "github.com/aarav",
//         linkedin: "linkedin.com/in/aarav",
//         instagram: "instagram.com/aarav"
//     },

//     preferences: {
//         theme: "dark",
//         language: "English",
//         notifications: {
//             email: true,
//             sms: false,
//             push: true
//         }
//     },

//     hobbies: ["Coding", "Gaming", "Travelling"],

//     internship: null
// };

// // let {education, skills, projects}=student;
// let {education: college,semester, skills, projects}=student; // now educatin become destructuring object 
// // console.log(education,skills,projects);
// console.log(semester,college,skills,projects);




//---------------------------------> (HOF)- higer order function

// a function which return another function
// let a =()=>{
//     return ()=>{}
// }
// console.log(a())

// functions which accept funtions itself 
// let b =(fn)=>{
//     fn()
//     // console.log(fn);
//     return 10;
// }

// here which function u pass will become a call back function
// b(()=>{
//     console.log("meko call kra funstion ke andr")
// })

//any function which accept or return a function , its paent function become a HOF function

//all these fn are called callback fn 
// Array.map((=>{}))
// Array.forEach((=>{}))
// Array.reduce((=>{}))
//....etcetc





//---------------------------------> pune and impure function

//--->pure voh fn jo aapne block ke hi variable ko use kre only
//--->pure voh fn jo aapne block ke alawa bhr ke variable ko bhi use kre 





//---------------------------------> rest operator
// only work in function ( to accept bache hue arguments)

function a(a, b, ...rest) {
    console.log(a, b, rest)
    console.log(a, b, ...rest) // ye hai spread operator itsjust copy all the element of the array
}
a(1,2,3,4,4,5,34,3,5,5,5,5,4,3,2,2)
