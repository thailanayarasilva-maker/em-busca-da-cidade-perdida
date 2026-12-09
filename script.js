const telaInicial = document.getElementById("tela-inicial");
const historia = document.getElementById("historia");
const texto = document.getElementById("texto");
const botoes = document.getElementById("botoes");

function iniciarAventura() {
    telaInicial.classList.add("esconder");
    historia.classList.remove("esconder");
    mostrarHistoria(1);
}

function mostrarHistoria(etapa) {
    botoes.innerHTML = "";

    if (etapa === 1) {
        texto.innerText = "Você encontra dois caminhos na floresta. Qual deseja seguir?";
        criarBotao("Seguir pelo rio", 2);
        criarBotao("Entrar na caverna", 3);
    }

    else if (etapa === 2) {
        texto.innerText = "Você segue o rio e encontra uma ponte antiga. Debaixo dela existe uma chave dourada!";
        criarBotao("Pegar a chave", 4);
        criarBotao("Voltar para a floresta", 1);
    }

    else if (etapa === 3) {
        texto.innerText = "Dentro da caverna você encontra uma porta misteriosa com um símbolo de sol.";
        criarBotao("Abrir a porta", 5);
        criarBotao("Voltar", 1);
    }

    else if (etapa === 4) {
        texto.innerText = "Com a chave dourada, você encontra um portão escondido. Você conseguiu chegar à Cidade Perdida!";
        criarBotao("Jogar novamente", 1);
    }

    else if (etapa === 5) {
        texto.innerText = "A porta se abre e revela um caminho secreto até a Cidade Perdida! Você venceu a aventura!";
        criarBotao("Jogar novamente", 1);
    }
}

function criarBotao(nome, etapa) {
    const botao = document.createElement("button");
    botao.innerText = nome;
    botao.onclick = function() {
        mostrarHistoria(etapa);
    };
    botoes.appendChild(botao);
}