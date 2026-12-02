const menu = document.querySelector('.menu');
const button = document.querySelector('.btn');
const input = document.querySelector('.input');  
const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
const counter = document.querySelector('.counter');
const filterBtn = document.querySelectorAll('.filter-btn');
let currentFilter = "all";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
  menu.innerHTML = "";

  let visibleTasks = tasks;
  if (currentFilter === "active") {
    visibleTasks = tasks.filter( (task) => task.done === false );
  }
  if (currentFilter === "done") {
    visibleTasks = tasks.filter( (task) => task.done === true );
  }
  visibleTasks.forEach(function (task) {
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = task.text;
    if (task.done === true) {
      span.classList.add("done");
    }
    li.append(span);
    
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удалить';
    li.append(deleteBtn);

    span.addEventListener("click", function () {
      task.done = !task.done;
      saveTasks();
      render();
    });

    deleteBtn.addEventListener("click", function (event) {
      const newIndex = tasks.indexOf(task);
      
      tasks.splice(newIndex, 1);   
      saveTasks();
      render();
    });

    
    
    
    menu.append(li);
  });
  
  const result = tasks.filter((task) => task.done === false );
  counter.textContent = "Осталось: " + result.length;
}

function addTask() {
  const text = input.value.trim();
  if (text === "") return;
  tasks.push({ text: text, done: false });
  input.value = "";
  saveTasks();
  render();
};

button.addEventListener("click", function() {
  addTask();
});


input.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    addTask();
  }
});

filterBtn.forEach(function (btn) {
  btn.addEventListener("click", function () {
    currentFilter = btn.dataset.filter;
    render()
  });
});

render();
