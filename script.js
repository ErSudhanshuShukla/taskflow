let main = document.createElement("main");
document.body.prepend(main);

/* nav */
let nav = document.createElement("nav");
nav.textContent = "📝 TaskFlow • Made by Sudhanshu";
nav.style.color = "#E6EDF3";
nav.style.display = "flex";
nav.style.justifyContent = "center";
nav.style.alignItems = "center";
nav.style.padding = "15px";
nav.style.fontWeight = "bold";
document.body.prepend(nav);
/* nav */

let container = document.createElement("div");
let input = document.createElement("input");
let addBtn = document.createElement("button");

main.append(container);
container.append(input, addBtn);

input.placeholder = "Enter Task";
addBtn.innerHTML = '<i class="ri-add-line"></i>';

document.body.style.backgroundColor = "black";
document.body.style.padding = "20px";

// task container
main.style.display = "flex";
main.style.flexDirection = "column";
main.style.alignItems = "center";
main.style.justifyContent = "center";
main.style.padding = "10px";
main.style.gap = "20px";

container.style.display = "flex";
container.style.gap = "10px";

// task input
input.style.padding = "10px 15px";
input.style.borderRadius = "10px";
input.style.fontSize = "20px";
input.style.width = "310px";
input.style.border = "1px solid #30363D";
input.style.backgroundColor = "#21262D";
input.style.color = "#E6EDF3";

// add task btn
addBtn.style.borderRadius = "100%";
addBtn.style.font = "20px";
addBtn.style.fontSize = "40px";
addBtn.style.display = "flex";
addBtn.style.alignItems = "center";
addBtn.style.justifyContent = "center";
addBtn.style.width = "50px";
addBtn.style.height = "50px";
addBtn.style.borderRadius = "100%";
addBtn.style.border = "1px solid #30363D";
addBtn.style.backgroundColor = "#F59E0B";

addBtn.addEventListener("click", () => {
  if (input.value.trim() === "") return;

  let task = document.createElement("div");
  main.append(task);

  task.style.border = "1px solid #30363D";
  task.style.display = "flex";
  task.style.flexDirection = "column";
  task.style.alignItems = "center";
  task.style.justifyContent = "center";
  task.style.padding = "20px";
  task.style.gap = "10px";
  task.style.width = "370px";
  task.style.background = "#161B22";
  task.style.color = "white";
  task.style.borderRadius = "10px";

  let text = document.createElement("h3");
  text.textContent = input.value;
  text.style.wordBreak = "break-word";

  let buttons = document.createElement("div");
  task.append(buttons);

  buttons.style.display = "flex";

  buttons.style.gap = "10px";

  let editBtn = document.createElement("button");
  editBtn.innerHTML = '<i class="ri-edit-line"></i>';

  editBtn.style.display = "flex";
  editBtn.style.alignItems = "center";
  editBtn.style.justifyContent = "center";
  editBtn.style.borderRadius = "10px";
  editBtn.style.padding = "5px";
  editBtn.style.fontSize = "25px";
  editBtn.style.width = "50px";
  editBtn.style.color = "white";
  editBtn.style.border = "1px solid #30363D";
  editBtn.style.backgroundColor = "#2388FF";

  let doneBtn = document.createElement("button");
  doneBtn.innerHTML = '<i class="ri-check-line"></i>';

  doneBtn.style.display = "flex";
  doneBtn.style.alignItems = "center";
  doneBtn.style.justifyContent = "center";
  doneBtn.style.borderRadius = "10px";
  doneBtn.style.padding = "5px";
  doneBtn.style.fontSize = "25px";
  doneBtn.style.width = "50px";
  doneBtn.style.color = "white";
  doneBtn.style.border = "1px solid #30363D";
  doneBtn.style.backgroundColor = "#22C55E";

  let deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = '<i class="ri-delete-bin-line"></i>';

  deleteBtn.style.display = "flex";
  deleteBtn.style.alignItems = "center";
  deleteBtn.style.justifyContent = "center";
  deleteBtn.style.borderRadius = "10px";
  deleteBtn.style.padding = "5px";
  deleteBtn.style.fontSize = "25px";
  deleteBtn.style.width = "50px";
  deleteBtn.style.color = "white";
  deleteBtn.style.border = "1px solid #30363D";
  deleteBtn.style.backgroundColor = "red";

  task.prepend(text);
  buttons.append(editBtn, doneBtn, deleteBtn);

  input.value = "";

  // edit task
  editBtn.addEventListener("click", () => {
    let edit = prompt("Edit Task", text.textContent);
    if (edit) text.textContent = edit;
  });

  doneBtn.addEventListener("click", () => {
    if (text.style.textDecoration === "line-through") {
      text.style.textDecoration = "none";
      doneBtn.innerHTML = '<i class="ri-check-line"></i>';
      doneBtn.style.backgroundColor = "#22C55E";
    } else {
      text.style.textDecoration = "line-through";
      doneBtn.innerHTML = '<i class="ri-arrow-go-back-line"></i>';
      doneBtn.style.backgroundColor = "orange";
    }
  });

  // delete task
  deleteBtn.addEventListener("click", () => {
    task.remove();
  });
});
