
// Seleciona todos os botões de curtir
const botoes = document.querySelectorAll(".like-button");

// Cria um contador para cada botão
botoes.forEach(function(botao) {

    let curtidas = 0;

    // Quando clicar no botão
    botao.addEventListener("click", function() {

        curtidas++;

        // Atualiza o número de curtidas
        botao.querySelector("span").textContent = curtidas;

    });

});
