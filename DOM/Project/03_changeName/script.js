let arrName = [ "Dev", "Rahul", "Akshita" , "Liplipi" , " Rajput" ,"Goral" ,"Hardik", "Aniket", "Saksham" , "Rohan"]
let btn = document.querySelector("button")
let container = document.querySelector(".container")

let randomColor = () =>{
let r = Math.floor(Math.random()*256)
let g = Math.floor(Math.random()*256)
let b = Math.floor(Math.random()*256)
return `rgb(${r},${g},${b})`
}

let position = ()=>{
    let x = Math.floor(Math.random()*500)
    let y = Math.floor(Math.random()*1000)
    return [x,y]
}

btn.addEventListener("click", ()=>{
let random = Math.floor(Math.random()*arrName.length);
let h1=document.createElement("h1")
// let res = position()
let [x,y]=position()

h1.textContent = arrName[random]
h1.style.color = randomColor()
// h1.style.top =`${res[0]}px`
h1.style.top =`${x}px`
// h1.style.left =`${res[1]}px`
h1.style.left =`${y}px`



container.appendChild(h1)
})
