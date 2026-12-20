
/* =========================================
   MINHA PRINCESA ESTRESSADINHA
   SISTEMA DE INTERAÇÕES
========================================= */


/* =========================================
   1. ELEMENTOS PRINCIPAIS
========================================= */

const botaoEntrar = document.getElementById("botao-entrar");

const cartoes = document.querySelectorAll(".cartao");

const paginas = document.querySelectorAll(".pagina");

const botoesVoltar = document.querySelectorAll(".botao-voltar");

const botaoSurpresa = document.getElementById("botao-surpresa");


/* =========================================
   2. BOTÃO DA TELA INICIAL
========================================= */

botaoEntrar.addEventListener("click", () => {

    document.getElementById("menu").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


/* =========================================
   3. ABRIR UMA SEÇÃO
========================================= */

function abrirPagina(id) {

    const paginaSelecionada = document.getElementById(id);

    if (!paginaSelecionada) {
        return;
    }

    // Esconde todas as páginas
    paginas.forEach((pagina) => {
        pagina.hidden = true;
    });

    // Mostra somente a página selecionada
    paginaSelecionada.hidden = false;

    // Leva a pessoa até o conteúdo
    setTimeout(() => {

        paginaSelecionada.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 100);

}


/* =========================================
   4. CLIQUE NOS CARTÕES
========================================= */

cartoes.forEach((cartao) => {

    cartao.addEventListener("click", () => {

        const destino = cartao.dataset.target;

        abrirPagina(destino);

    });

});


/* =========================================
   5. VOLTAR AO MENU
========================================= */

botoesVoltar.forEach((botao) => {

    botao.addEventListener("click", () => {

        // Esconde todas as páginas
        paginas.forEach((pagina) => {
            pagina.hidden = true;
        });

        // Volta para os cartões
        document.getElementById("menu").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


/* =========================================
   6. SISTEMA DE CORAÇÕES
========================================= */

function criarCoracoes() {

    const quantidade = 22;

    for (let i = 0; i < quantidade; i++) {

        const coracao = document.createElement("span");

        coracao.textContent = Math.random() > 0.5 ? "💛" : "💙";

        coracao.style.position = "fixed";

        coracao.style.left = Math.random() * 100 + "vw";

        coracao.style.bottom = "-30px";

        coracao.style.fontSize =
            (Math.random() * 16 + 15) + "px";

        coracao.style.pointerEvents = "none";

        coracao.style.zIndex = "9999";

        coracao.style.animation =
            `subirCoracao ${Math.random() * 2 + 3}s ease-out forwards`;

        document.body.appendChild(coracao);

        // Remove o elemento após a animação
        setTimeout(() => {
            coracao.remove();
        }, 5500);

    }

}


/* =========================================
   7. BOTÃO DA SURPRESA
========================================= */

if (botaoSurpresa) {

    botaoSurpresa.addEventListener("click", () => {

        criarCoracoes();

        botaoSurpresa.textContent = "Você é especial! 💛";

        botaoSurpresa.disabled = true;

    });

}


/* =========================================
   8. ANIMAÇÃO DOS CORAÇÕES
========================================= */

const estiloAnimacao = document.createElement("style");

estiloAnimacao.textContent = `

    @keyframes subirCoracao {

        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
        }

        15% {
            opacity: 1;
        }

        100% {
            transform: translateY(-110vh) rotate(35deg);
            opacity: 0;
        }

    }

`;

document.head.appendChild(estiloAnimacao);


/* =========================================
   9. INICIALIZAÇÃO
========================================= */

// Todas as páginas começam fechadas
paginas.forEach((pagina) => {
    pagina.hidden = true;
});
