const inputItem = document.getElementById("inputItem");
const btnAdicionar = document.getElementById("btnAdicionar");
const lista = document.getElementById("lista");
const divAlerta = document.getElementById("divAlerta");

function adicionarItem() {
    const texto = inputItem.value.trim();

    // VALIDAÇÃO
    if (texto === "") {
        divAlerta.innerHTML = `
            <div class="alert alert-danger">
                <strong>Erro!</strong> Digite o nome de um item.
            </div>
        `;
        return;
    }

    // LIMPA ALERTA
    divAlerta.innerHTML = "";

    // CRIA ITEM
    const li = document.createElement("li");
    li.classList.add("list-group-item");
    li.textContent = texto;

    // CLIQUE SIMPLES → MARCAR COMO COMPRADO
    li.addEventListener("click", () => {
        li.classList.toggle("comprado");
    });

    // DUPLO CLIQUE → REMOVER ITEM
    li.addEventListener("dblclick", () => {
        li.remove();
    });

    // ADICIONA À LISTA
    lista.appendChild(li);

    // LIMPA INPUT
    inputItem.value = "";
    inputItem.focus();
}

// CLIQUE NO BOTÃO
btnAdicionar.addEventListener("click", adicionarItem);

// TECLA ENTER
inputItem.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        adicionarItem();
    }
});
