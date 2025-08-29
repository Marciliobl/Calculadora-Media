const readline = require('readline');


const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


function perguntar(questao) {
  return new Promise((resolve) => {
    rl.question(questao, (resposta) => resolve(resposta));
  });
}

async function calcularMedia() {
  console.log("=== Calculadora de Média de Aluno ===");

  
  const nota1 = parseFloat(await perguntar("Digite a primeira nota: "));
  const nota2 = parseFloat(await perguntar("Digite a segunda nota: "));
  const nota3 = parseFloat(await perguntar("Digite a terceira nota: "));
  const nota4 = parseFloat(await perguntar("Digite a quarta nota: "));

  
  const media = (nota1 + nota2 + nota3 + nota4) / 4;
  console.log(`Média do aluno: ${media.toFixed(2)}`);

 
  if (media >= 7) {
    console.log("Aluno aprovado! ");
  } else {
    console.log("Aluno reprovado!.");
  }

  rl.close();
}

calcularMedia();
