let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

window.onload = () => displayTasks();

// ADD TASK
function addTask() {
  let input = document.getElementById("taskInput");
  let text = input.value.trim();

  if (text === "") return;

  tasks.push({ text, completed: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));

  input.value = "";
  displayTasks();
}

// DISPLAY TASKS
function displayTasks() {
  let list = document.getElementById("taskList");
  let count = document.getElementById("taskCount");

  list.innerHTML = "";

  let filtered = tasks.filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  filtered.forEach((task, index) => {
    let li = document.createElement("li");

  li.innerHTML = `
  <span class="task-text ${task.completed ? 'completed' : ''}" 
        onclick="toggleTask(${index})">
        ${task.text}
  </span>

  <div class="actions">
    <button class="edit-btn" onclick="editTask(${index})">✏️</button>
    <button class="delete-btn" onclick="deleteTask(${index})">🗑</button>
  </div>
`;

    list.appendChild(li);
  });

  count.innerText = `Total: ${tasks.length}`;
}

// TOGGLE COMPLETE
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

// DELETE
function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

// EDIT
function editTask(index) {
  let newText = prompt("Edit task:", tasks[index].text);
  if (newText) {
    tasks[index].text = newText;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
  }
}

// FILTER
function filterTasks(type) {
  filter = type;
  displayTasks();
}

// DARK MODE
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}