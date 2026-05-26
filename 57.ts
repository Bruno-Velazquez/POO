const numero = prompt("Introduce un número del 1 al 5:") || "";

switch (numero) {
  case "1":
    console.log("Uno");
    break;

  case "2":
    console.log("Dos");
    break;

  case "3":
    console.log("Tres");
    break;

  case "4":
    console.log("Cuatro");
    break;

  case "5":
    console.log("Cinco");
    break;

  default:
    console.log("Número no válido");
}