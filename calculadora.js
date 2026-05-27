const pesoInput = document.getElementById('peso');
const alturaInput = document.getElementById('altura');
const calcularButton = document.getElementById('calcular');
const resultadoImc = document.getElementById('resultado-imc');
const classificaçãoImc = document.getElementById('classificação-imc');

function classificarImc(imc) {
    if (imc < 18.5) {
    return 'Abaixo do peso';
}

if (imc < 25) {
    return 'Peso normal';
}

if (imc < 30) {
    return 'Sobrepeso';
}

if (imc < 35) {
    return 'Obesidade grau 1';
}

if (imc < 40) {
    return 'Obesidade grau 2';
}

return 'Obesidade grau 3';
}

calcularButton.addEventListener('click', () => {
const peso = Number(pesoInput.value);
const altura = Number(alturaInput.value);

if (!peso || !altura || peso <= 0 || altura <= 0) {
    resultadoImc.textContent = 'IMC: informe peso e altura validos.';
    classificacaoImc.textContent = 'Classificacao: --';
    return;
}

const imc = peso / (altura * altura);

resultadoImc.textContent = `IMC: ${imc.toFixed(2)}`;
classificaçãoImc.textContent = `Classificação: ${classificarImc(imc)}`;
});