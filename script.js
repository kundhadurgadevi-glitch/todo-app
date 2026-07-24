const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filters = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Save to Local Storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display Tasks
function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if(currentFilter === "active")
            return !task.completed;

        if(currentFilter === "completed")
            return task.completed;

        return true;
    });

    filteredTasks.forEach((task,index)=>{

        const li = document.createElement("li");

        if(task.completed)
            li.classList.add("completed");

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="buttons">
                <button class="complete">${task.completed ? "Undo" : "Done"}</button>
                <button class="edit">Edit</button>
                <button class="delete">Delete</button>
            </div>
        `;

        // Complete
        li.querySelector(".complete").addEventListener("click",()=>{

            const realIndex = tasks.indexOf(task);
            tasks[realIndex].completed = !tasks[realIndex].completed;

            saveTasks();
            renderTasks();
        });

        // Edit
        li.querySelector(".edit").addEventListener("click",()=>{

            let updated = prompt("Edit Task",task.text);

            if(updated !== null && updated.trim() !== ""){
                const realIndex = tasks.indexOf(task);
                tasks[realIndex].text = updated;

                saveTasks();
                renderTasks();
            }
        });

        // Delete
        li.querySelector(".delete").addEventListener("click",()=>{

            const realIndex = tasks.indexOf(task);

            tasks.splice(realIndex,1);

            saveTasks();
            renderTasks();
        });

        taskList.appendChild(li);

    });

}

// Add Task
addBtn.addEventListener("click",()=>{

    const text = taskInput.value.trim();

    if(text==="")
        return;

    tasks.push({
        text:text,
        completed:false
    });

    taskInput.value="";

    saveTasks();

    renderTasks();

});

// Enter Key
taskInput.addEventListener("keypress",function(e){

    if(e.key==="Enter")
        addBtn.click();

});

// Filters
filters.forEach(button=>{

    button.addEventListener("click",()=>{

        filters.forEach(btn=>btn.classList.remove("active"));

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTasks();

    });

});

// Initial Load
renderTasks();