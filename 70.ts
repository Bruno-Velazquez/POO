const numeroSecreto: number = 7;

let intentos: number = 1;

while (intentos <= 3) {

  const dato = prompt("Adivina el número del 1 al 10:") || "";

  const numero: number = parseInt(dato);

  if (numero === numeroSecreto) {

    console.log("¡Adivinaste el número!");

    break;
  }

  else {

    console.log("Número incorrecto.");
  }

  intentos++;
}

if (intentos > 3) {

  console.log("Perdiste. El número era " + numeroSecreto);
}