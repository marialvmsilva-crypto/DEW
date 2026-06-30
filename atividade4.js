const valores = ["500", "350.50", "1000"];
const lista = valores
   .map(Number)
   .filter(item => typeof item === 'number' && !isNaN(item));

function calculo(lista){
   let soma = 0;
   for (let i = 0; i < lista.length; i++) {
       soma += lista[i];
}
   return soma;
}

const somaTotal = calculo(lista); 
console.log(`Total: R$ ${somaTotal}`);

if (somaTotal >= 2000) {
    console.log("Limite ultrapassado")
} else {
    console.log("Gastos dentro do limite")
}