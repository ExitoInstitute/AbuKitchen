// Prueba de la suma de nutrición. Correr con: node nutricion.check.js
const assert = require("assert");
const { NUTRI, totalNutri } = require("./nutricion.js");

const tabla = {
  "platillo:Bowl": { kcal: 20, prot: 1, azucar: 2 },
  "proteína:Pollo": { kcal: 180, prot: 31, azucar: 0 },
  "topping:Cebolla": { kcal: 5, prot: 0, azucar: 1 },
};

// Suma todas las opciones elegidas
assert.deepStrictEqual(totalNutri(["platillo:Bowl", "proteína:Pollo", "topping:Cebolla"], tabla), { kcal: 205, prot: 32, azucar: 3 });
// Si falta un dato, no da total
assert.strictEqual(totalNutri(["platillo:Bowl", "proteína:Pescado"], tabla), null);
// "Sin arroz" y "Sin frijoles" valen cero
assert.deepStrictEqual(totalNutri(["arroz:Sin arroz", "frijoles:Sin frijoles"]), { kcal: 0, prot: 0, azucar: 0 });
// Toda clave de la tabla real tiene los tres números
for (const [k, n] of Object.entries(NUTRI))
  for (const campo of ["kcal", "prot", "azucar"]) assert.strictEqual(typeof n[campo], "number", `${k} sin ${campo}`);

console.log("ok");
