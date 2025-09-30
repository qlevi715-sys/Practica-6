function crearAcumulador() {
  let total = 0; 

  return function(numero) {
    total += numero;
    return total;
  };
}

const suma = crearAcumulador();

console.log(suma(5)); 
console.log(suma(2)); 
console.log(suma(6)); 
console.log(suma(10)); 
