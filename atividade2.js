let materias = ["Banco de Dados", "", "TCC", "Redes"];

console.log(materias)

if (materias.includes('JavaScript')) {
    console.log('O aluno curso JavaScript')
}

materias.push("Python");

for (let i = 0; i < materias.length; i++) {
    console.log(materias[i]);
    let item = materias[i];
    if (item == ""){
        continue;
    } else if (item == "TCC") {
        break }
}