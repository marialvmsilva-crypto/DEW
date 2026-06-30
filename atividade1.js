let produto = {
    nome: "monitor",
    categoria:"informática",
    preco: "899.99",
    estoque: 5
}

produto.preco = Number(produto.preco);

if (Number.isNaN(produto.preco)) {
    console.log("Erro: Preço inválido!");
}

function ExibirDados(produto) {
    console.log(`Produto: ${produto.nome}`)
    console.log(`Categoria: ${produto.categoria}`)
    console.log(`Preço: R$ ${produto.preco.toFixed(2)}`)
    console.log(`Estoque: ${produto.estoque}`)
} 

ExibirDados(produto)

if (produto.estoque<10) {
    console.log("Estoque baixo")
}
else {
    console.log("Estoque adequado")
}

let chaves = Object.keys(produto);
console.log(chaves);

console.log("Tipos de dados:");
console.log("nome:", typeof produto.nome);
console.log("categoria:", typeof produto.categoria);
console.log("preco:", typeof produto.preco); // Agora deve aparecer 'number'
console.log("estoque:", typeof produto.estoque);