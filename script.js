const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage
document.addEventListener("DOMContentLoaded", loadTasks);

addBtn.addEventListener("click", addTask);

function addTask() {
    let taskText = taskInput.value.trim();
    if (taskText === "") return alert("Please enter a task!");

    let task = { text: taskText, completed: false };
    saveTaskToLocal(task);
    renderTask(task);

    taskInput.value = "";
}

function renderTask(task) {
    let li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    let span = document.createElement("span");
    span.textContent = task.text;
    span.addEventListener("click", () => toggleTask(task.text, li));

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", () => deleteTask(task.text, li));

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

function toggleTask(text, li) {
    let tasks = getTasksFromLocal();
    tasks = tasks.map(t => t.text === text ? { ...t, completed: !t.completed } : t);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    li.classList.toggle("completed");
}

function deleteTask(text, li) {
    let tasks = getTasksFromLocal().filter(t => t.text !== text);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    li.remove();
}

function saveTaskToLocal(task) {
    let tasks = getTasksFromLocal();
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getTasksFromLocal() {
    return localStorage.getItem("tasks") ? JSON.parse(localStorage.getItem("tasks")) : [];
}

function loadTasks() {
    let tasks = getTasksFromLocal();
    tasks.forEach(task => renderTask(task));
}
