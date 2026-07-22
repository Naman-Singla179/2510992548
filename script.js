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
    li.textContent = task;

    li.addEventListener("click", function () {
        const itemIndex = tasks.indexOf(task);
        tasks.splice(itemIndex, 1);
        renderToDo();
    });
    return li;
}

addBtn.addEventListener('click', addToDo);