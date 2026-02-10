let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function addTask() {
    const title = document.getElementById("taskTitle").value;
    const time = document.getElementById("taskTime").value;
    const priority = document.getElementById("taskPriority").value;

    if (title === "") {
        alert("Please enter a task");
        return;
    }

    const task = {
        id: Date.now(),
        title: title,
        time: time,
        priority: priority,
        completed: false
    };

    tasks.push(task);
    saveTasks();
    displayTasks();

    document.getElementById("taskTitle").value = "";
    document.getElementById("taskTime").value = "";
}

function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            task.completed = !task.completed;
        }
        return task;
    });

    saveTasks();
    displayTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    displayTasks();
}

function filterTasks(filter) {
    currentFilter = filter;
    displayTasks();
}

function displayTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(t => t.completed);
    } else if (currentFilter === "pending") {
        filteredTasks = tasks.filter(t => !t.completed);
    }

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        if (task.completed) li.classList.add("completed");

        const info = document.createElement("div");
        info.className = "task-info";
        info.innerHTML = `<strong>${task.title}</strong><br>
                          ${task.time ? task.time : ""} | ${task.priority}`;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.onclick = () => toggleTask(task.id);

        const delBtn = document.createElement("button");
        delBtn.className = "delete-btn";
        delBtn.innerText = "X";
        delBtn.onclick = () => deleteTask(task.id);

        li.appendChild(checkbox);
        li.appendChild(info);
        li.appendChild(delBtn);

        taskList.appendChild(li);
    });
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

displayTasks();
