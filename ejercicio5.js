const personas = [
  { nombre: "Ana", edad: 15 },
  { nombre: "Luis", edad: 17 },
  { nombre: "María", edad: 20 },
  { nombre: "Carlos", edad: 25 }
];

const mayorEdad = personas.find(persona => persona.edad > 18);

console.log("Primera persona mayor de 18:", mayorEdad);
