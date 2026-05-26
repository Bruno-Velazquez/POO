
const numero1 = prompt("Introduce el primer número:") || "";
const numero2 = prompt("Introduce el segundo número:") || "";

const num1: number = parseInt(numero1);
const num2: number = parseInt(numero2);


if (isNaN(num1) || isNaN(num2)) {
  console.log("Debes ingresar números válidos.");
} 

else if (num1 === num2) {
  console.log("Ambos números son iguales.");
} 
else if (num1 > num2) {
  console.log("El mayor es el primero: " + num1);
} 
else {
  console.log("El mayor es el segundo: " + num2);
}