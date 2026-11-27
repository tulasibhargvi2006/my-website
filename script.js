
const todoForm = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");

const emptyMessage = document.getElementById("emptyMessage");
const clearCompletedButton = document.getElementById("clearCompleted");

const STORAGE_KEY = "my-todo-tasks";

// Load saved tasks from localStorage
let tasks = [];

try {
    tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
} catch {
    tasks = [];
}

// Save tasks
function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {
    taskList.replaceChildren();

    tasks.forEach(function (task) {

        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Mark task completed");

        // Task text
        const taskText = document.createElement("span");
        taskText.className = "task-text";
        taskText.textContent = task.text;

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.setAttribute("aria-label", "Delete task");

        // Store task ID on the list item
        li.dataset.id = task.id;

        li.appendChild(checkbox);
        li.appendChild(taskText);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    // Update statistics
    totalCount.textContent = tasks.length;

    const completedTasks = tasks.filter(function (task) {
        return task.completed;
    });

    completedCount.textContent = completedTasks.length;

    // Show or hide empty message
    emptyMessage.style.display =
        tasks.length === 0 ? "block" : "none";
}

// Add a new task
todoForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        taskInput.focus();
        return;
    }

    const newTask = {
        id: Date.now().toString() + Math.random(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskInput.value = "";
    taskInput.focus();
});

// Complete or delete a task
taskList.addEventListener("click", function (event) {

    const taskItem = event.target.closest(".task-item");

    if (!taskItem) {
        return;
    }

    const taskId = taskItem.dataset.id;

    // Delete task
    if (event.target.classList.contains("delete-btn")) {

        tasks = tasks.filter(function (task) {
            return task.id !== taskId;
        });

        saveTasks();
        displayTasks();
    }
});

// Checkbox change
taskList.addEventListener("change", function (event) {

    if (!event.target.classList.contains("task-checkbox")) {
        return;
    }

    const taskItem = event.target.closest(".task-item");
    const taskId = taskItem.dataset.id;

    const task = tasks.find(function (task) {
        return task.id === taskId;
    });

    if (task) {
        task.completed = event.target.checked;
    }

    saveTasks();
    displayTasks();
});

// Clear completed tasks
clearCompletedButton.addEventListener("click", function () {

    tasks = tasks.filter(function (task) {
        return !task.completed;
    });

    saveTasks();
    displayTasks();
});

// Display saved tasks when the page opens
displayTasks();
