// Captura a div do carrossel pelo ID e altera a rolagem horizontal somando ou subtraindo pixels
function rolarCarrossel(idCarrossel, distancia) {
    const carrossel = document.getElementById(idCarrossel);
    if (carrossel) {
        carrossel.scrollLeft += distancia;
    }
}
