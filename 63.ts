let contraseña: number = 0;

while (contraseña !== 1111) {

  const dato = prompt("Introduce la contraseña:") || "";

  contraseña = parseInt(dato);

  if (contraseña !== 1111) {
    console.log("Contraseña incorrecta.");
  }
}

console.log("Contraseña correcta.");
console.log("Bienvenido.");