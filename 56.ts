const numero1 = prompt("Introduce el primer número:") || "";
const numero2 = prompt("Introduce el segundo número:") || "";

const num1: number = parseInt(numero1);
const num2: number = parseInt(numero2);

const menor = num1 < num2 ? num1 : num2;

console.log("El menor número es: " + menor);