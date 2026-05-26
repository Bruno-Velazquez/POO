let numero: number = -1;

while (numero !== 0) {

  const dato = prompt("Introduce un número (0 para terminar):") || "";

  numero = parseInt(dato);

  if (numero !== 0) {

    const cuadrado = numero * numero;

    console.log("El cuadrado es: " + cuadrado);
  }
}

console.log("Programa finalizado.");