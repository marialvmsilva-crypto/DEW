const texto = "Machado de Assis,Clarice Lispector,Monteiro Lobato";
const lista = texto.split(","); 
let autor = "Clarice Lispector";

console.log(lista)

if (lista.includes(autor)){
    console.log("Autor encontrado")
} else {
    console.log("Autor não encontrado")
}

function exibirLivro(titulo, autor) {
    console.log("Livro: " + titulo + " | Autor: " + autor);
}

exibirLivro("A Hora da Estrela", "Clarice Lispector")

console.log(`A autora ${autor} escreveu o livro "A Hora da Estrela"`)

let resultado = lista.join(" - ");

console.log (resultado)