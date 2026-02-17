const input = document.getElementById("inputToDo");
const addBtn = document.getElementById("addBtn");
const toDoList = document.getElementById("toDoList");
const taskCount = document.getElementById("taskCount");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

//set save to storage
function saveToStorage(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

//Update count
function updateCount(){
    taskCount.textContent = tasks.length;
}

//render task on page
function renderTasks(){
    toDoList.innerHTML = "";

    tasks.forEach(taskText => {
        const li = document.createElement("li");
        li.textContent = taskText;
        li.style.cursor = "pointer"
        
        li.addEventListener("click", () => {
            li.style.textDecoration = li.style.textDecoration === "line-through" ? "none" : "line-through";
        })
   

        //remove button 
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "X";
        removeBtn.style.marginLeft = "10px";
        removeBtn.style.backgroundColor ="black";
        removeBtn.style.color ="white";
        removeBtn.style.width = "20px";

        removeBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            tasks = tasks.filter(task => task !== taskText);
            saveToStorage();
            renderTasks();
        })

        li.appendChild(removeBtn);
        toDoList.appendChild(li);

    });

    updateCount();
}

//add task
function addTask(){
    const taskText = input.value.trim();
    
    if(!taskText){
        alert("Enter a task");
        return;
    }

    //Check if task have been added before
    if(tasks.includes(taskText)){
        alert("Task already exist");
        return;
    }

    tasks.push(taskText);

    saveToStorage();
    renderTasks();

    input.value = "";
}
//add button
addBtn.addEventListener("click", addTask);

input.addEventListener("keydown", (e) => {
    if(e.key === "Enter"){
        addTask();
    }
})

//load task on page load
renderTasks();