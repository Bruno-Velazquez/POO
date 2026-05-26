const caracter = prompt("Introduce una letra o número:") || "";

switch (caracter.toLowerCase()) {

  // Vocales
  case "a":
  case "e":
  case "i":
  case "o":
  case "u":
    console.log("Es una vocal.");
    break;

  // Cifras numéricas
  case "0":
  case "1":
  case "2":
  case "3":
  case "4":
  case "5":
  case "6":
  case "7":
  case "8":
  case "9":
    console.log("Es una cifra numérica.");
    break;

  // Consonantes u otros caracteres
  default:
    console.log("Es una consonante.");
}