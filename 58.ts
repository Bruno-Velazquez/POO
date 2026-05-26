const caracter = prompt("Introduce un carácter:") || "";

switch (caracter) {

  // Signos de puntuación
  case ".":
  case ",":
  case ";":
  case ":":
    console.log("Es un signo de puntuación.");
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

  // Cualquier otro carácter
  default:
    console.log("Es otro carácter.");
}