
// Função responsável pelo cálculo do NPS
function calcularNPS() {

    // Captura dos valores informados pelo usuário
    let promotores = document.getElementById("promotores").valueAsNumber;
    let neutros = document.getElementById("neutros").valueAsNumber;
    let detratores = document.getElementById("detratores").valueAsNumber;

    let resultado = document.getElementById("resultado");

    // Validação dos valores informados
    if (
        !Number.isInteger(promotores) ||
        !Number.isInteger(neutros) ||
        !Number.isInteger(detratores) ||
        promotores < 0 ||
        neutros < 0 ||
        detratores < 0
    ) {
        resultado.innerText = "Informe quantidades inteiras e positivas ou zero.";
        return;
    }

    // Cálculo do total de respostas
    let total = promotores + neutros + detratores;

    // Validação do total de respostas
    if (total === 0) {
        resultado.innerText = "Informe pelo menos uma resposta.";
        return;
    }

    // Cálculo dos percentuais
    let percentualPromotores = (promotores / total) * 100;
    let percentualDetratores = (detratores / total) * 100;

    // Cálculo do NPS
    let nps = percentualPromotores - percentualDetratores;

    // Exibição do resultado
    resultado.innerText = "NPS: " + nps.toFixed(2);

}
