document.getElementById("conteudo").innerHTML = "<p>Olá, mundo DOM! (Código HTML = inner.HTML)</p>";
document.getElementById("conteudo").innerHTML = "<p>Olá, mundo DOM! (TEXTContent)</p>";
document.getElementById("foto").setAttribute("src", "image.png");

let url = document.getElementById("link").getAttribute("href");
console.log(url); "https://example.com"

document.getElementById("caixa").style.backgroundColor = "lightblue";

document.getElementById("alerta").classList.add("destaque");

document.getElementById("alert").classList.remove("oculto");

let novoParagrafo = document.createElement("p");7
novoParagrafo.textContent = "Este elemento foi criado pelo javaScript.";
document.getElementById("container").appendChild(novoParagrafo);

let novoItem = document.createElement("li");
novoItem.textContent = "Item novo";
document.getElementById("lista").appendChild(novoItem);

let item = document.getElementById("item1");
document.getElementById("list").removeChild(item);


