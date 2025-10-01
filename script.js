const inputField = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
load();
addBtn.addEventListener("click", addTask);

taskList.addEventListener("click", (e) => {
  if (e.target.classList.contains("bi-check-circle")) {
    e.target
      .closest("li")
      .querySelector("span")
      .classList.toggle("text-decoration-line-through");
      save();
  } else if(e.target.classList.contains("bi-trash")){
    e.target.closest("li").remove();
    save();
  }
});

function addTask() {
  let task = inputField.value;
  if (task === "") {
    return;
  }
  const li = document.createElement("li");
  li.className =
    "list-group-item d-flex justify-content-between align-items-center";

  const span = document.createElement("span");
  span.textContent = task;

  const div = document.createElement("div");
  div.className = "icon-container";

  const check = document.createElement("i");
  check.className = "bi bi-check-circle text-success";

  const deleteIcon = document.createElement("i");
  deleteIcon.className = "bi bi-trash text-danger delete-task";

  li.appendChild(span);
  div.appendChild(check);
  div.appendChild(deleteIcon);
  li.appendChild(div);
  taskList.appendChild(li);
  inputField.value = "";
  save();
}

function save() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({
      text: li.querySelector("span").textContent,
      completed: li.querySelector("span").classList.contains("text-decoration-line-through")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function load(){
  const data = JSON.parse(localStorage.getItem("tasks")) || [];

  data.forEach(task => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";

    const span = document.createElement("span");
    span.textContent = task.text;
    if(task.completed){
      span.classList.add("text-decoration-line-through");
    }

    const div = document.createElement("div");
    div.className = "icon-container";

    const check = document.createElement("i");
    check.className = "bi bi-check-circle text-success";

    const deleteIcon = document.createElement("i");
    deleteIcon.className = "bi bi-trash text-danger delete-task";

    div.appendChild(check);
    div.appendChild(deleteIcon);
    li.appendChild(span);
    li.appendChild(div);
    taskList.appendChild(li);
  });
}
