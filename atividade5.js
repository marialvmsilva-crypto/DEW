let evento = {
    nome: "semana da tecnologia",
    local: "auditório",
    data: new Date("2026-08-20"),
    participantes: ["Ana","Carlos","Marcos"]
}

const formatoBrasileiro = evento.data.toLocaleDateString('pt-BR');
console.log(formatoBrasileiro);

console.log(`Participantes: ${evento.participantes.length}`);

if (evento.participantes.length == 0){
    console.log("Nenhum participante cadastrado")
}

function dados(){
    console.log(`Evento: ${evento.nome}`)
    console.log(`Local: ${evento.local}`)
}

dados(evento)

console.log(Object.entries(evento)); 

console.log(evento.local !== undefined);

console.log(typeof evento.nome);
console.log(typeof evento.local);
console.log(typeof evento.data);
console.log(typeof evento.participantes);