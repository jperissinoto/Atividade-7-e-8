console.log("Olá, JavaScript");

let a = 10;
let b = 3;

console.log("adicao: " , a + b);
console.log("subtracao: " , a - b);
console.log("multiplicacao: " , a * b);
console.log("divisao: " , a / b);
console.log("modulo: " , a % b);
console.log("potencia: " , a ** b);
console.log("igualdade: " , a == b);
console.log("diferenca: " , a != b);
console.log("igual valor e tipo: " , a === b);
console.log("diferente valor ou tipo: " , a !== b);

let contador = 5;
contador++;
console.log(contador);

let nota1 = 10;
let nota2= 8;
let nota3= 5;
let media = (nota1 + nota2 + nota3) / 3;
console.log("Média:", media);

let idade = 17;
if (idade >= 18) {
    console.log("Maior de idade");
} else {
    console.log("Menor de idade");
}

let n1 = 6;
let n2 = 4;
if (n1 > n2) {
    console.log("n1 é maior que n2");
} else if (n1 < n2)
    console.log("n1 é menor que n2");
else {
    console.log("n1 é igual a n2");
}

let idade2 = 20;
let temCarteira = true;

console.log(idade2 >= 18 && temCarteira);

let chovendo = false;
let guardaChuva = true;

console.log(chovendo || guardaChuva);

let ligado = false;
console.log(!ligado); // treu 

console.log("Verificar se o aluno foi aprovado");
let nota = 7;
let frequencia = 75;
if (nota >= 8 && frequencia >= 75) {
    console.log("Aprovado com mérito");
} else if (nota1 >= 8 && frequencia >= 75) {
    console.log("Aprovado");
}
else {
    console.log("Reprovado");
}

console.log("Verifica acesso com login");
let temlogin = true;
let temtoken = false;
if (temlogin || temtoken) {
    console.log("acesso concedido");
} else {
    console.log("acesso negado");
}
