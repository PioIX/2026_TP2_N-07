function mostrarMensaje() {
    alert("¡Descubrí nuestras mejores ofertas en iPhone!");
}

function agregarResena() {

    let texto = document.getElementById("nuevaResena").value;

    if (texto.trim() === "") {
        alert("Escribí una reseña antes de agregarla.");
        return;
    }

    let nuevaResena = document.createElement("p");
    nuevaResena.innerHTML = "<strong>Cliente:</strong> " + texto;

    document.getElementById("listaResenas").appendChild(nuevaResena);

    document.getElementById("nuevaResena").value = "";
}

document.getElementById("formContacto").addEventListener("submit", function(event){

    event.preventDefault();

    alert("Mensaje enviado correctamente.");

    this.reset();
});