const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const categorySelect = document.getElementById("categorySelect");
const filterCategory = document.getElementById("filterCategory");
const todoList = document.getElementById("todoList");
const remaining = document.getElementById("remaining");
const clearCompleted = document.getElementById("clearCompleted");

let tasks = [];

/* ============================= */
/* EVENTOS */
/* ============================= */

addBtn.addEventListener("click", addTask);
filterCategory.addEventListener("change", render);
clearCompleted.addEventListener("click", clearDone);

/* Enter também cadastra */
taskInput.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        addTask();
    }
});

/* ============================= */
/* FUNÇÕES */
/* ============================= */

function addTask(){

    // Limite de tarefas
    if(tasks.length >= 10){
        alert("Você só pode cadastrar até 10 tarefas!");
        return;
    }

    const text = taskInput.value.trim();

    if(text === ""){
        return;
    }

    const task = {
        id: Date.now(),
        text: text,
        category: categorySelect.value,
        done: false
    };

    tasks.push(task);

    // Limpa os campos
    taskInput.value = "";
    categorySelect.selectedIndex = 0;

    render();
}

function render(){

    todoList.innerHTML = "";

    let filter = filterCategory.value;

    let filteredTasks = 
        filter === "all"
        ? tasks
        : tasks.filter(t => t.category === filter);

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        // Lado esquerdo
        const left = document.createElement("div");
        left.className = "left";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;

        checkbox.addEventListener("click", function(event){
            task.done = event.target.checked;
            render();
        });

        const label = document.createElement("span");
        label.textContent = task.text;

        if(task.done){
            label.classList.add("done");
        }

        const cat = document.createElement("small");
        cat.textContent = task.category;

        left.appendChild(checkbox);
        left.appendChild(cat);
        left.appendChild(label);

        // Botões
        const controls = document.createElement("div");
        controls.className = "controls";

        const btnDelete = document.createElement("button");
        btnDelete.textContent = "Apagar";
        btnDelete.className = "delete";

        btnDelete.addEventListener("click", function(event){
            const id = task.id;
            tasks = tasks.filter(t => t.id !== id);
            render();
        });

        controls.appendChild(btnDelete);

        li.appendChild(left);
        li.appendChild(controls);

        todoList.appendChild(li);

    });

    // Contador
    const rest = tasks.filter(t => !t.done).length;
    remaining.textContent = rest + " tarefa(s) restante(s)";
}

function clearDone(){
    tasks = tasks.filter(t => !t.done);
    render();
}
