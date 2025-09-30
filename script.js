const inputField = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {
  let task = inputField.value;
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

  check.addEventListener("click", () => {
    taskCompleted(span);
  });

  deleteIcon.addEventListener("click", () => {
    deleteList(li);
  })

  li.appendChild(span);
  div.appendChild(check);
  div.appendChild(deleteIcon);
  li.appendChild(div);
  taskList.appendChild(li);
}

function taskCompleted(task) {
  task.style.textDecoration = "line-through";
}

function deleteList(li){
    li.remove();
}
