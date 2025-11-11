let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const pendingList = document.getElementById("pendingList");
const completedList = document.getElementById("completedList");
const searchInput = document.getElementById("searchInput");


function displayTasks() {
  pendingList.innerHTML = "";
  completedList.innerHTML = "";

  const searchValue = searchInput.value.toLowerCase();

  tasks.forEach(task => {
    if (!task.title.toLowerCase().includes(searchValue)) return;

    const li = document.createElement("li");
    li.className = "task-item";

    li.innerHTML = `
      <strong>${task.title}</strong>
      <p>${task.description || ""}</p>
      <small>Created: ${task.date}</small>
      <div class="task-buttons">
        ${!task.completed ? `<button class="complete-btn">Complete</button>` : ""}
        <button class="delete-btn">Delete</button>
      </div>
    `;

    
    if (!task.completed) {
      li.querySelector(".complete-btn").onclick = () => {
        task.completed = true;
        task.completedDate = new Date().toLocaleString();
        saveTasks();
      };
    }

    li.querySelector(".delete-btn").onclick = () => {
      tasks = tasks.filter(t => t !== task);
      saveTasks();
    };

    if (task.completed) {
      completedList.appendChild(li);
    } else {
      pendingList.appendChild(li);
    }
  });
}


function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}


document.getElementById("addTask").onclick = () => {
  const title = document.getElementById("taskTitle").value.trim();
  const desc = document.getElementById("taskDesc").value.trim();

  if (title === "") return alert("Task title is required!");

  tasks.push({
    title,
    description: desc,
    completed: false,
    date: new Date().toLocaleString()
  });

  document.getElementById("taskTitle").value = "";
  document.getElementById("taskDesc").value = "";

  saveTasks();
};


searchInput.onkeyup = displayTasks;


document.getElementById("toggleDark").onclick = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", document.body.classList.contains("dark"));
};


if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark");
}

displayTasks();
