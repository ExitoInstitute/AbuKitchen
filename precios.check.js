// Prueba de los precios. Correr con: node precios.check.js
const assert = require("assert");
const { PRECIOS, precioPlato, totalPedido, dinero } = require("./precios.js");

// Platillo base con proteína incluida
assert.strictEqual(precioPlato("Bowl", "Pollo"), 13.99);
// Proteína y guacamole que se suman
assert.strictEqual(Math.round(precioPlato("Tacos", "Camarón", ["Guacamole", "Cebolla"]) * 100) / 100, 17.99);
// Cena con 15 % de descuento + extras
assert.strictEqual(totalPedido({ platillo: "Bowl", proteina: "Pollo", cena: true, extras: ["Jamaica Vital"] }), 30.37);
// Dos platillos y dos jugos iguales
assert.strictEqual(totalPedido({ platillo: "Tacos", proteina: "Pollo", cantidad: 2, extras: ["Green Balance", "Green Balance"] }), 43.96);
assert.strictEqual(dinero(4.5), "$4.50");
// Todo extra tiene precio positivo
for (const [k, v] of Object.entries(PRECIOS.extra)) assert.ok(v > 0, k);
console.log("ok");
