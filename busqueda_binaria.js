const ordenesServicio = [
    { codigo: 2010, servicio: "Mantenimiento preventivo", costo: 120 },
    { codigo: 2024, servicio: "Cambio de batería", costo: 180 },
    { codigo: 2039, servicio: "Diagnóstico general", costo: 90 },
    { codigo: 2055, servicio: "Alineación y balanceo", costo: 150 },
    { codigo: 2071, servicio: "Revisión de frenos", costo: 210 },
    { codigo: 2088, servicio: "Limpieza de inyectores", costo: 240 },
    { codigo: 2104, servicio: "Cambio de aceite", costo: 160 }
];

function buscarOrdenBinaria(ordenesOrdenadas, codigoBuscado) {

    let inicio = 0;
    let fin = ordenesOrdenadas.length - 1;
    let saltos = 0;

    while (inicio <= fin) {

        let medio = Math.floor((inicio + fin) / 2);

        saltos++;

        if (ordenesOrdenadas[medio].codigo === codigoBuscado) {

            console.log("Orden encontrada");
            console.log("Codigo:", ordenesOrdenadas[medio].codigo);
            console.log("Servicio:", ordenesOrdenadas[medio].servicio);
            console.log("Costo:", ordenesOrdenadas[medio].costo);
            console.log("Indice:", medio);
            console.log("Total de saltos:", saltos);

            return;
        }

        if (codigoBuscado < ordenesOrdenadas[medio].codigo) {
            fin = medio - 1;
        } else {
            inicio = medio + 1;
        }
    }

    console.log("Orden con codigo " + codigoBuscado + " no encontrada.");
    console.log("Total de saltos:", saltos);
}

// PRUEBAS EN CONSOLA
console.log("BUSQUEDA BINARIA DE ORDENES");

console.log("\nPrueba 1:");
buscarOrdenBinaria(ordenesServicio, 2055);

console.log("\nPrueba 2:");
buscarOrdenBinaria(ordenesServicio, 2010);

console.log("\nPrueba 3:");
buscarOrdenBinaria(ordenesServicio, 9999);
