// Nutrición por porción de cada opción del armador "Arma tu plato".
// Clave: "grupo:Opción en español", igual que en el menú de index.html. Ejemplo:
//   "proteína:Pollo": { kcal: 180, prot: 31, azucar: 0 },
// Los números salen de los gramos por porción que da la cocina (tabla "Porciones ABU")
// y de los datos del USDA FoodData Central. Mientras falte un dato, el armador muestra "—".
const NUTRI = {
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
