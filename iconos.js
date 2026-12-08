// Íconos dibujados de cada opción del armador. Aparecen en "Tu pedido" a medida que el cliente elige.
// Para quitarlos: borrar este archivo, su <script> y el bloque "mi-plato" de index.html.
// Clave: "grupo:Opción en español", igual que en el menú de index.html.
const ICONOS = (() => {
  const svg = b => `<svg viewBox="0 0 48 48" fill="none" stroke="#26261F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
  const tazon = (relleno = "") => `${relleno}<path d="M6 24h36a18 16 0 0 1-36 0z" fill="#fff"/>`;
  const monton = c => `<path d="M8 25c0-13 32-13 32 0" fill="${c}"/>`;
  const puntos = (c, pts) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.3" fill="${c}" stroke="none"/>`).join("");
  const arroz = c => svg(tazon(monton(c) + puntos("#26261F33", [[15, 21], [21, 17], [28, 17], [33, 21], [20, 22], [27, 22], [24, 19]])));
  const frijolEntero = c => svg(tazon(monton(c) + [[14, 22], [20, 18], [27, 17], [33, 21], [23, 22], [29, 22]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="2" fill="${c}"/>`).join("")));
  const frijolRefrito = c => svg(tazon(monton(c) + `<path d="M15 20c4-4 12-4 17 0M19 23c3-2 7-2 10 0" stroke="#ffffff88"/>`));
  const salsa = (c, chiles = 0) => svg(`<path d="M11 20h26l-3 17H14z" fill="#fff"/><ellipse cx="24" cy="20" rx="13" ry="4" fill="${c}"/>`
    + [0, 1].slice(0, chiles).map(i => `<path d="M${30 + i * 6} 8c3 2 3 7 0 9" stroke="#C0392B" stroke-width="3"/>`).join(""));
  const hojas = c => `<path d="M10 25c2-6 6-9 10-7 2-5 8-6 11-2 4-2 8 2 7 9" fill="${c}"/>`;

  return {
    // Platillos
    "platillo:Tacos": svg(`<path d="M6 20a18 18 0 0 0 36 0z" fill="#E8B64B"/><path d="M9 20c4-5 8 1 12-4s8 2 12-3 6 4 7 5" stroke="#5E8C3A" stroke-width="3"/>${puntos("#C0392B", [[16, 18], [27, 17], [34, 18]])}`),
    "platillo:Burrito": svg(`<rect x="6" y="15" width="34" height="18" rx="9" fill="#E9C98B"/><circle cx="35" cy="24" r="8" fill="#F4E3B5"/>${puntos("#8B4A2B", [[33, 22], [36, 26]])}${puntos("#5E8C3A", [[37, 21], [32, 26]])}<path d="M14 18c-2 4-2 8 0 12" stroke="#C9A46A"/>`),
    "platillo:Omelet enrollado": svg(`<rect x="6" y="15" width="34" height="18" rx="9" fill="#F5D35C"/><circle cx="35" cy="24" r="8" fill="#FBE7A1"/><path d="M35 24a3 3 0 1 1 3-3" stroke="#C9A46A"/>${puntos("#5E8C3A", [[14, 20], [20, 27], [26, 19]])}`),
    "platillo:Bowl": svg(tazon(hojas("#A6C85A") + `<path d="M26 17c4-3 9-1 10 4" fill="#5E8C3A"/>`)),
    "platillo:Plato": svg(`<circle cx="24" cy="24" r="19" fill="#fff"/><path d="M24 10a14 14 0 0 1 0 28z" fill="#A6C85A"/><path d="M24 24v14a14 14 0 0 1-14-14z" fill="#BE5939"/><path d="M24 24H10a14 14 0 0 1 14-14z" fill="#8DB9B1"/>`),
    "platillo:Torta": svg(`<path d="M8 22a16 11 0 0 1 32 0z" fill="#D9A35B"/><path d="M7 25c3-2 5 2 8 0s5 2 8 0 5 2 8 0 5 2 9 0" stroke="#5E8C3A" stroke-width="3"/><rect x="9" y="27" width="30" height="4" rx="2" fill="#8B4A2B"/><rect x="8" y="32" width="32" height="7" rx="3.5" fill="#D9A35B"/>${puntos("#FFF4D6", [[18, 15], [25, 13], [31, 16]])}`),
    // Proteína o relleno
    "proteína:Bistec (asada)": svg(`<path d="M10 20c4-8 22-10 28-2 5 7-2 16-12 16S6 28 10 20z" fill="#8B4A2B"/><path d="M16 17l14 12M22 14l13 11" stroke="#C98A5E"/>`),
    "proteína:Pollo": svg(`<ellipse cx="20" cy="20" rx="12" ry="10" fill="#D9A066" transform="rotate(-40 20 20)"/><path d="M28 28l8 8" stroke-width="5"/><path d="M28 28l8 8" stroke="#fff" stroke-width="2.5"/><circle cx="38" cy="36" r="2.5" fill="#fff"/><circle cx="36" cy="39" r="2.5" fill="#fff"/>`),
    "proteína:Al pastor": svg(`<rect x="8" y="22" width="11" height="10" rx="3" fill="#D1622F"/><rect x="20" y="26" width="11" height="10" rx="3" fill="#D1622F"/><rect x="16" y="13" width="11" height="10" rx="3" fill="#B84E22"/><path d="M33 12l8 12h-14z" fill="#F2C94C"/>`),
    "proteína:Pescado": svg(`<path d="M8 24c6-9 20-9 26 0-6 9-20 9-26 0z" fill="#A7C4CF"/><path d="M34 24l8-6v12z" fill="#A7C4CF"/><circle cx="15" cy="22" r="1.5" fill="#26261F"/>`),
    "proteína:Camarón": svg(`<path d="M15 35c-7-8-1-22 11-22 8 0 12 6 10 12" stroke="#26261F" stroke-width="11"/><path d="M15 35c-7-8-1-22 11-22 8 0 12 6 10 12" stroke="#F08A5D" stroke-width="7"/><path d="M15 35l-6 4M15 35l-2 6" stroke="#F08A5D" stroke-width="3"/><circle cx="32" cy="16" r="1.3" fill="#26261F"/>`),
    "proteína:Verduras": svg(`<rect x="21" y="26" width="6" height="14" rx="2" fill="#A6C85A"/><circle cx="17" cy="21" r="7" fill="#5E8C3A"/><circle cx="31" cy="21" r="7" fill="#5E8C3A"/><circle cx="24" cy="15" r="7" fill="#5E8C3A"/>`),
    "proteína:Barbacoa": svg(`<path d="M8 34c0-12 8-20 16-20s16 8 16 20z" fill="#7A3B2E"/><path d="M13 30c4-5 7-1 10-6M21 32c4-6 8-2 12-8M28 33c3-3 5-1 8-5" stroke="#C0735A"/>`),
    // Arroz
    "arroz:Arroz blanco": arroz("#FFFFFF"),
    "arroz:Arroz integral": arroz("#C9A46A"),
    "arroz:Arroz rojo mexicano": arroz("#E07A4F"),
    // Frijoles
    "frijoles:Pintos enteros": frijolEntero("#B07A4F"),
    "frijoles:Pintos refritos": frijolRefrito("#9C6A44"),
    "frijoles:Negros enteros": frijolEntero("#3A3434"),
    "frijoles:Negros refritos": frijolRefrito("#3A3434"),
    // Salsa
    "salsa:Sin picante": salsa("#7FA650"),
    "salsa:Picante media": salsa("#E07A4F", 1),
    "salsa:Muy picante": salsa("#C0392B", 2),
    // Ingredientes adicionales
    "topping:Cebolla": svg(`<circle cx="24" cy="24" r="14" fill="#F3EEF5"/><circle cx="24" cy="24" r="9"/><circle cx="24" cy="24" r="4"/>`),
    "topping:Cilantro": svg(`<path d="M24 44V28" stroke="#5E8C3A" stroke-width="2.5"/><path d="M24 30c-12 0-16-9-11-15 3 5 8 7 11 4-4-7 0-14 6-14s7 8 3 14c4 1 8-2 9-6 6 7 0 17-18 17z" fill="#5E8C3A"/>`),
    "topping:Lechuga": svg(`<path d="M8 30c0-12 8-20 18-20s14 8 14 14-6 12-16 12S8 36 8 30z" fill="#A6C85A"/><path d="M14 32c6-4 12-10 20-18M20 26l-2-6M27 20l4 3" stroke="#5E8C3A"/>`),
    "topping:Queso": svg(`<path d="M8 32l28-16 4 16z" fill="#F7E7A6"/><path d="M8 32h32v6H8z" fill="#EFD77F"/><circle cx="28" cy="27" r="2"/><circle cx="20" cy="29" r="1.5"/>`),
    "topping:Guacamole": svg(`<path d="M24 7c8 0 13 11 13 19a13 13 0 0 1-26 0c0-8 5-19 13-19z" fill="#3E6B2A"/><path d="M24 12c5 0 9 8 9 14a9 9 0 0 1-18 0c0-6 4-14 9-14z" fill="#C9DD7A" stroke="none"/><circle cx="24" cy="28" r="5" fill="#8B5A2B"/>`),
    "topping:Pico de gallo": svg(`<rect x="9" y="24" width="8" height="8" rx="2" fill="#E04B3F"/><rect x="20" y="28" width="8" height="8" rx="2" fill="#F3EEF5"/><rect x="18" y="16" width="8" height="8" rx="2" fill="#E04B3F"/><rect x="30" y="22" width="8" height="8" rx="2" fill="#5E8C3A"/>`),
    "topping:Pico de gallo con nopal": svg(`<ellipse cx="18" cy="20" rx="10" ry="13" fill="#5E8C3A"/>${puntos("#26261F", [[15, 14], [21, 18], [16, 25]])}<rect x="28" y="24" width="8" height="8" rx="2" fill="#E04B3F"/><rect x="30" y="34" width="8" height="7" rx="2" fill="#F3EEF5"/>`),
    "topping:Elote": svg(`<ellipse cx="24" cy="22" rx="8" ry="15" fill="#F2C94C"/><path d="M18 14h12M17 20h14M17 26h14M18 32h12M24 8v28" stroke="#C9A02B" stroke-width="1.3"/><path d="M16 30c-6 2-8 8-6 12 4-2 8-6 10-10M32 30c6 2 8 8 6 12-4-2-8-6-10-10" fill="#7FA650"/>`),
    "topping:Crema agria": svg(`<path d="M10 30h28l-3 10H13z" fill="#fff"/><path d="M13 30c0-5 5-5 6-9s3-9 5-9 4 5 5 9 6 4 6 9" fill="#FDFBF5"/>`),
    // Acompañamiento
    "acomp:Fruta": svg(`<path d="M7 18a17 17 0 0 0 34 0z" fill="#E8505B"/><path d="M7 18a17 17 0 0 0 34 0" stroke="#5E8C3A" stroke-width="4"/>${puntos("#26261F", [[18, 24], [24, 27], [30, 24]])}`),
    "acomp:Verduras": svg(`<path d="M27 12c5 0 9 4 8 9L14 40c-3 2-7-2-5-5l13-21c1-1 3-2 5-2z" fill="#F08A2E"/><path d="M30 13c1-5 4-7 8-7-1 4-3 6-6 8M32 15c4-2 8-1 10 2-4 2-7 1-9 0" fill="#5E8C3A"/><path d="M17 30l4 2M21 24l4 2M25 18l3 2" stroke="#C9661F"/>`),
    "acomp:Ensalada": svg(tazon(hojas("#A6C85A") + `<circle cx="30" cy="18" r="4" fill="#E04B3F"/>`)),
    // "Sin" arroz o frijoles: tazón vacío tachado, para que la cuadrícula siempre tenga 6
    "arroz:Sin arroz": svg(tazon() + `<path d="M11 38L37 12" stroke="#BE5939" stroke-width="3"/>`),
    "frijoles:Sin frijoles": svg(tazon() + `<path d="M11 38L37 12" stroke="#BE5939" stroke-width="3"/>`),
    // Extras
    "extra:Sopa": svg(tazon(`<ellipse cx="24" cy="24" rx="17" ry="4" fill="#E8B64B"/>`) + `<path d="M18 16c-2-3 2-5 0-8M24 16c-2-3 2-5 0-8M30 16c-2-3 2-5 0-8" stroke="#8a8a80"/>`),
    "extra:Agua fresca": svg(`<path d="M13 10h22l-3 30H16z" fill="#fff"/><path d="M14.5 18h19l-2 21h-15z" fill="#C2185B"/><circle cx="34" cy="11" r="6" fill="#B5D26A"/><path d="M34 5v12M28 11h12" stroke="#7FA650" stroke-width="1.3"/>`),
    "extra:Jugo": svg(`<path d="M13 10h22l-3 30H16z" fill="#fff"/><path d="M14.5 17h19l-2 22h-15z" fill="#7FA650"/><path d="M30 10c2-5 6-6 9-5-1 4-4 6-9 5" fill="#5E8C3A"/>`),
    "extra:Smoothie": svg(`<path d="M13 12h22l-3 28H16z" fill="#fff"/><path d="M13.6 16h20.8l-2.6 23h-15.6z" fill="#F29BB2"/><path d="M14 16c3-3 6 0 9-2s7 1 11-1" stroke="#26261F"/><path d="M27 16l5-12h4" stroke="#BE5939" stroke-width="3"/>`),
    "extra:Postre": svg(`<path d="M12 36l4-18h16l4 18z" fill="#F5D35C"/><path d="M16 18h16l1 4c-3 2-15 2-18 0z" fill="#B5651D"/><path d="M8 38h32" stroke-width="3"/>`),
  };
})();

if (typeof module !== "undefined") module.exports = { ICONOS };
