let cardcontainer = document.querySelector(".card-container");
let campoBusca = document.querySelector("header input");


let dados=[];

async function iniciarBusca(){
    // 1. Pega o valor do campo de busca e converte para minúsculas para uma busca não sensível a maiúsculas/minúsculas.
    const termoBusca = document.getElementById("campo-busca").value.toLowerCase();

    // 2. Se os dados ainda não foram carregados, busca do data.json.
    if (dados.length === 0) {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
    }

    // 3. Filtra o array de dados, mantendo apenas os produtos cujo nome inclui o termo pesquisado.
    const dadosFiltrados = dados.filter(dado => {
        return dado.nome.toLowerCase().includes(termoBusca);
    });

    // 4. Limpa o contêiner de cards antes de renderizar os novos resultados.
    cardcontainer.innerHTML = '';

    // 5. Renderiza os cards com os dados filtrados.
    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados){
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.preço}<p>
        <p>${dado.descrição}<p>
        `;
        cardcontainer.appendChild(article);
    }
}