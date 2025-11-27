/*
CRIAR UMA CALCULADORA DE IMC, ONDE O USUÁRIO DEVE PREENCHER SEU
PESO, ALTURA E NOME.

DEVERÁ MOSTRAR NO CONSOLE.LOG APENAS O IMC DO USUÁRIO


/////////////////// Exemplo de manipulação do DOM ///////////////////

// const titulo = document.querySelector('h1')

// const body = document.querySelector('body')

// console.log(titulo)

// titulo.innerText = 'Curso de Desenvolvimento JavaScript'

// const novoParagrafo = document.createElement('h2')

// novoParagrafo.innerText = 'Novo paragrafo criado no JS'

// body.append(novoParagrafo)

// novoParagrafo.style.color = 'red'

*/

// Criação de objeto paciente para armazenar os dados do usuário
const inputPaciente = {
  nome: document.querySelector("#nome"),
  sobrenome: document.querySelector("#sobrenome"),
  peso: document.querySelector("#peso"),
  altura: document.querySelector("#altura"),
  
};

const dados = {
  nome,
  sobrenome,
  peso,
  altura,
  imc: ""
}

// Seleção dos elementos do DOM / HTML

const body = document.querySelector('body')
const botao = document.querySelector("button");
const form = document.querySelector("form");

// paciente.imc = paciente.peso / paciente.altura ** 2;

// Função que dispara um alerta ao submeter / enviar o formulário
function capturarDados() {
  form.addEventListener("submit", (evento) => {
    // Evita o comportamento padrão do formulário de recarregar a página
    evento.preventDefault();
    // Exibe o alerta na tela ao enviar o formulário
    // window.alert("Evento Recebido");
// recebe os vaores ( =valiue) dso inputs de entrda do formulario e salva dentro do objeto dados - ver linha 36)
    dados.nome = inputPaciente.nome.value
    dados.sobrenome = inputPaciente.sobrenome.value
    dados.peso = Number(inputPaciente.peso.value)
    dados.altura = Number(inputPaciente.altura.value)
// * dispara a funcao que ira calcular a funçao que ira calcular o imc e envia a dentro dela o objeto const dadso que contem todos os valores dso inuts digitados
    calcularIMC(dados);
});
}
// funacao para calcular imc ela recebe o valor de dados desntro arenteses (entradadedados)
function calcularIMC(entradaDados){
dados.imc = (entradaDados . peso / entradaDados.altura **2);
//com baase no valor de dados de imc faz a verificaçao com faixa de peso
// base no valor de dados imc, fav verificaçao da faixa de peso
if (dados.imc < 18.5) {
inserirResultado( "abaixo do peso ",dados.imc.toFixed(2));
} else if (dados.imc >= 18.5 && dados.imc < 24.9) {
   inserirResultado("peso normal",dados.imc.toFixed(2));
} else if (dados.imc >= 24.9 && dados.imc < 29.9) {
  inserirResultado("sobrepeso",dados.imc.toFixed(2));
} else if (dados.imc >= 29.9 && dados.imc < 34.9) {
   inserirResultado("obesidae 1",dados.imc.toFixed(2));
} else if (dados.imc >= 34.9 && dados.imc < 39.9) {
  inserirResultado("obesidade 2",dados.imc.toFixed(2));
} else {
   inserirResultado("obesidade 3",dados.imc.toFixed(2));
}
}


function inserirResultado(faixa, resultado) {
const paragrafo = document.querySelector('#paragrafo')

paragrafo.innerText = ""

paragrafo.innerText=  `o paciene tem um imc de ${resultado} e esta com ${faixa}`
//body.appendChild(paragrafo)


}


// Chamada da função para adicionar / iniciar o monitoramento do evento de submit ao formulário
capturarDados();

/*  Cálculo do IMC e exibição da categoria correspondente no console.log.
 Será preciso ajustar o cálculo do IMC para utilizar os valores corretos dos campos
  de peso e altura que serão digitados no formulário. */

/*
  if (paciente.imc < 18.5) {
  console.log(`Paciente abaixo do peso. IMC é de: ${paciente.imc.toFixed(2)} `);
} else if (paciente.imc >= 18.5 && paciente.imc < 24.9) {
  console.log(`Paciente tem peso normal. IMC é de: ${paciente.imc.toFixed(2)} `);
} else if (paciente.imc >= 24.9 && paciente.imc < 29.9) {
  console.log(`Paciente tem excesso de peso. IMC é de: ${paciente.imc.toFixed(2)} `);
} else if (paciente.imc >= 29.9 && paciente.imc < 34.9) {
  console.log(`Paciente tem obesidade classe 1. IMC é de: ${paciente.imc.toFixed(2)} `);
} else if (paciente.imc >= 34.9 && paciente.imc < 39.9) {
  console.log(`Paciente tem obesidade classe 2. IMC é de: ${paciente.imc.toFixed(2)} `);
} else {
  console.log(`Paciente tem obesidade classe 3. IMC é de: ${paciente.imc.toFixed(2)} `);
}


*/