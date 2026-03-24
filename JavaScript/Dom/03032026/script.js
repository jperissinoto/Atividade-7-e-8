//Atividade1
let titulo = document.querySelector("#titulo");
let azul = document.querySelector("#azul");
let vermelho = document.querySelector("#vermelho");

azul.addEventListener("click", function () {
  titulo.style.color = "blue";
});

vermelho.addEventListener("click", function () {
  titulo.style.color = "red";
});

//Atividade2
document.getElementById("toggle").addEventListener("click", function () {
  mensagem = document.getElementById("mensagem");
  if (mensagem.style.display === "none") {
    mensagem.style.display = "block";
  } else {
    mensagem.style.display = "none";
  }
});

//Atividade3
let texto = document.querySelector("#texto");
let contador = document.querySelector("#contador");

texto.addEventListener("keyup", function () {
  let quantidade = texto.value.length;
  contador.textContent = "Caracteres digitados: " + quantidade;
});

// Atividade 4 - Contador
let btnContador = document.querySelector("#btnContador");
let valorContador = document.querySelector("#valorContador");
let contagem = 0;

btnContador.addEventListener("click", function () {
  contagem++;
  valorContador.textContent = contagem;
});

// Atividade 5 e 6
let novoItem = document.querySelector("#novoItem");
let btnAdicionar = document.querySelector("#btnAdicionar");
let listaItens = document.querySelector("#listaItens");

btnAdicionar.addEventListener("click", function () {
  let texto = novoItem.value;

  if (texto.trim() !== "") {
    let novoItemLista = document.createElement("li");
    novoItemLista.textContent = texto + " - Excluir";

    novoItemLista.addEventListener("click", function () {
      let confirmar = confirm("Deseja excluir o item?");

      if (confirmar) {
        listaItens.removeChild(novoItemLista);
      }
    });

    listaItens.appendChild(novoItemLista);

    novoItem.value = "";
  }
});

// Desafio HARD
let campoNome = document.getElementById("campoNome");
let btnEnviar = document.getElementById("btnEnviar");
let mensagemValidacao = document.getElementById("mensagemValidacao");

btnEnviar.addEventListener("click", function () {
  let nome = campoNome.value.trim();
  if (nome === "" || /^[0-9.!@$]+$/.test(nome)) {
    mensagemValidacao.textContent = "O campo nome é obrigatório";
    mensagemValidacao.style.color = "red";
  } else {
    mensagemValidacao.textContent = "Nome enviado com sucesso!";
    mensagemValidacao.style.color = "green";
  }
});

//Atividade 7 e 8
let email = document.getElementById("email");
let senha = document.getElementById("senha");
let email2 = document.getElementById("email2");
let senha2 = document.getElementById("senha2");
let BotaoMandar = document.getElementById("BotaoMandar");
let mandar = document.getElementById("mandar");

BotaoMandar.addEventListener("click", function () {
  if (email.value === "") {
    email2.innerText = "é obrigátorio preencher o campo e-mail";
    email2.classList.add = "erro";
  } else if (!email.value.includes("@") || !email.value.includes('.')) {
    email2.innerText = "é obrigátorio ter o @ e o .";
    email2.style.color = "red";
    email2.classList.add = "erro";
  } else {
    email2.innerText = "e-mail válido";
    email2.style.color = "green";
    email2.classList.add = "enviado com sucesso";
  }
})

senha.addEventListener("keyup", function () { //verifica em tempo real dentro de uma variável que voce esta solicitando 
  if (senha.value.length < 6) { //length tamanho da senha
    senha2.innerText = "senha fraca";
    senha2.style.color = "red";
    senha2.classList.add("erro");

  } else if (senha.value.length >= 6 && senha.value.length < 10) {
    senha2.innerText = "senha aceitável";
    senha2.style.color = "orange";
    senha2.classList.add("aceitavel");

  } else if (senha.value.length >= 10) {
    senha2.innerText = "senha forte";
    senha2.style.color = "green";
    senha2.classList.add("ok");
  }
}) 