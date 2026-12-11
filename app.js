// 1. Get data from localStorage or empty list
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// 2. Get HTML elements
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");
const counter = document.getElementById("counter");

// 3. Current filter
let currentFilter = "all";

// 4. Save tasks
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 5. Add task
function addTask() {
  let text = input.value.trim();

  if (text === "") return;

  let task = {
    text: text,
    done: false
  };

  tasks.push(task);

  input.value = "";

  save();
  showTasks();
}

// 6. Show tasks
function showTasks() {

  // Clear old list
  list.innerHTML = "";

  // Filter tasks
  let filteredTasks = tasks.filter(function(task) {

    if (currentFilter === "pending") {
      return task.done === false;
    }

    if (currentFilter === "completed") {
      return task.done === true;
    }

    return true;
  });

  // If no tasks
  if (filteredTasks.length === 0) {
    list.innerHTML = "<li class='no-task'>No tasks found</li>";
  }

  // Display tasks
  for (let i = 0; i < filteredTasks.length; i++) {

    let task = filteredTasks[i];

    // Find original index
    let originalIndex = tasks.indexOf(task);

    let li = document.createElement("li");

    li.innerHTML = `
      <span>${task.text}</span>

      <div>
        <button onclick="doneTask(${originalIndex})">✔</button>
        <button onclick="deleteTask(${originalIndex})">❌</button>
      </div>
    `;

    // If completed
    if (task.done) {
      li.style.textDecoration = "line-through";
    }

    list.appendChild(li);
  }

  // Update counter
  counter.innerText =
    "Total: " + tasks.length +
    " | Pending: " + tasks.filter(t => !t.done).length +
    " | Completed: " + tasks.filter(t => t.done).length;
}

// 7. Mark task as completed / pending
function doneTask(index) {

  tasks[index].done = !tasks[index].done;

  save();
  showTasks();
}

// 8. Delete task
function deleteTask(index) {

  tasks.splice(index, 1);

  save();
  showTasks();
}

// 9. Add button
addBtn.onclick = addTask;

// 10. Filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {

  button.onclick = function() {

    // Change current filter
    currentFilter = button.dataset.filter;

    // Remove active from all buttons
    filterButtons.forEach(function(btn) {
      btn.classList.remove("active");
    });

    // Add active to clicked button
    button.classList.add("active");

    // Show filtered tasks
    showTasks();
  };
});

// 11. Show tasks when page loads
showTasks();