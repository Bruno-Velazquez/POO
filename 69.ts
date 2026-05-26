const dato = prompt("Introduce un número entero positivo:") || "";

let numero: number = parseInt(dato);

let cifras: number = 0;

while (numero > 0) {

  numero = Math.floor(numero / 10);

  cifras++;
}

console.log("El número tiene " + cifras + " cifras.");