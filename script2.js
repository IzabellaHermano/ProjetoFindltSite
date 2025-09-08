//Cadastro de Tag
let tags = JSON.parse(localStorage.getItem("tags")) || []

function renderizar() {
    const lista = document.getElementById("lista")
    lista.innerHTML = ""

    tags.forEach((item, index) => {
        const li = document.createElement("li")

        const spanNome = document.createElement("span")
        spanNome.textContent = `○ ${item.nome}`
        li.appendChild(spanNome)

        const spanDescricao = document.createElement("p")
        spanDescricao.textContent = `○ ${item.descricao}`
        li.appendChild(spanDescricao)

        const divBotoes = document.createElement("div")
        divBotoes.className = "botoes"

        const btnEditar = document.createElement("button")
        btnEditar.textContent = "Editar"
        btnEditar.onclick = () => editarTag(index)

        const btnRemover = document.createElement("button")
        btnRemover.textContent = "Remover"
        btnRemover.onclick = () => removerTag(index)

        divBotoes.appendChild(btnEditar)
        divBotoes.appendChild(btnRemover)
        li.appendChild(divBotoes)

        lista.appendChild(li)
    })

    salvar()
}

function adicionarTag() {
    const inputNome = document.getElementById("nomeTag")
    const inputDescricao = document.getElementById("descricaoTag")

    const nome = inputNome.value.trim()
    const descricao = inputDescricao.value.trim()

    if (nome === "" || descricao === "") return alert("Preencha ambos os campos!")

    tags.push({ nome, descricao })
    inputNome.value = ""
    inputDescricao.value = ""
    renderizar()
}

function editarTag(index) {
    const novoNome = prompt("Novo nome da tag:", tags[index].nome)
    const novaDescricao = prompt("Nova descrição:", tags[index].descricao)

    if (novoNome && novaDescricao) {
        tags[index].nome = novoNome.trim()
        tags[index].descricao = novaDescricao.trim()
        renderizar()
    }
}

function removerTag(index) {
    if (confirm("Deseja remover esta tag?")) {
        tags.splice(index, 1)
        renderizar()
    }
}

function limparTudo() {
    if (confirm("Apagar todas as tags?")) {
        tags = []
        renderizar()
    }
}

function salvar() {
    localStorage.setItem("tags", JSON.stringify(tags))
}

renderizar()