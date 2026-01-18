// Pega os elementos do HTML
const list = document.getElementById("list")
const addBtn = document.getElementById("add")

// Carrega as tarefas salvas no navegador
let tasks = JSON.parse(localStorage.getItem("tasks")) || []

// Evento do botão "Adicionar"
addBtn.addEventListener("click", addTask)

// Mostra as tarefas ao abrir o site
render()

// Função para adicionar um compromisso
function addTask(){
  // Pega os valores digitados
  const title = document.getElementById("title").value
  const date = document.getElementById("date").value
  const time = document.getElementById("time").value
  const priority = document.getElementById("priority").value

  // Se não tiver título, não adiciona
  if(title === "") return

  // Cria um objeto representando o compromisso
  const task = {
    title: title,
    date: date,
    time: time,
    priority: priority,
    done: false
  }

  // Adiciona no array
  tasks.push(task)

  // Salva no navegador
  save()

  // Atualiza a tela
  render()

  // Limpa os campos
  clear()
}

// Função que desenha os compromissos na tela
function render(){
  list.innerHTML = ""

  tasks.forEach((task, index)=>{
    const li = document.createElement("li")

    // Aplica a classe de prioridade e de concluído
    li.className = `${task.priority} ${task.done ? "done" : ""}`

    li.innerHTML = `
      <strong>${task.title}</strong><br>
      <small>${task.date || ""} ${task.time || ""}</small>

      <div class="actions">
        <button onclick="toggleDone(${index})">✔ Concluir</button>
        <button onclick="editTask(${index})">✏ Editar</button>
        <button onclick="removeTask(${index})">✖ Apagar</button>
      </div>
    `

    list.appendChild(li)
  })
}

// Marca ou desmarca como concluído
function toggleDone(index){
  tasks[index].done = !tasks[index].done
  save()
  render()
}

// Edita o nome do compromisso
function editTask(index){
  const novo = prompt("Editar compromisso:", tasks[index].title)
  if(novo){
    tasks[index].title = novo
    save()
    render()
  }
}

// Remove o compromisso
function removeTask(index){
  tasks.splice(index,1)
  save()
  render()
}

// Salva no localStorage
function save(){
  localStorage.setItem("tasks", JSON.stringify(tasks))
}

// Limpa os campos do formulário
function clear(){
  document.getElementById("title").value = ""
  document.getElementById("date").value = ""
  document.getElementById("time").value = ""
}
