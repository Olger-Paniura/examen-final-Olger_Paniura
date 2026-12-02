
const grafo = require("./grafos.js");

function buscarRutaMinimaBFS(grafo, origen, destino) {

    if (!grafo[origen] || !grafo[destino]) {
        return "Uno de los distritos no existe en el mapa.";
    }
    let cola = [[origen]];
    let visitados = [origen];

    while (cola.length > 0) {

        let ruta = cola.shift();

        let actual = ruta[ruta.length - 1];

        if (actual === destino) {
            return ruta;
        }

        for (let vecino of grafo[actual]) {

            if (!visitados.includes(vecino)) {

                visitados.push(vecino);
                let nuevaRuta = [...ruta, vecino];


                cola.push(nuevaRuta);
            }
        }
    }

    return "No existe una ruta entre los distritos.";
}

// PRUEBAS EN CONSOLA
console.log("BUSQUEDA DE RUTAS CON BFS");

console.log("Ruta de La Molina a Chorrillos:");
console.log(buscarRutaMinimaBFS(grafo, "La Molina", "Chorrillos"));

console.log("\nRuta de Ate a Barranco:");
console.log(buscarRutaMinimaBFS(grafo, "Ate", "Barranco"));

console.log("\nPrueba con un distrito inexistente:");
console.log(buscarRutaMinimaBFS(grafo, "San Miguel", "Barranco"));
