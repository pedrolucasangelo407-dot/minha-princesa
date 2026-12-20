

// ========================================
// MINHA PRINCESA ESTRESSADINHA 💛💙
// Script principal do site
// ========================================


// ELEMENTOS PRINCIPAIS
const botaoEntrar = document.getElementById("botao-entrar");

const botoesCards = document.querySelectorAll(".card");

const paginas = document.querySelectorAll(".pagina");

const botoesVoltar = document.querySelectorAll(".botao-voltar");

const botaoSurpresa = document.getElementById("botao-surpresa");

const mensagemSecreta = document.getElementById("mensagem-secreta");


// ========================================
// ENTRAR NO SITE
// ========================================

if (botaoEntrar) {
    botaoEntrar.addEventListener("click", () => {
        const menu = document.getElementById("menu");

        if (menu) {
            menu.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
}


// ========================================
// ABRIR UMA PÁGINA
// ========================================

function abrirPagina(id) {

    // Esconde todas as páginas
    paginas.forEach((pagina) => {
        pagina.hidden = true;
    });

    // Encontra a página selecionada
    const paginaSelecionada = document.getElementById(id);

    if (paginaSelecionada) {

        paginaSelecionada.hidden = false;

        // Volta a rolagem para o início da seção
        paginaSelecionada.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }
}


// ========================================
// CLIQUE NOS CARTÕES
// ========================================

botoesCards.forEach((card) => {

    card.addEventListener("click", () => {

        const destino = card.dataset.target;

        if (destino) {
            abrirPagina(destino);
        }

    });

});


// ========================================
// BOTÕES DE VOLTAR
// ========================================

botoesVoltar.forEach((botao) => {

    botao.addEventListener("click", () => {

        // Esconde todas as páginas
        paginas.forEach((pagina) => {
            pagina.hidden = true;
        });

        // Volta ao menu
        const menu = document.getElementById("menu");

        if (menu) {
            menu.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// ========================================
// CORAÇÕES ANIMADOS
// ========================================

function criarCoracoes(quantidade = 24) {

    // Respeita a configuração de acessibilidade
    const movimentoReduzido = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (movimentoReduzido) return;

    const simbolos = ["💛", "💙"];

    for (let i = 0; i < quantidade; i++) {

        const coracao = document.createElement("span");

        coracao.classList.add("coracao-animado");

        coracao.textContent =
            simbolos[Math.floor(Math.random() * simbolos.length)];

        // Posição horizontal aleatória
        coracao.style.left = Math.random() * 100 + "vw";

        // Tamanho aleatório
        coracao.style.fontSize =
            Math.random() * 15 + 15 + "px";

        // Duração aleatória
        coracao.style.animationDuration =
            Math.random() * 3 + 3 + "s";

        document.body.appendChild(coracao);

        // Remove depois da animação
        coracao.addEventListener("animationend", () => {
            coracao.remove();
        });

    }

}


// ========================================
// BOTÃO SURPRESA
// ========================================

if (botaoSurpresa && mensagemSecreta) {

    botaoSurpresa.addEventListener("click", () => {

        // Revela a mensagem
        mensagemSecreta.hidden = false;

        // Altera o botão
        botaoSurpresa.textContent = "Surpresa revelada! 💛";

        // Impede vários cliques
        botaoSurpresa.disabled = true;

        // Solta corações
        criarCoracoes(30);

    });

}


// ========================================
// ESTADO INICIAL DO SITE
// ========================================

// Mantém todas as páginas internas escondidas
paginas.forEach((pagina) => {
    pagina.hidden = true;
});

// Mantém a surpresa escondida
if (mensagemSecreta) {
    mensagemSecreta.hidden = true;
}
