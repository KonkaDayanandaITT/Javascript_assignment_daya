const input = document.querySelector("#taskInput")
const listCon = document.querySelector(".list-con")
const searchInput = document.querySelector("#searchInput");
const filterSelect = document.querySelector("#selectingTodo")
const todoList = document.getElementById("todoList")

let list = [];
let searchText =""

const hs = debounce ((e) => {
    searchText = e.target.value.toLowerCase();
    render(filterSelect.value);
},300);

searchInput.addEventListener("input",hs);

const savedList = JSON.parse(localStorage.getItem("list"));

if(savedList){
    list = savedList;
    
}
render(filterSelect.value);

function addTask(){
    const value = input.value.trim();
    if(value === ""){
        alert("you have to enter atleast something");
        return;
    }
    list.push({
    id : Date.now(),
    text : input.value,
    completed : false
    });
    input.value = "";
    saveList();
    render(filterSelect.value);
}


function render(filter = "all"){
    listCon.innerHTML ="";

    let filterList = list;
    if(filter === "completed"){
        filterList = list.filter(todo => todo.completed);
    }

    if(filter === "pending"){
        filterList = list.filter(todo => !todo.completed);
    }

    if(searchText){
        filterList = filterList.filter(todo =>
            todo.text.toLowerCase().includes(searchText)
        );
    }


    filterList.forEach(todo =>{
        const li = document.createElement("li")

        const ts = document.createElement("span");
        ts.innerText = todo.text;

        if(todo.completed){
            li.classList.add("checked");
        }
        ts.addEventListener("click", () => {
            toggle(todo.id)
        });

        const editBtn = document.createElement("button");
        editBtn.textContent = "edit";
        editBtn.addEventListener("click", (e) =>{
            e.stopPropagation();
            editTodo(todo.id);
        });


        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "delete";

        deleteBtn.addEventListener("click",(e) =>{
            e.stopPropagation();
            deleteTodo(todo.id)
        });

        li.appendChild(ts)
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);
        listCon.appendChild(li);
    });
}


function toggle(id){
    list = list.map(todo =>{
        if(todo.id === id){
           todo.completed = !todo.completed;
        }
        
        return todo;
    });

    saveList();
    render(filterSelect.value);
}


function deleteTodo(id){
    list = list.filter(todo => todo.id !== id);
    saveList();
    render(filterSelect.value);
}


function saveList(){
    localStorage.setItem("list",JSON.stringify(list));
}


filterSelect.addEventListener("change",() => {
    render(filterSelect.value);
});


function editTodo(id){
   const todo = list.find(t => t.id == id);
   if(!todo){
    return;
   }

   const update = prompt("Edit task", todo.text);

   if (update === null){
    return ;
   }

   if(update.trim() === ""){
    alert("cannot be empty");
    return;
   }
   todo.text = update.trim();
   saveList();
   render(filterSelect.value)

}

function debounce (fn,delay){
    let timer;
    return function(...args){
        clearTimeout(timer);
    
    timer = setTimeout(() =>{
        fn.apply(this,args);
    }, delay)
    };
}

