//------------------------------> Arrays
// in java script we can store any datatype of array

//-------------------------->Basic method in Arrays
//arr.push() - add vlue at end
//arr.pop() - remove value at end
//arr.shift() - remove value at strt
//arr.unshift() - add value at strt
//arr.length()

// let arr = ["10", "20" , "30"]
// console.log(arr.push())// gives legth of array
// console.log(arr.unshift())// gives legth of array

//--------------------------> Multidimenssion Array

// let arr = [[" 10", "20", "30"],
//             ["1","2"],
//             ["3","4","5","6","7","8"]]

//             for(let i =0;i<arr.length;i++){
//                 for(let j =0;j<arr[i].length;j++){
//                     console.log(arr[i][j])
//                 }
//             }

// let arr = [1,2,3,4,5,6,7,8,9,10]
//--------------------------> Original array mai change krte hai (Mutating Method)

//1. push()
//2. pop()
//3. shift()
//4. unshift()

//5. splice() - delete krega( from given index , kitne count tk )
// arr.splice(3,4)
// console.log(arr);
// arr.splice(3) //- 3 ke baad ke saare kr dega
// console.log(arr);

//6. reverse()- just reverse an array

//7. sort() - sort in ass order
// let arr = [1,2,3,4,6,2,7,9,6,3,2,10,14,12,16]
//it sort bu defalt in string using ascii value
// it is fucked up in js
// arr.sort();
// console.log(arr); // gives this [1, 10, 12, 14, 16, 2, 2, 2, 3, 3, 4, 6, 6, 7, 9]

// to get in perfect ase sorted we do this we call a fn by sort
// arr.sort((a,b)=>{
//     return a-b; // a-b gives in asc and b-a gives in decending
// })
// console.log(arr); // [1, 2, 2, 2, 3, 3, 4, 6, 6, 7, 9, 10, 12, 14, 16]

//--------------------------> New array return krta hai  (NON -Mutating Method)

//1. slice()- gives arr through [strt index, end index)
// let arr = [1,2,3,4,5,6,7,8,9,10]
// console.log(arr.slice(1,3));
// console.log(arr);// same duw to its non mutating

//2. concat()-2 array ko jod dena
// let arr1 =[99,90,98]
// console.log(arr.concat(arr1));

// neeche wale sab loops use krte hai
//3. map()- length mai change nhi krta
// let arr = [1,2,7,3,4,5,6,7,8,9,10]
// let res = arr.map((value,index)=>{
//     console.log(index);

//     return value===7
// })
// console.log(res);

//4. filter()- it can reduces the array length
// let arr = [1,2,7,3,4,7,5,6,7,8,9,10]
// let res = arr.filter((value)=>{
//     return value===7
// })
// console.log(res);

//5. flat()-- basically nested array ko ek poore simple array mai convert
// let nestedArr=[1,2,3,4,[5,6,7,8]]
// let res = nestedArr.map((value)=>{
//     console.log(value);

// })

// let nestedArr1=[1,2,3,4,[5,6,[7,8,[1,2,3,[2,3,4]]]]]
// let flat = nestedArr1.flat()
// console.log(flat);

// // ye sab ek level nested array tk flat krta hai to bypass this
// // pass .flat(no. of level)
// let flatlvl= nestedArr1.flat(2)
// console.log(flatlvl); // done

// // if u dont know how many lvl are there pass infinity
// let flatall= nestedArr1.flat(Infinity)
// console.log(flatall);

//--------------------------> Single Value return krta hai

//1. find()
// let arr =[1,2,3,4,5,6,7,8]
// let res = arr.find((val)=>{
//     return val ===2
// })
// console.log(res);

//2. findIndex()
// let arr =[1,2,3,4,5,6,7,8]
// let res = arr.findIndex((val)=>{
//     return val ===5
// })
// console.log(res);
//What does findIndex() return when no item matches? // ans it return -1

//3. includes() - check the if its exist or not
// let arr =[1,2,3,4,5,6,7,8]
// let res = arr.includes(6)
// console.log(res);

//4. indexOf() - resturn index of the value
// let arr =[1,2,3,4,5,6,7,8]
// let res = arr.indexOf(6)
// console.log(res);

//5. join()-
// let arr=["I" ,  "Love" , "Myself"]
// console.log(arr.join(" ")) // iske ( iske andr tum jo daloge wo aayega join krne prr)

//6. some()- ek bhi hoga toh return true else false
// let arr=["Dev","Akshita","Goral","Hardik","Aniket","RaJput"]
// let findName ="DeV"
// let res = arr.some((val)=>{
//     return val.toLowerCase() === findName.toLowerCase()
// })
// console.log(res);

//7. every() - ismai kya hai saare hi same hoge toh hi true hoga like saare hi dev hone chaiye toh its true else false
// let arr = ["Dev", "dev", "dev", "dev"];
// let findName = "dev"
// let res = arr.every((val)=>{
//     return val.toLowerCase()===findName.toLowerCase()
// })
// console.log(res);

//8. reduce()-
// let arr = [12,34,21,5,6,7,3,21]

// // how to do sum of array

// let sum =0;
// for(let i =0;i<arr.length;i++){
//     sum+=arr[i];
// }
// console.log(sum);

// // now go with reduce method

// let res = arr.reduce((accumulator , value)=>{
//     return accumulator +=value;
// } , 0)
// console.log(res);
