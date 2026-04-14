
const inputNombre = document.getElementById('nombreInput') as HTMLInputElement;
const boton = document.getElementById('botonSaludar') as HTMLButtonElement;
const contenedorMensaje = document.getElementById('mensaje') as HTMLElement;

function mostrarSaludo(): void {
    const nombre: string = inputNombre.value;

    if (nombre.trim() !== "") {
        contenedorMensaje.innerText = `¡Hola, ${nombre}!`;
    } else {
        contenedorMensaje.innerText = "Por favor, escribe un nombre.";
    }
}

boton.addEventListener('click', mostrarSaludo);