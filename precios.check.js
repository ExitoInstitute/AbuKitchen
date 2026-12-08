// Prueba de los precios. Correr con: node precios.check.js
const assert = require("assert");
const { PRECIOS, precioPlato, totalPedido, dinero } = require("./precios.js");

// Platillo base con proteína incluida
assert.strictEqual(precioPlato("Bowl", "Pollo"), 13.99);
// Proteína y guacamole que se suman
assert.strictEqual(Math.round(precioPlato("Tacos", "Camarón", ["Guacamole", "Cebolla"]) * 100) / 100, 18.99);
// Bowl para ahora + tacos para la cena (−15 %) + agua: la cena distinta lleva descuento
assert.strictEqual(totalPedido({ platos: [
  { platillo: "Bowl", proteina: "Pollo", cena: false, cant: 1 },
  { platillo: "Tacos", proteina: "Pollo", cena: true, cant: 1 },
], extras: ["Jamaica Vital"] }), 29.52);
// Si todo es para la cena, no hay descuento (falta el desayuno o lonche)
assert.strictEqual(totalPedido({ platos: [{ platillo: "Tacos", proteina: "Pollo", cena: true, cant: 1 }] }), 12.99);
// Cantidades: dos tacos y dos jugos iguales
assert.strictEqual(totalPedido({ platos: [{ platillo: "Tacos", proteina: "Pollo", cant: 2 }], extras: ["Green Balance", "Green Balance"] }), 43.96);
assert.strictEqual(dinero(4.5), "$4.50");
// Todo extra tiene precio positivo
for (const [k, v] of Object.entries(PRECIOS.extra)) assert.ok(v > 0, k);
console.log("ok");
