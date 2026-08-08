# ⚕️ Calculadora de IMC

![Tela inicial](./images/preview1.gif)

O Índice de Massa Corporal (IMC) é uma das métricas mais utilizadas para avaliar a relação entre peso e altura, permitindo identificar rapidamente possíveis riscos à saúde.

Este projeto tem como objetivo demonstrar não apenas a implementação de uma calculadora de IMC, mas principalmente a capacidade de **analisar, evoluir e melhorar um código base**, tornando-o mais robusto, confiável e com melhor experiência de uso.

---

## 💻 O Projeto

O projeto foi inicialmente desenvolvido a partir de uma [vídeo-aula](https://www.youtube.com/watch?v=RacwEvoTz_Y&list=PLDgemkIT111AzoS1rB61sgMJbsEA4pyD2&index=1).

No entanto, como parte dos meus estudos, realizei diversas melhorias com foco em:

- Validação mais segura dos dados
- Melhor experiência do usuário
- Tratamento de erros
- Interação com teclado (tecla Enter)
- Clareza e organização do código

---

## 🔍 O que diferencia este projeto

Este projeto vai além da simples reprodução de uma vídeo-aula.

Foram aplicados conceitos como:

- Validação real de dados (evitando erros silenciosos)
- Tratamento de edge cases (campos vazios, valores inválidos)
- Melhoria da experiência do usuário (UX)
- Refatoração e melhoria da lógica original

👉 O foco não foi apenas "fazer funcionar", mas sim **fazer funcionar corretamente e de forma profissional**.

---

## 📕 Resumo das alterações

### 🔹 1. Correção da validação de dados

O código original utilizava a seguinte validação:

```javascript
const altura = +document.getElementById("altura").value;
const peso = +document.getElementById("peso").value;

if (nome !== "" && altura !== "" && peso !== "")
```

O problema:

Ao utilizar o operador **+**, os valores são convertidos para número.
Isso gera um comportamento inesperado:

Campo vazio → **0**  
E não **""** (string vazia)

Ou seja:

```Javascript
altura !== ""
```

Sempre será verdadeiro, pois altura agora é um número.  
Esse tipo de abordagem apresenta alguns problemas:

- Dificulta a identificação de qual campo está incorreto
- Permite que valores inválidos passem despercebidos
- Mistura validação com lógica de cálculo
- Reduz a legibilidade do código

A solução encontrada foi reorganizar a função, utilizando validações sequenciais com return antecipado (Early Return):

```Javascript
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
```

Essa refatoração demonstra a aplicação de boas práticas como:

- early return
- separação de responsabilidades
- melhoria de legibilidade

### 🔹 2. Execução com a tecla Enter

No código original, o cálculo só era executado ao clicar no botão.

Foi implementado o suporte à tecla Enter:

```Javascript
document.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    const btn = document.querySelector("#calcular");
    btn.click();
  }
});
```

✔️ Resultado:

- Melhor experiência do usuário
- Interação mais natural
- Comportamento semelhante a formulários reais

## 📶 Tabela de Classificação do IMC

| Faixa de IMC | Classificação      | Risco      |
| :----------- | :----------------- | :--------- |
| <18.5        | Abaixo do peso     | **Baixo**  |
| 18.5 - 24.9  | Peso normal        | Ideal      |
| 25 - 29.9    | Sobrepeso          | Atenção    |
| 30 - 39.9    | Obesidade grau I   | Moderado   |
| 35 - 39.9    | Obesidade grau II  | Alto       |
| ≥ 40         | Obesidade grau III | Muito Alto |

---

## 📌 Melhorias Futuras (roadmap)

- Destacar campos inválidos visualmente
- Adicionar animações na interface
- Melhorar o design (UI/UX)
- Tornar totalmente responsivo
- Adicionar histórico de cálculos
- Implementar testes básicos

---

## 👨‍💻 Autor

Desenvolvido por Denis Henrique Soares

📌 Desenvolvedor de Sistemas (ADS - Anhanguera)  
📌 Bacharelando em Ciências de Dados (Univesp)  
📌 Pós Graduando em Inteligência Artificial e Engenharia Robótica (Anhanguera EAD)
