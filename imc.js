const calcular = document.getElementById("calcular");

function imc() {
  const nome = document.getElementById("nome").value;
  const altura = +document.getElementById("altura").value;
  const peso = +document.getElementById("peso").value;
  const resultado = document.getElementById("resultado");

  if (nome === "") {
    resultado.textContent = "Por favor, digite seu nome.";
    return;
  }

  if (!altura) {
    resultado.textContent = "Por favor, digite sua altura.";
    return;
  }

  if (!peso) {
    resultado.textContent = "Por favor, digite seu peso.";
    return;
  }

  if (altura <= 0) {
    resultado.textContent = "A altura deve ser maior que zero.";
    return;
  }

  if (peso <= 0) {
    resultado.textContent = "O peso deve ser maior que zero.";
    return;
  }

  const valorIMC = (peso / (altura * altura)).toFixed(1);

  let classificacao = "";

  if (valorIMC < 18.5) {
    classificacao = "abaixo do peso.";
  } else if (valorIMC < 25) {
    classificacao = "com peso ideal. Parabéns!!!";
  } else if (valorIMC < 30) {
    classificacao = "levemente acima do peso.";
  } else if (valorIMC < 35) {
    classificacao = "com obesidade grau I.";
  } else if (valorIMC < 40) {
    classificacao = "com obesidade grau II";
  } else {
    classificacao = "com obesidade grau III. Cuidado!!";
  }

  resultado.textContent = `${nome}, seu IMC é ${valorIMC} e você está ${classificacao}`;
}

calcular.addEventListener("click", imc);

document.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    const btn = document.querySelector("#calcular");
    btn.click();
  }
});
