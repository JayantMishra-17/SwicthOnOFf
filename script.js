let btn = document.getElementById("inputBtn");
let taskList = document.getElementById("taskList");
let displayOn = document.getElementById("displayOn");

let timer;

btn.addEventListener("click", () => {
  timer = setTimeout(() => {
    taskList.style.backgroundColor = "white";
    displayOn.textContent = "SWITCH ONN";
  }, 250);
});

btn.addEventListener("dblclick", () => {
  clearTimeout(timer);
  taskList.style.backgroundColor = "black";
});
