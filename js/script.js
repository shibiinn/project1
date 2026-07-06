
const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");


let tasks = [];



addTaskBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();
    const date = taskDate.value;

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    const task = {

        id: Date.now(),

        text: text,

        date: date,

        completed: false

    };

    tasks.push(task);

    taskInput.value = "";
    taskDate.value = "";

    renderTasks();

});


function renderTasks() {

    taskList.innerHTML = "";

    if (tasks.length === 0) {

        taskList.innerHTML = `
        
        <div class="empty-state">

            <div class="empty-icon">📝</div>

            <p>No tasks yet. Add one above!</p>

        </div>
        
        `;

        updateStats();

        return;
    }

    tasks.forEach(task => {

        const taskItem = document.createElement("div");

        taskItem.className = "task-item";

        taskItem.innerHTML = `

            <div class="task-info">

                <input
                    type="checkbox"
                    ${task.completed ? "checked" : ""}
                    onchange="toggleTask(${task.id})">

                <div>

                    <h3 class="${task.completed ? "completed" : ""}">
                        ${task.text}
                    </h3>

                    <small>${task.date || "No Due Date"}</small>

                </div>

            </div>

            <button class="delete-btn"
                onclick="deleteTask(${task.id})">

                Delete

            </button>

        `;

        taskList.appendChild(taskItem);

    });

    updateStats();

}


function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {

            task.completed = !task.completed;

        }

        return task;

    });

    saveTasks();

    renderTasks();

}



function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

    renderTasks();

}

// ===============================
// Statistics
// ===============================

function updateStats() {

    const total = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    const pending = total - completed;

    totalTasks.textContent = total;

    completedTasks.textContent = completed;

    pendingTasks.textContent = pending;

}


function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

function loadTasks() {

    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {

        tasks = JSON.parse(savedTasks);

    }

    renderTasks();

}



taskInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        addTaskBtn.click();

    }

});



loadTasks();