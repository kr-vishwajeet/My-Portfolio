// Get saved tasks from Local Storage

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// Display Tasks

function displayTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        let li = document.createElement("li");

        let span = document.createElement("span");

        span.textContent = task.text;

        span.className = "task-text";

        if (task.completed) {
            span.classList.add("completed");
        }

        // Complete Task

        span.onclick = function() {

            tasks[index].completed = !tasks[index].completed;

            saveTasks();

        };


        // Delete Task

        let deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.className = "delete-btn";

        deleteBtn.onclick = function() {

            tasks.splice(index, 1);

            saveTasks();

        };


        li.appendChild(span);

        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

    document.getElementById("taskCount").textContent =
        "Total Tasks: " + tasks.length;

}


// Add Task

function addTask() {

    let input = document.getElementById("taskInput");

    let task = input.value.trim();

    if (task === "") {

        alert("Please enter a task!");

        return;

    }

    tasks.push({

        text: task,

        completed: false

    });

    input.value = "";

    saveTasks();

}


// Save Tasks

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();

}


// Clear All Tasks

function clearTasks() {

    if (confirm("Are you sure you want to delete all tasks?")) {

        tasks = [];

        saveTasks();

    }

}


// Press Enter to Add Task

document.getElementById("taskInput").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        addTask();

    }

});


// Display saved tasks when page loads

displayTasks();