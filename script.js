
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

let carrinho = [];


// ADICIONAR PIZZAS AO CARRINHO

botoesAdicionar.forEach((botao, indice) => {

    botao.addEventListener("click", () => {

        const pizza = botao.closest(".pizza-card");

        const nome = pizza.querySelector("h3").textContent;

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
                quantidade: 1
            });

        }

        atualizarCarrinho();

    });

});


// ATUALIZAR VISUAL DO CARRINHO


function atualizarCarrinho() {

    itensCarrinho.innerHTML = "";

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
            <div>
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

    const botoesRemover = document.querySelectorAll(".remover-item");

    botoesRemover.forEach((botao) => {

        botao.addEventListener("click", () => {

            const indice = Number(botao.dataset.indice);

            carrinho.splice(indice, 1);

            atualizarCarrinho();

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

    });

    // CALCULAR VALOR TOTAL

    const subtotal = carrinho.reduce((acumulador, item) => {
        return acumulador + (item.preco * item.quantidade);
    }, 0);

    subtotalElemento.textContent = `R$ ${subtotal.toFixed(2).replace(".", ",")}`;

    totalElemento.textContent = `R$ ${subtotal.toFixed(2).replace(".", ",")}`;

}
