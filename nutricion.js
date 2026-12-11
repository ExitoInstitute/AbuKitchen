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
  // Extras (APROXIMADOS, por porción servida): receta típica con los ingredientes del menú de bebidas
  // y valores de referencia USDA. Las bebidas van sin azúcar añadida (el azúcar va aparte).
  // Sopas: tazón de 12 oz (~340 g)
  "extra:Sopa de pollo": { kcal: 140, prot: 20, azucar: 3 },      // caldo 200 g + pollo 60 g + zanahoria, calabacita y papa 80 g
  "extra:Albóndigas": { kcal: 260, prot: 16, azucar: 4 },         // caldo 180 g + 4 albóndigas de res y arroz 100 g + verduras 100 g
  "extra:Barbacoa": { kcal: 230, prot: 31, azucar: 2 },           // carne de res deshebrada 90 g + consomé 230 g
  "extra:Mariscos": { kcal: 165, prot: 26, azucar: 5 },           // camarón 50 g + pescado 50 g + caldo de jitomate 200 g + verduras 40 g
  // Postres
  "extra:Barra de proteína": { kcal: 200, prot: 10, azucar: 8 },  // barra casera de avena y nueces, 50 g
  "extra:Flan": { kcal: 150, prot: 4.5, azucar: 22 },             // rebanada de 100 g con caramelo
  "extra:Arroz con leche": { kcal: 180, prot: 5, azucar: 20 },    // 150 g
  // Bebidas calientes: 12 oz, sin azúcar añadida (como dice el docx)
  "extra:Café de olla": { kcal: 5, prot: 0.3, azucar: 0 },        // café con canela, sin piloncillo
  "extra:Café regular": { kcal: 2, prot: 0.3, azucar: 0 },
  "extra:Café descafeinado": { kcal: 2, prot: 0.3, azucar: 0 },
  "extra:Chocolate caliente": { kcal: 175, prot: 11, azucar: 15 }, // leche 2 % 300 ml + cacao sin azúcar 10 g (el azúcar es de la leche)
  // Aguas frescas: 16 oz, bajas en azúcar
  "extra:Jamaica Vital": { kcal: 5, prot: 0, azucar: 0.5 },       // infusión de jamaica + limón
  "extra:Pepino Fresh": { kcal: 15, prot: 0.5, azucar: 1.5 },     // pepino 80 g + limón + hierbabuena
  "extra:Chía Vida": { kcal: 52, prot: 1.7, azucar: 0.3 },        // chía 10 g + limón + hierbabuena
  "extra:Tamarindo Fresh": { kcal: 75, prot: 0.8, azucar: 17 },   // pulpa de tamarindo 30 g (azúcar natural de la fruta)
  // Jugos de bienestar: 16 oz
  "extra:Green Balance": { kcal: 100, prot: 2.8, azucar: 13 },    // espinaca 30 g + pepino 150 g + apio 60 g + manzana verde 100 g + jengibre 5 g
  "extra:Oat & Berry Heart": { kcal: 205, prot: 6.4, azucar: 6 }, // frutos rojos 100 g + avena 20 g + chía 10 g + linaza 7 g
  "extra:Ruby Heart": { kcal: 140, prot: 2.8, azucar: 22 },       // betabel 100 g + zanahoria 100 g + manzana 100 g + limón (receta confirmada)
  "extra:Calm & Bloom": { kcal: 160, prot: 2.3, azucar: 30 },     // piña 120 g + mango 100 g + maracuyá 40 g + infusión de manzanilla (receta confirmada)
  // Smoothies: 16 oz (recetas por confirmar)
  "extra:Verde Vital": { kcal: 80, prot: 1.7, azucar: 12 },       // espinaca 30 g + pepino 100 g + manzana verde 100 g + limón
  "extra:Berry Vital": { kcal: 165, prot: 6.5, azucar: 19 },      // fresas 100 g + arándanos 75 g + yogurt natural sin azúcar 150 g
  "extra:Tropical Mango": { kcal: 205, prot: 6.6, azucar: 31 },   // mango 120 g + piña 80 g + yogurt natural sin azúcar 150 g
  "extra:Con Proteína": { kcal: 450, prot: 37.5, azucar: 26 },    // plátano 100 g + avena 30 g + leche 250 ml + proteína en polvo 30 g
  // Tamales (todavía no a la venta): 1 tamal de ~130 g, masa con menos manteca
  "extra:Tamal de pollo": { kcal: 260, prot: 11, azucar: 2 },               // pollo en salsa verde
  "extra:Tamal de res": { kcal: 290, prot: 12, azucar: 2 },                 // res en salsa roja
  "extra:Tamal de queso con jalapeños": { kcal: 280, prot: 9, azucar: 2 },
  "extra:Tamal de desayuno": { kcal: 300, prot: 11, azucar: 1.5 },          // huevo, chorizo o jamón
  "extra:Tamal dulce": { kcal: 260, prot: 3, azucar: 15 },
  "extra:Tamal de verduras": { kcal: 220, prot: 5, azucar: 3 },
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
