"use strict";
const inputNombre = document.getElementById('nombreInput');
const boton = document.getElementById('botonSaludar');
const contenedorMensaje = document.getElementById('mensaje');
function mostrarSaludo() {
    const nombre = inputNombre.value;
    if (nombre.trim() !== "") {
        contenedorMensaje.innerText = `¡Hola, ${nombre}!`;
    }
    else {
        contenedorMensaje.innerText = "Por favor, escribe un nombre.";
    }
}
boton.addEventListener('click', mostrarSaludo);
