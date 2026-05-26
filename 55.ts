const numero = prompt("Introduce un número:") || "";

const num: number = parseInt(numero);

const valorAbsoluto = num >= 0 ? num : -num;

console.log("El valor absoluto es: " + valorAbsoluto); 