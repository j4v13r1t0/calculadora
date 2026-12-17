function sumar(a: number, b: number): number {
  return a + b;
}

function restar(a: number, b: number): number {
  return a - b;
}

function multiplicar(a: number, b: number): number {
  return a * b;
}

function dividir(a: number, b: number): number | string {
  if (b === 0) {
    return "Error: no se puede dividir por cero";
  }
  return a / b;
}

const num1 = 10;
const num2 = 5;

console.log(`Calculadora básica (${num1} y ${num2})`);
console.log("-----------------------------------");
console.log(`Suma:           ${num1} + ${num2} = ${sumar(num1, num2)}`);
console.log(`Resta:          ${num1} - ${num2} = ${restar(num1, num2)}`);
console.log(`Multiplicación: ${num1} * ${num2} = ${multiplicar(num1, num2)}`);
console.log(`División:       ${num1} / ${num2} = ${dividir(num1, num2)}`);
