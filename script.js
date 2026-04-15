// CAMBIA ESTA FECHA POR LA SUYA
const inicio = new Date("2024-10-14");

function actualizarContador(){
    const ahora = new Date();
    const diferencia = ahora - inicio;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferencia / (1000 * 60)) % 60);

    document.getElementById("contador").innerText =
    dias + " días " + horas + " horas " + minutos + " minutos juntas";
}

setInterval(actualizarContador, 1000);

function mostrar(){
    const mensaje = document.getElementById("mensaje");
    mensaje.innerText = "Gracias por existir y por compartir tu vida conmigo.";
    mensaje.classList.add("show");
}