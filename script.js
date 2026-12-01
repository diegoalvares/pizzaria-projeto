// FILTROS DO CARDÁPIO

const botoesCategorias = document.querySelectorAll(".categoria-btn");

const pizzas = document.querySelectorAll(".pizza-card");

botoesCategorias.forEach((botao) => {

    botao.addEventListener("click", () => {

        // Identifica a categoria selecionada
        const categoriaSelecionada = botao.dataset.categoria;

        // Remove a classe ativa dos outros botões
        botoesCategorias.forEach((item) => {
            item.classList.remove("ativo");
        });

        // Ativa o botão selecionado
        botao.classList.add("ativo");

        // Filtra as pizzas
        pizzas.forEach((pizza) => {

            const categoriaPizza = pizza.dataset.categoria;

            if (
                categoriaSelecionada === "todas" ||
                categoriaSelecionada === categoriaPizza
            ) {
                pizza.classList.remove("oculto");
            } else {
                pizza.classList.add("oculto");
            }

        });

    });

});


// CARRINHO DE COMPRAS

const botoesAdicionar = document.querySelectorAll(".pizza-rodape button");

const itensCarrinho = document.querySelector("#itens-carrinho");

const subtotalElemento = document.querySelector("#subtotal");

const totalElemento = document.querySelector("#total");

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];


// NOTIFICAÇÃO DE PIZZA ADICIONADA

const notificacaoCarrinho = document.querySelector("#notificacao-carrinho");

let temporizadorNotificacao;

function mostrarNotificacao() {

    notificacaoCarrinho.classList.add("ativo");

    clearTimeout(temporizadorNotificacao);

    temporizadorNotificacao = setTimeout(() => {

        notificacaoCarrinho.classList.remove("ativo");

    }, 3000);

}


const botaoLimparCarrinho = document.querySelector("#limpar-carrinho");


// ADICIONAR PIZZAS AO CARRINHO

botoesAdicionar.forEach((botao, indice) => {

    botao.addEventListener("click", () => {

        const pizza = botao.closest(".pizza-card");

        const nome = pizza.querySelector("h3").textContent;

        const imagem = pizza.querySelector(".pizza-imagem img").src;

        const precoTexto = pizza.querySelector(".pizza-rodape strong").textContent;

        const preco = Number(
            precoTexto.replace("R$", "").replace(",", ".").trim()
        );

        const itemExistente = carrinho.find(item => item.nome === nome);

        if (itemExistente) {

            itemExistente.quantidade++;

        } else {

            carrinho.push({
            nome: nome,
            preco: preco,
            imagem: imagem,
            quantidade: 1
        });

        }

        atualizarCarrinho();
        
        mostrarNotificacao();

    });

});


// ATUALIZAR VISUAL DO CARRINHO


function atualizarCarrinho() {

    itensCarrinho.innerHTML = "";

    // CONTROLAR BOTÃO DE FINALIZAÇÃO

    const botaoFinalizar = document.querySelector("#finalizar-pedido");

    botaoFinalizar.disabled = carrinho.length === 0;
    
    botaoLimparCarrinho.disabled = carrinho.length === 0;


    // ATUALIZAR CONTADOR DO CARRINHO

    const contadorCarrinho = document.querySelector("#contador-carrinho");

    const quantidadeTotal = carrinho.reduce((total, item) => {
        return total + item.quantidade;
    }, 0);

    contadorCarrinho.textContent = quantidadeTotal;

    // SALVAR CARRINHO NO NAVEGADOR
    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    if (carrinho.length === 0) {

        itensCarrinho.innerHTML = `
            <p class="carrinho-vazio">
                Seu carrinho está vazio.
                Escolha uma pizza para começar!
            </p>
        `;

    }

    carrinho.forEach((item, indice) => {

        const elemento = document.createElement("div");

        elemento.classList.add("item-carrinho");
        
        elemento.innerHTML = `
            <img
                src="${item.imagem}"
                alt="${item.nome}"
                class="imagem-item-carrinho"
            >

            <div class="informacoes-item-carrinho">
                <h3>${item.nome}</h3>

                <div class="controle-quantidade">
                    <button class="diminuir-item" data-indice="${indice}">−</button>

                    <span>${item.quantidade}</span>

                    <button class="aumentar-item" data-indice="${indice}">+</button>
                </div>

                <strong>R$ ${(item.preco * item.quantidade).toFixed(2).replace(".", ",")}</strong>
            </div>

            <button class="remover-item" data-indice="${indice}">
                Remover
            </button>
        `;


        itensCarrinho.appendChild(elemento);

    });

    // REMOVER PRODUTOS DO CARRINHO

    
// REMOVER ITEM DO CARRINHO

const botoesRemover = document.querySelectorAll(".remover-item");

botoesRemover.forEach((botao) => {

    botao.addEventListener("click", () => {

        const indice = Number(botao.dataset.indice);

        carrinho.splice(indice, 1);

        atualizarCarrinho();

    });

});


// AUMENTAR QUANTIDADE

const botoesAumentar = document.querySelectorAll(".aumentar-item");

botoesAumentar.forEach((botao) => {

    botao.addEventListener("click", () => {

        const indice = Number(botao.dataset.indice);

        carrinho[indice].quantidade++;

        atualizarCarrinho();

    });

});


// DIMINUIR QUANTIDADE

const botoesDiminuir = document.querySelectorAll(".diminuir-item");

botoesDiminuir.forEach((botao) => {

    botao.addEventListener("click", () => {

        const indice = Number(botao.dataset.indice);

        carrinho[indice].quantidade--;

        if (carrinho[indice].quantidade <= 0) {
            carrinho.splice(indice, 1);
        }

        atualizarCarrinho();

    });

});


    // CALCULAR VALOR TOTAL

    const subtotal = carrinho.reduce((acumulador, item) => {
        return acumulador + (item.preco * item.quantidade);
    }, 0);

    subtotalElemento.textContent = `R$ ${subtotal.toFixed(2).replace(".", ",")}`;

    totalElemento.textContent = `R$ ${subtotal.toFixed(2).replace(".", ",")}`;

}


