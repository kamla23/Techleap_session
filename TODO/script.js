const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const completedList = document.getElementById("completedList");

// Load saved tasks
document.addEventListener("DOMContentLoaded", loadTasks);

addBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") return;

  createTaskElement(taskText, false);
  saveTask(taskText, false);

  taskInput.value = "";
}

function createTaskElement(text, isCompleted) {
  const li = document.createElement("li");
  li.textContent = text;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.classList.add("delete-btn");

  deleteBtn.addEventListener("click", function() {
    li.remove();
    removeTask(text);
  });

  li.addEventListener("click", function() {
    li.classList.toggle("completed");
    moveTask(li);
    updateStorage();
  });

  li.appendChild(deleteBtn);

  if (isCompleted) {
    li.classList.add("completed");
    completedList.appendChild(li);
  } else {
    todoList.appendChild(li);
  }
}

function moveTask(li) {
  if (li.classList.contains("completed")) {
    completedList.appendChild(li);
  } else {
    todoList.appendChild(li);
  }
}

function saveTask(text, isCompleted) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push({ text, isCompleted });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function removeTask(text) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(task => task.text !== text);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStorage() {
  const allTasks = [];

  document.querySelectorAll("#todoList li").forEach(li => {
    allTasks.push({ text: li.firstChild.textContent, isCompleted: false });
  });

  document.querySelectorAll("#completedList li").forEach(li => {
    allTasks.push({ text: li.firstChild.textContent, isCompleted: true });
  });

  localStorage.setItem("tasks", JSON.stringify(allTasks));
}

function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach(task => {
    createTaskElement(task.text, task.isCompleted);
  });
}