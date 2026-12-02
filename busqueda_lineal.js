
 // EJERCICIO 3: BUSQUEDA LINEAL

// Lista de productos del inventario
const inventario = [
    { id: 304, nombre: "Teclado mecánico", stock: 12 },
    { id: 118, nombre: "Mouse inalámbrico", stock: 25 },
    { id: 512, nombre: "Monitor 24 pulgadas", stock: 7 },
    { id: 209, nombre: "Cable HDMI", stock: 40 },
    { id: 450, nombre: "Webcam HD", stock: 15 }
];

// Funcion para buscar un producto por su ID
function buscarProductoLineal(lista, idBuscado) {

    let iteraciones = 0;

    // Recorremos el arreglo usando un for
    for (let i = 0; i < lista.length; i++) {

        iteraciones++;

        // Comparamos el ID del producto
        if (lista[i].id === idBuscado) {

            console.log("Producto encontrado");
            console.log("ID:", lista[i].id);
            console.log("Nombre:", lista[i].nombre);
            console.log("Stock:", lista[i].stock);
            console.log("Indice:", i);
            console.log("Total de iteraciones:", iteraciones);

            return;
        }
    }

    // Si termina el recorrido y no lo encuentra
    console.log("Producto con ID " + idBuscado + " no encontrado.");
    console.log("Total de iteraciones:", iteraciones);
}

// PRUEBAS EN CONSOLA
console.log("BUSQUEDA LINEAL EN INVENTARIO");

console.log("\nPrueba 1:");
buscarProductoLineal(inventario, 209);

console.log("\nPrueba 2:");
buscarProductoLineal(inventario, 304);

console.log("\nPrueba 3:");
buscarProductoLineal(inventario, 999);