// FINALIZAR PEDIDO PELO WHATSAPP

const botaoFinalizar = document.querySelector("#finalizar-pedido");

const whatsappPizzaria = "5581979122333";

botaoFinalizar.addEventListener("click", () => {

    if (carrinho.length === 0) {

        alert("Seu carrinho está vazio! Escolha uma pizza primeiro.");

        return;

    }

    let mensagem = "Olá! Gostaria de fazer o seguinte pedido:\n\n";

    carrinho.forEach((item) => {

        mensagem += `🍕 ${item.nome}\n`;
        mensagem += `Quantidade: ${item.quantidade}\n`;
        mensagem += `Valor: R$ ${(item.preco * item.quantidade).toFixed(2).replace(".", ",")}\n\n`;

    });

    const subtotal = carrinho.reduce((acumulador, item) => {
        return acumulador + (item.preco * item.quantidade);
    }, 0);

    mensagem += `*TOTAL: R$ ${subtotal.toFixed(2).replace(".", ",")}*`;

    const link = `https://wa.me/${whatsappPizzaria}?text=${encodeURIComponent(mensagem)}`;

    window.open(link, "_blank");

});

atualizarCarrinho();


// MODAL DE CONFIRMAÇÃO

const modalLimpar = document.querySelector("#modal-limpar");

const botaoCancelarLimpeza = document.querySelector("#cancelar-limpeza");

const botaoConfirmarLimpeza = document.querySelector("#confirmar-limpeza");


// ABRIR MODAL

botaoLimparCarrinho.addEventListener("click", () => {

    modalLimpar.classList.add("ativo");

});


// CANCELAR LIMPEZA

botaoCancelarLimpeza.addEventListener("click", () => {

    modalLimpar.classList.remove("ativo");

});


// CONFIRMAR LIMPEZA

botaoConfirmarLimpeza.addEventListener("click", () => {

    carrinho = [];

    atualizarCarrinho();

    modalLimpar.classList.remove("ativo");

});


// FECHAR MODAL CLICANDO FORA DO CARD

modalLimpar.addEventListener("click", (evento) => {

    if (evento.target === modalLimpar) {
        modalLimpar.classList.remove("ativo");
    }

});


// FECHAR MODAL COM ESC

document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {
        modalLimpar.classList.remove("ativo");
    }

});

const botaoFazerPedido = document.querySelector(".botao-pedido");
const secaoCarrinho = document.querySelector("#carrinho");

botaoFazerPedido.addEventListener("click", () => {
    secaoCarrinho.classList.remove("destacar-carrinho");

    void secaoCarrinho.offsetWidth;

    secaoCarrinho.classList.add("destacar-carrinho");
});


// BOTÃO VOLTAR AO TOPO

const botaoVoltarTopo = document.querySelector("#voltar-topo");

// MOSTRAR OU ESCONDER O BOTÃO

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        botaoVoltarTopo.classList.add("ativo");
    } else {
        botaoVoltarTopo.classList.remove("ativo");
    }

});

// VOLTAR AO INÍCIO DA PÁGINA

botaoVoltarTopo.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// FAQ INTERATIVO

const perguntasFaq = document.querySelectorAll(".faq-pergunta");

perguntasFaq.forEach((pergunta) => {

    pergunta.addEventListener("click", () => {

        const item = pergunta.closest(".faq-item");

        const resposta = item.querySelector(".faq-resposta");

        const icone = pergunta.querySelector("span");

        const estaAberto = item.classList.contains("aberto");

        // FECHAR TODAS AS RESPOSTAS

        document.querySelectorAll(".faq-item").forEach((outroItem) => {

            outroItem.classList.remove("aberto");

            outroItem.querySelector(".faq-resposta").style.maxHeight = null;

            outroItem.querySelector(".faq-pergunta span").textContent = "+";

        });

        // ABRIR A RESPOSTA SE ESTAVA FECHADA

        if (!estaAberto) {

            item.classList.add("aberto");

            resposta.style.maxHeight = resposta.scrollHeight + "px";

            icone.textContent = "−";

        }

    });

});
