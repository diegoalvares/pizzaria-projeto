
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
