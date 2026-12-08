// Nutrición por porción de cada opción del armador "Arma tu plato".
// Clave: "grupo:Opción en español", igual que en el menú de index.html. Ejemplo:
//   "proteína:Pollo": { kcal: 180, prot: 31, azucar: 0 },
// VALORES APROXIMADOS (dic-2026): porciones típicas de restaurante, no las de ABU, por los
// valores de referencia del USDA (SR Legacy) por 100 g. Cambiarlos por los de la tabla
// "Porciones ABU" cuando la cocina pese sus porciones. Mientras falte un dato, el armador muestra "—".
const NUTRI = {
  "platillo:Tacos": { kcal: 170, prot: 4.4, azucar: 0.7 }, // tortilla_maiz 78 g
  "platillo:Burrito": { kcal: 245, prot: 6.6, azucar: 2.1 }, // tortilla_harina 80 g
  "platillo:Omelet enrollado": { kcal: 302, prot: 14.7, azucar: 2.6 }, // huevo_revuelto 110 g + tortilla_harina 45 g
  "platillo:Bowl": { kcal: 10, prot: 0.7, azucar: 0.7 }, // lechuga 60 g
  "platillo:Plato": { kcal: 113, prot: 3.0, azucar: 0.5 }, // tortilla_maiz 52 g
  "platillo:Torta": { kcal: 264, prot: 8.9, azucar: 1.0 }, // bolillo 90 g
  "proteína:Bistec (asada)": { kcal: 217, prot: 31.3, azucar: 0.0 }, // res_asada 113 g
  "proteína:Pollo": { kcal: 186, prot: 35.0, azucar: 0.0 }, // pollo 113 g
  "proteína:Al pastor": { kcal: 260, prot: 29.3, azucar: 0.0 }, // cerdo_pastor 113 g
  "proteína:Pescado": { kcal: 145, prot: 29.6, azucar: 0.0 }, // pescado 113 g
  "proteína:Camarón": { kcal: 112, prot: 27.1, azucar: 0.0 }, // camaron 113 g
  "proteína:Verduras": { kcal: 73, prot: 3.3, azucar: 3.5 }, // verduras 113 g
  "proteína:Barbacoa": { kcal: 240, prot: 37.7, azucar: 0.0 }, // barbacoa 113 g
  "arroz:Arroz blanco": { kcal: 147, prot: 3.1, azucar: 0.1 }, // arroz_blanco 113 g
  "arroz:Arroz integral": { kcal: 139, prot: 3.1, azucar: 0.2 }, // arroz_integral 113 g
  "arroz:Arroz rojo mexicano": { kcal: 147, prot: 2.9, azucar: 1.1 }, // arroz_rojo 113 g
  "frijoles:Pintos enteros": { kcal: 162, prot: 10.2, azucar: 0.3 }, // pinto 113 g
  "frijoles:Pintos refritos": { kcal: 103, prot: 6.2, azucar: 0.6 }, // refritos 113 g
  "frijoles:Negros enteros": { kcal: 149, prot: 10.1, azucar: 0.3 }, // negro 113 g
  "frijoles:Negros refritos": { kcal: 103, prot: 6.2, azucar: 0.6 }, // refritos 113 g
  "salsa:Sin picante": { kcal: 21, prot: 0.9, azucar: 2.3 }, // salsa 57 g
  "salsa:Picante media": { kcal: 21, prot: 0.9, azucar: 2.3 }, // salsa 57 g
  "salsa:Muy picante": { kcal: 21, prot: 0.9, azucar: 2.3 }, // salsa 57 g
  "topping:Cebolla": { kcal: 6, prot: 0.2, azucar: 0.6 }, // cebolla 14 g
  "topping:Cilantro": { kcal: 0, prot: 0.0, azucar: 0.0 }, // cilantro 2 g
  "topping:Lechuga": { kcal: 5, prot: 0.3, azucar: 0.3 }, // lechuga 28 g
  "topping:Queso": { kcal: 84, prot: 5.1, azucar: 0.6 }, // queso_fresco 28 g
  "topping:Guacamole": { kcal: 91, prot: 1.1, azucar: 0.4 }, // aguacate 57 g
  "topping:Pico de gallo": { kcal: 12, prot: 0.5, azucar: 1.6 }, // jitomate 40 g + cebolla 12 g + cilantro 2 g
  "topping:Pico de gallo con nopal": { kcal: 10, prot: 0.7, azucar: 1.1 }, // nopal 30 g + jitomate 20 g + cebolla 6 g
  "topping:Elote": { kcal: 55, prot: 1.9, azucar: 2.6 }, // elote 57 g
  "topping:Crema agria": { kcal: 55, prot: 0.7, azucar: 1.0 }, // crema_agria 28 g
  "acomp:Fruta": { kcal: 34, prot: 0.7, azucar: 7.0 }, // fruta 113 g
  "acomp:Verduras": { kcal: 73, prot: 3.3, azucar: 3.5 }, // verduras 113 g
  "acomp:Ensalada": { kcal: 15, prot: 0.9, azucar: 1.4 }, // lechuga 60 g + jitomate 25 g
  // Elegir "sin" no suma nada: estos ceros son reales, no estimados.
  "arroz:Sin arroz": { kcal: 0, prot: 0, azucar: 0 },
  "frijoles:Sin frijoles": { kcal: 0, prot: 0, azucar: 0 },
};

// Suma las opciones elegidas. Si falta el dato de alguna, devuelve null
// para no mostrar un total incompleto como si fuera real.
function totalNutri(claves, tabla = NUTRI) {
  const total = { kcal: 0, prot: 0, azucar: 0 };
  for (const clave of claves) {
    const n = tabla[clave];
    if (!n) return null;
    total.kcal += n.kcal; total.prot += n.prot; total.azucar += n.azucar;
  }
  return total;
}

if (typeof module !== "undefined") module.exports = { NUTRI, totalNutri };
