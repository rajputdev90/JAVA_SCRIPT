let addBtn=document.querySelector("#addBtn")
let editBtn=document.querySelector("#editBtn")
let dltBtn=document.querySelector("#dltBtn")
let listContainer = document.querySelector(".listContainer")

addBtn.addEventListener("click",()=>{
    let inp = document.querySelector("input")

    if(inp.value.trim()==""){
        alert("Enter the list First")
        return
        
    }


    listContainer.innerHTML+=`<div class="listItem">
                    <p>${inp.value}</p>
                    <div>
                        <button id="dltBtn">Delete</button>
                        <button id="editBtn">Edit</button>
                    </div>
                    
                </div>`

                inp.value=""
})