// Get elements
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
// Load saved tasks when page opens
document.addEventListener("DOMContentLoaded", loadTasks);
// Add new task 
function addTask() {
    const taskText = taskInput.value.trim(); // get input value
    if (taskText === "") {
        alert("Please enter a task");
        return;
    }
    createTask(taskText); // show task in UI
    saveTask(taskText);  // save in localStorage
    taskInput.value = ""; // clear input
    taskInput.focus(); // focus back
}
// Create task UI
function createTask(taskText) {
    const li = document.createElement("li");  // create li
    li.innerHTML = `
        <span class="task-text">${taskText}</span>
        <div class="actions">
            <button class="edit-btn">Edit</button>
            <button class="complete-btn">✓</button>
            <button class="delete-btn">✕</button>
        </div>
    `;
    // Complete task
    li.querySelector(".complete-btn").addEventListener("click", () => {
        li.classList.toggle("completed");  // mark done
        updateStorage();
    });
    // Delete task
    li.querySelector(".delete-btn").addEventListener("click", () => {
        li.remove();
        updateStorage();
    });
    // Edit task
    li.querySelector(".edit-btn").addEventListener("click", () => {
        const span = li.querySelector(".task-text");
        const newTask = prompt("Edit task:", span.textContent);
        if (newTask && newTask.trim() !== "") {
            span.textContent = newTask;
            updateStorage();
        }
    });
    taskList.appendChild(li);  // add to list
}
// Save task to localStorage
function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
// Load tasks
function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => createTask(task));
}
// Update storage after changes
function updateStorage() {
    let tasks = [];
    document.querySelectorAll(".task-text").forEach(t => {
        tasks.push(t.textContent);
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
// Enter key support
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});
// Dark Mode toggle
const darkBtn = document.getElementById("darkModeBtn");
darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});
// Clock
function updateClock() {
    const clock = document.getElementById("clock");
    const now = new Date();
    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();
    // Pad the minutes and seconds with leading zeros, if required
    m = (m < 10 ? "0" : "") + m;
    s = (s < 10 ? "0" : "") + s;
    // Choose either "AM" or "PM" as appropriate
    let timeOfDay = (h < 12)? "AM" : "PM";
    // Convert the hours component to 12-hours format if needed
    h = (h > 12)? h - 12 : h;
    h = (h === 0)?  12 : h;
    clock.textContent = `${h}:${m}:${s} ${timeOfDay}`;
}
// run clock every second
setInterval(updateClock, 1000);
updateClock();