const numero1 = prompt("Introduce el primer número:") || "";
const numero2 = prompt("Introduce el segundo número:") || "";
const numero3 = prompt("Introduce el tercer número:") || "";

const num1: number = parseInt(numero1);
const num2: number = parseInt(numero2);
const num3: number = parseInt(numero3);

if (num1 > num2 && num1 > num3) {
  console.log("El mayor es el primero: " + num1);
} 
else if (num2 > num1 && num2 > num3) {
  console.log("El mayor es el segundo: " + num2);
} 
else {
  console.log("El mayor es el tercero: " + num3);
}