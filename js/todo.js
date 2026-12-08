"use strict";
const formEl = document.querySelector("#todoForm");
const inpEl = document.querySelector("#todoInp");
const list = document.querySelector(".todolist");
let tasks = JSON.parse(localStorage.getItem("tasks"));
formEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const taskValue = inpEl.value.trim();
  if (taskValue.trim() === "") {
    return;
  }
  tasks.push(taskValue);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  console.log(tasks);
  const liEl = document.createElement("li");
  liEl.className =
    "flex items-center justify-between gap-3 p-4 bg-[#f6f4ef] rounded-xl border border-gray-100 hover:border-[#84a98c] transition-all duration-300 cursor-pointer";
  liEl.textContent = taskValue;
  list.append(liEl);
  inpEl.value = "";
  const deleteBtn = document.createElement("button");
  deleteBtn.className =
    "bg-red-100 text-red-600 hover:bg-red-500 hover:text-white px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-300 shrink-0";
  deleteBtn.textContent = "Delete";
  liEl.append(deleteBtn);
  deleteBtn.addEventListener("click", (s) => {
    s.stopPropagation();
    liEl.remove();
  });
  liEl.addEventListener("click", () => {
    liEl.classList.toggle("completed");
  });
});
const all = document.querySelector(".allBtn");
const active = document.querySelector(".activeBtn");
const complBtn = document.querySelector(".completeBtn");
all.addEventListener("click", () => {
  const taskElements = list.children;
  for (let i = 0; i < taskElements.length; i++) {
    const li = taskElements[i];
    li.style.display = "";
  }
});
active.addEventListener("click", () => {
  const taskElements = list.children;
  for (let i = 0; i < taskElements.length; i++) {
    const li = taskElements[i];

    if (li.classList.contains("completed")) {
      li.style.display = "none";
    } else {
      li.style.display = "";
    }
  }
});
complBtn.addEventListener("click", () => {
  const taskElements = list.children;
  for (let i = 0; i < taskElements.length; i++) {
    const li = taskElements[i];
    if (li.classList.contains("completed")) {
      li.style.display = "";
    } else {
      li.style.display = "none";
    }
  }
});
