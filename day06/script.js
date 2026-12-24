
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const clearBtn = document.getElementById("clearBtn");
const error = document.getElementById("error");

// Update task counter
function updateCount() {
    taskCount.textContent =
        "Total Tasks: " + taskList.children.length;
}

// Add a task
function addTask() {
    const taskName = taskInput.value.trim();

    if (taskName === "") {
        error.textContent = "Please enter a task!";
        return;
    }

    error.textContent = "";

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskName;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Done";

    completeBtn.addEventListener("click", function() {
        li.classList.toggle("completed");
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", function() {
        li.remove();
        updateCount();
    });

    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);

    taskList.appendChild(li);

    taskInput.value = "";

    updateCount();
}

// Add button event
addBtn.addEventListener("click", addTask);

// Enter key event
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Clear all tasks
clearBtn.addEventListener("click", function() {
    taskList.innerHTML = "";
    updateCount();
});
