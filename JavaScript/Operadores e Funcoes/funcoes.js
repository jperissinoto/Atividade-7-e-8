function saudacao() {
    console.log("Olá, JavaScript!");
}

saudacao();

function saudacaoNome(nome) {
    console.log("Olá, " + nome);
}
saudacaoNome("Joao");

function somar(a, b) {
    return a + b;
}

console.log(somar(5, 3));

console.log("Funcao que calcula o IMC")

let peso = 80; 
let altura = 1.70;

function calcularIMC(peso, altura) {
    let imc = peso / (altura * altura);
    return imc;
}

let imc = calcularIMC(peso, altura);
console.log("seu IMC é: " + imc);

console.log("Verificar se o número é par ou ímpar");
function parOuImpar(numero) {
    if (numero % 2 === 0) {
        return "Par";
    } else {
        return "Ímpar";
    }
}
let numero = 4;
console.log(numero, "é", parOuImpar(numero));
let numero2 = 7;
console.log(numero2, "é", parOuImpar(numero2));

console.log("------------------------FUNÇÕES NATIVAS------------------------");
let agora = new Date();
console.log(agora);

function mostrarDataHora() {
    let dataHora = new Date();

    console.log("Dia:",dataHora.getDate());
    console.log("Mês:",dataHora.getMonth() + 1);
    console.log("Ano:",dataHora.getFullYear());
    console.log("Hora:",dataHora.getHours());
    console.log("Minutos:",dataHora.getMinutes());
}

mostrarDataHora();

function Desafios(){
    let data = new Date();
    let dia = String(data.getDate()).padStart(2, '0');
    let mes = String(data.getMonth() + 1).padStart(2, '0');
    let ano = data.getFullYear();
    let hora = String(data,getHours()).padStart(2, '0');
    let minutos = String(data.getMinutes()).padStart(2, '0');
    let segundo = String(data.getSeconds()).padStart(2, '0');


    console.log("Desafio: "+data.getHours(), ".", data.getMinutes(), ".", data.getSeconds(), "", data.getDate(), "/", data.getMonth() + 1, "/", data.getFullYear());

}

console.log(Math.PI);

function calcularOperacoes(numero){
    console.log("Raiz:", Math.sqrt(numero));
    console.log("Arredondado:", Math.round(numero));
    console.log("Para cima:", Math.ceil(numero));
    console.log("Para baixo:", Math.floor(numero));
    console.log("Quadrado:", Math.pow(numero,2));
    console.log("valor absoluto:", Math.abs(numero));
}

calcularOperacoes(7.8);

console.log("---Funcoes String---");
function analisarTexto(texto){
    console.log("Tamanho:", texto.length);
    console.log("Minúculo:", texto.toUpperCase());
    console.log("Minúsculo:", texto.tolowerCase());
}

analisarTexto("javaScript");

function oQueFazEssaFuncao(fase){
    console.log(fase.includes("javascript"));
}

oQueFazEssaFuncao("Eu estudo JavaScript");

function eEssaAqui(nome, curso){
    return "Aluno:" + nome + " | Curso: " + curso;
}

console.log(eEssaAqui("josé", "Front-End"));