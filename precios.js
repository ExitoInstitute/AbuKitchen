// Precios PROPUESTOS de ABU para pedido directo (dic-2026), pendientes de aprobar por la jefa.
// Investigación de mercado y razones: ABU/Precios/Propuesta de precios ABU.md
// Para cambiar un precio, cambia el número aquí; la web se actualiza sola.
const PRECIOS = {
  // Platillo armado: incluye proteína (pollo, al pastor, barbacoa o verduras), arroz, frijoles,
  // salsa, ingredientes adicionales y acompañamiento
  platillo: { "Tacos": 12.99, "Burrito": 13.99, "Omelet enrollado": 11.99, "Bowl": 13.99, "Plato": 14.99, "Torta": 12.99 },
  // Lo que se suma al platillo
  proteina: { "Bistec (asada)": 2, "Pescado": 2.5, "Camarón": 3 },
  topping: { "Guacamole": 3 },
  // "Llévate tu cena": el segundo platillo, para la noche, con descuento
  descuentoCena: 0.15,
  // Sopas (12 oz), postres, bebidas y tamales
  extra: {
    "Sopa de pollo": 9.99, "Albóndigas": 10.99, "Barbacoa": 11.99, "Mariscos": 13.99,
    "Barra de proteína": 4.49, "Flan": 5.49, "Arroz con leche": 4.99,
    "Café de olla": 3.99, "Café regular": 2.99, "Café descafeinado": 2.99, "Chocolate caliente": 4.49,
    "Jamaica Vital": 4.49, "Pepino Fresh": 4.49, "Chía Vida": 4.49, "Tamarindo Fresh": 4.49,
    "Green Balance": 8.99, "Oat & Berry Heart": 8.99, "Ruby Heart": 8.99, "Calm & Bloom": 8.99,
    "Verde Detox": 8.49, "Berry Vital": 8.49, "Tropical Mango": 8.49, "Con Proteína": 9.99,
    "Tamal de pollo": 3.99, "Tamal de res": 3.99, "Tamal de queso con jalapeños": 3.99,
    "Tamal de desayuno": 3.99, "Tamal dulce": 3.99, "Tamal de verduras": 3.99,
  },
  // Paquetes
  cenaFamiliar: 49.99,        // 4 platillos listos para calentar
  oficinaPorPersona: 12.99,   // lonche de oficina, desde 10 personas
  docenaTamales: 39.99,
};

const dinero = n => `$${n.toFixed(2)}`;

// Precio de un platillo armado
function precioPlato(platillo, proteina, toppings = [], p = PRECIOS) {
  return p.platillo[platillo] + (p.proteina[proteina] || 0) + toppings.reduce((s, t) => s + (p.topping[t] || 0), 0);
}

// Una línea del pedido: platillo × cantidad; si es "para la cena" y el pedido trae al menos
// un platillo para ahora (desayuno o lonche), lleva el descuento de la cena
function precioLinea(x, hayAhora, p = PRECIOS) {
  const unidad = precioPlato(x.platillo, x.proteina, x.toppings || [], p);
  return unidad * (x.cant || 1) * (x.cena && hayAhora ? 1 - p.descuentoCena : 1);
}

// Total del pedido: todas las líneas de platillos + extras (un nombre por unidad)
function totalPedido({ platos = [], extras = [] }, p = PRECIOS) {
  const hayAhora = platos.some(x => !x.cena);
  const total = platos.reduce((s, x) => s + precioLinea(x, hayAhora, p), 0) + extras.reduce((s, n) => s + (p.extra[n] || 0), 0);
  return Math.round(total * 100) / 100;
}

if (typeof module !== "undefined") module.exports = { PRECIOS, precioPlato, precioLinea, totalPedido, dinero };
