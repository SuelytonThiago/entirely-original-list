import Task from './Task.js';

const addBtn = document.getElementById("add-button");
const input = document.getElementById("input");
const tasksContainer = document.getElementById("tasks-container");
const progress = document.getElementById("progress");
const taskCounter = document.getElementById("task-counter");

let tasks = [];

const saveTasks = () => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

const addTask = (value) => {
    const task = new Task(value);
    tasks.push(task);
    saveTasks();
}

const loadTasks = () => {
    tasks = JSON.parse(localStorage.getItem("tasks")) || [];
}

const getTasksCompleted = () => {
    return tasks.filter(task => task.completed === true);
}

const progressCalc = () => {
    progress.style.width = `${(getTasksCompleted().length / tasks.length) * 100}%`;
}

const renderTasks = () => {
    progressCalc();
    tasksContainer.innerHTML = "";
    addBtn.classList.add("btn-disabled");
    addBtn.disabled = true;

    taskCounter.textContent = `${getTasksCompleted().length} de ${tasks.length} concluidas`

    tasks.forEach((task) => {
        tasksContainer.innerHTML +=
            `
            <article class="task">
            <div class="content ${task.completed ? "completed" : ""}" id=${task.id}>
                <i class="fa-regular ${task.completed ? "fa-circle-check" : "fa-circle"}"></i>
                <p>${task.value}</p>
            </div>
            <button class="delete-button" id=${task.id}>
                <i class="fa-regular fa-trash-can"></i>
            </button>
            </article>
            `
    });
}

const deleteTask = (id) => {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

document.addEventListener("DOMContentLoaded", () => {
    loadTasks();
    renderTasks();
});

input.addEventListener("input", (event) => {
    if (event.target.value === "") {
        addBtn.disabled = true;
    } else {
        addBtn.disabled = false;
    }

});

addBtn.addEventListener("click", () => {
    if (input.value === "") return;
    addTask(input.value);
    input.value = "";
    renderTasks();
});

tasksContainer.addEventListener("click", (event) => {
    const deleteButton = event.target.closest(".delete-button");

    if (!deleteButton) return;
    deleteTask(deleteButton.id);
});

tasksContainer.addEventListener("click", (event) => {
    const updateButton = event.target.closest(".content");

    if (!updateButton) return;

    const task = tasks.find(task => task.id === updateButton.id);

    if (task.completed) {
        task.completed = false;
    } else {
        task.completed = true;
    }

    saveTasks();
    renderTasks();
})






