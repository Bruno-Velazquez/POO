let num1: number = 1;
let num2: number = 1;

while (num1 !== 0 && num2 !== 0) {

  const numero1 = prompt("Introduce el primer número (0 para salir):") || "";
  const numero2 = prompt("Introduce el segundo número (0 para salir):") || "";

  num1 = parseInt(numero1);
  num2 = parseInt(numero2);

  if (num1 !== 0 && num2 !== 0) {

    if (num1 % num2 === 0) {
      console.log(num1 + " es múltiplo de " + num2);
    } 
    else if (num2 % num1 === 0) {
      console.log(num2 + " es múltiplo de " + num1);
    } 
    else {
      console.log("Ninguno es múltiplo del otro.");
    }

  }
}

console.log("Programa finalizado.");