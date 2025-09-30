function operar(a, b, callback) {
  callback(a, b);
}

function mostrarSuma(x, y) {
  console.log(`La suma de ${x} + ${y} es = ${x + y}`);
}

function mostrarResta(x, y) {
  console.log(`La resta de ${x} - ${y} es = ${x - y}`);
}

function mostrarProducto(x, y) {
  console.log(`El producto de ${x} * ${y} es = ${x * y}`);
}

operar(5, 3, mostrarSuma);     
operar(5, 3, mostrarResta);    
operar(5, 3, mostrarProducto);