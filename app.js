let amigosGanadores = []
let listaDeAmigos = []; 
let amigoGanador = "";

function agregarAmigo() {
let nombreAmigo = document.getElementById("amigo").value
if (nombreAmigo === "") {
    alert ("Porfavor ingrese un nombre valido");
    return;
} else {
    listaDeAmigos.push(nombreAmigo);
    console.log(listaDeAmigos);
    document.getElementById("amigo").value = ""
    registroDeAmigos();
}
}

function registroDeAmigos() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

listaDeAmigos.forEach(amigo => {
        let li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
});
}

function sortearAmigo() {
     let cantidadDeAmigos = listaDeAmigos.length
    if (amigosGanadores.length >= cantidadDeAmigos) {
        alert("Ya fueron sorteados todos los amigos de la lista")
        return;
    } else {
    let numeroAmigo = Math.floor(Math.random() * cantidadDeAmigos);
    console.log(numeroAmigo)
    let amigoGanador = listaDeAmigos[numeroAmigo];
    if (amigosGanadores.includes(amigoGanador)) {
        return sortearAmigo();
    } else {
    amigosGanadores.push(amigoGanador)
    console.log(amigoGanador);
    listaDeGanadores();
    }
    }
}

function listaDeGanadores() {
    let resultados = document.getElementById("resultado");
    resultados.innerHTML = "";
    amigosGanadores.forEach(amigoGanador => {
        let li = document.createElement("li");
        li.textContent = amigoGanador;
        resultados.appendChild(li);
});
}