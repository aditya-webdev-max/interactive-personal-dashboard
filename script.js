// LOADER

window.addEventListener("load", () => {

  document.getElementById("loader")
  .style.display = "none";

});



// THEME

const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

  document.body.classList.toggle("light");

});



// TYPING EFFECT

const text = "Welcome Aditya 👋";

let index = 0;

function typingEffect(){

  if(index < text.length){

    document.getElementById("typingText")
    .innerHTML += text.charAt(index);

    index++;

    setTimeout(typingEffect,100);

  }

}

typingEffect();



// LIVE CLOCK

function updateClock(){

  const now = new Date();

  document.getElementById("clock")
  .innerText = now.toLocaleTimeString();

}

setInterval(updateClock,1000);

updateClock();



// TODO APP

const todoInput =
document.getElementById("todoInput");

const addTodo =
document.getElementById("addTodo");

const todoList =
document.getElementById("todoList");

window.onload = () => {

  const tasks =
  JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach(task => {

    createTask(task);

  });

};

addTodo.addEventListener("click", () => {

  const task = todoInput.value;

  if(task === "") return;

  createTask(task);

  saveTask(task);

  todoInput.value = "";

});

todoInput.addEventListener("keypress", (e) => {

  if(e.key === "Enter"){

    addTodo.click();

  }

});

function createTask(task){

  const li = document.createElement("li");

  li.innerHTML = `
    ${task}
    <button class="deleteBtn">Delete</button>
  `;

  todoList.appendChild(li);

  li.querySelector(".deleteBtn")
  .addEventListener("click", () => {

    li.remove();

    removeTask(task);

  });

}

function saveTask(task){

  let tasks =
  JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.push(task);

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );

}

function removeTask(task){

  let tasks =
  JSON.parse(localStorage.getItem("tasks")) || [];

  tasks = tasks.filter(t => t !== task);

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );

}



// QUOTES

const quotes = [

  "Consistency beats talent.",

  "Dream big and build bigger.",

  "Frontend is creativity with logic.",

  "Push yourself every day.",

  "Code. Debug. Repeat."

];

document.getElementById("quoteBtn")
.addEventListener("click", () => {

  const random =
  quotes[Math.floor(Math.random() * quotes.length)];

  document.getElementById("quote")
  .innerText = random;

});



// GALLERY

const mainImage =
document.getElementById("mainImage");

const galleryImages =
document.querySelectorAll(".gallery img");

galleryImages.forEach(img => {

  img.addEventListener("click", () => {

    mainImage.src = img.src;

    galleryImages.forEach(i => {

      i.classList.remove("active");

    });

    img.classList.add("active");

  });

});



// AUTO IMAGE SLIDER

let current = 0;

setInterval(() => {

  current++;

  if(current >= galleryImages.length){

    current = 0;

  }

  mainImage.src =
  galleryImages[current].src;

  galleryImages.forEach(img => {

    img.classList.remove("active");

  });

  galleryImages[current]
  .classList.add("active");

},3000);



// TERMINAL EFFECT

const terminalLines = [

  "> Initializing system...",

  "> Loading frontend modules...",

  "> Connecting UI components...",

  "> JavaScript ready...",

 "> Frontend dashboard initialized..."

];

let lineIndex = 0;

function terminalEffect(){

  if(lineIndex < terminalLines.length){

    const div =
    document.createElement("div");

    div.innerText =
    terminalLines[lineIndex];

    document.getElementById("terminalText")
    .appendChild(div);

    lineIndex++;

    setTimeout(terminalEffect,800);

  }

}

terminalEffect();



// PARTICLES

particlesJS("particles-js", {

  particles: {

    number: {
      value: 80
    },

    color: {
      value: "#00f0ff"
    },

    shape: {
      type: "circle"
    },

    opacity: {
      value: 0.5
    },

    size: {
      value: 3
    },

    move: {
      enable:true,
      speed:2
    }

  }

});