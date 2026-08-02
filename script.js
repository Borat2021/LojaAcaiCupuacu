// Seleciona os elementos da página para aplicar a interação
const minhaImagem = document.getElementById('logo');
const minhaImagemFundo = document.getElementById('imagemFundo');
const sobreNos = document.querySelector('.SobreNos');
const botaoCatalogo = document.getElementById('botaoCatalogo');
const carrossel = document.querySelector('.CarrosselProdutos');

// Adiciona o evento de clique na imagem centralizada
minhaImagem.addEventListener('click', () => {
    minhaImagem.classList.toggle('canto-esquerdo');
    minhaImagemFundo.classList.toggle('fundo-transparente');
    sobreNos.classList.toggle('visivel');
    botaoCatalogo.classList.toggle('visivel');
    carrossel.classList.toggle('visivel'); // Faz o carrossel aparecer no retângulo inferior
});

