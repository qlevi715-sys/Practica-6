function sumaRecursiva(arr, index = 0) {

  if (index >= arr.length) {
    return 0;
  }
  return arr[index] + sumaRecursiva(arr, index + 1);
}

const numeros = [1, 2, 3, 4, 5];
const resultado = sumaRecursiva(numeros);

console.log("Arreglo:", numeros);
console.log("Suma total:", resultado);
