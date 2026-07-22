const input = document.querySelector("#input");
const addBtn = document.querySelector(".add")
const list = document.querySelector("#list");

let tasks = [];

function addToDo() {
    const task = input.value;
    if (task === "") {
        alert("No Task Entered");
        return;
    }
    tasks.push(task);
    input.value = "";
    renderToDo();
}

function renderToDo() {
    list.innerHTML = "";
    for (let i = 0; i < tasks.length; i++) {
        const liEle = createTodoItem(tasks[i]);
        list.appendChild(liEle);
    }
}

function createTodoItem(task) {
    let li = document.createElement("li");
    let span = document.createElement("span");
    span.textContent = task + " "; 
    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", function () {
        let newText = prompt("Edit your task:", task);
        if (newText !== null && newText !== "") {
            const itemIndex = tasks.indexOf(task);
            tasks[itemIndex] = newText;
            renderToDo();
        }
    });
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
        const itemIndex = tasks.indexOf(task);
        tasks.splice(itemIndex, 1);
        renderToDo();
    });
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    return li;
}

addBtn.addEventListener('click', addToDo);
