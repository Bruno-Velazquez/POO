const numero1 = prompt("Introduce el primer número:") || "";
const numero2 = prompt("Introduce el segundo número:") || "";

const num1: number = parseInt(numero1);
const num2: number = parseInt(numero2);

if (num1 > 0 && num2 > 0) {
  console.log("Los dos números son positivos.");
} 
else if (num1 > 0 || num2 > 0) {
  console.log("Uno de los números es positivo.");
} 
else {
  console.log("Ninguno de los números es positivo.");
}
