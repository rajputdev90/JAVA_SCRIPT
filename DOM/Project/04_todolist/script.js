let addBtn = document.querySelector("#addBtn");
let editBtn = document.querySelector("#editBtn");
let dltBtn = document.querySelector("#dltBtn");
let listContainer = document.querySelector(".listContainer");
  let inp = document.querySelector("input");


addBtn.addEventListener("click", () => {
let inpValue = inp.value
  if (inp.value.trim() == "") {
    alert("Enter the list First");
    return;
  }

  let taskArr=[]
  taskArr.push(inpValue)
  console.log(taskArr);
  
  taskArr.forEach((val)=>{
    listContainer.innerHTML += `<div class="listItem">
                    <p>${val}</p>
                    <div>
                        <button id="dltBtn">Delete</button>
                        <button id="editBtn">Edit</button>
                    </div>
                    
                </div>`;
  })
  

  inp.value = "";
});
