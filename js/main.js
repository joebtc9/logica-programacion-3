function calcularFactorial() {
  let inputValido = false;
  let numero;

  while (!inputValido) {
    const entrada = prompt("Ingresa un número para calcular su factorial:");
    // Verificar si la entrada es un número válido y no es nulo/vacío
    if (entrada === null || entrada.trim() === "") {
      alert("Error: No se ingresó ningún valor.");
      continue;
    }//if
    numero = Number(entrada);
    if (!Number.isInteger(numero) || numero < 0) {
      alert("Error: Por favor, ingresa un número entero positivo válido.");
    } else {
      inputValido = true;
    }//else
  }//while

  
  let factorial = 1;
  for (let i = 1; i <= numero; i++) {
    factorial *= i;
  }//factorial

  
  console.log(`El factorial de ${numero} es: ${factorial}`);
  
}//function


calcularFactorial();