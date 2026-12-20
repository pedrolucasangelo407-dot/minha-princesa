
/* ========================================
   MINHA PRINCESA ESTRESSADINHA 💛💙
======================================== */

// ELEMENTOS
const botaoEntrar = document.getElementById("botao-entrar");

const botoesCards = document.querySelectorAll(".cartao");

const paginas = document.querySelectorAll(".pagina");

const botoesVoltar = document.querySelectorAll(".botao-voltar");

const botaoSurpresa = document.getElementById("botao-surpresa");

const mensagemSecreta = document.getElementById("mensagem-secreta");


// ========================================
// ENTRAR NO MENU
// ========================================

if (botaoEntrar) {
    botaoEntrar.addEventListener("click", () => {
        document.getElementById("menu")?.scrollIntoView({
            behavior: "smooth"
        });
    });
}


// ========================================
// ABRIR PÁGINAS
// ========================================

function abrirPagina(id) {

    paginas.forEach(pagina => {
        pagina.hidden = true;
    });

    const paginaSelecionada = document.getElementById(id);

    if (!paginaSelecionada) {
        console.error("Página não encontrada:", id);
        return;
    }

    paginaSelecionada.hidden = false;

    // Pequeno atraso para garantir que a página já esteja visível
    requestAnimationFrame(() => {
        paginaSelecionada.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
}


// ========================================
// CLIQUE NOS CARTÕES
// ========================================

botoesCards.forEach(cartao => {

    cartao.addEventListener("click", () => {

        const destino = cartao.dataset.target;

        abrirPagina(destino);

    });

});


// ========================================
// VOLTAR AO MENU
// ========================================

botoesVoltar.forEach(botao => {

    botao.addEventListener("click", () => {

        paginas.forEach(pagina => {
            pagina.hidden = true;
        });

        document.getElementById("menu")?.scrollIntoView({
            behavior: "smooth"
        });

    });

});


// ========================================
// CORAÇÕES ANIMADOS
// ========================================

function criarCoracoes(quantidade = 24) {

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const simbolos = ["💛", "💙"];

    for (let i = 0; i < quantidade; i++) {

        const coracao = document.createElement("span");

        coracao.classList.add("coracao-animado");

        coracao.textContent =
            simbolos[Math.floor(Math.random() * simbolos.length)];

        coracao.style.left = Math.random() * 100 + "vw";

        coracao.style.fontSize =
            Math.random() * 15 + 15 + "px";

        coracao.style.animationDuration =
            Math.random() * 3 + 3 + "s";

        document.body.appendChild(coracao);

        coracao.addEventListener("animationend", () => {
            coracao.remove();
        });

    }

}


// ========================================
// SURPRESA
// ========================================

if (botaoSurpresa && mensagemSecreta) {

    botaoSurpresa.addEventListener("click", () => {

        mensagemSecreta.hidden = false;

        botaoSurpresa.textContent = "Surpresa revelada! 💛";

        botaoSurpresa.disabled = true;

        criarCoracoes(30);

    });

}


// ========================================
// ESTADO INICIAL
// ========================================

paginas.forEach(pagina => {
    pagina.hidden = true;
});

if (mensagemSecreta) {
    mensagemSecreta.hidden = true;
}

console.log("Site carregado corretamente! 💛💙");
console.log("Cartões encontrados:", botoesCards.length);
