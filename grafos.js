const grafo = {
    "La Molina": ["Ate", "San Borja", "Surco"],
    "Ate": ["La Molina", "Santa Anita", "San Luis"],
    "Santa Anita": ["Ate", "San Luis", "El Agustino"],
    "San Luis": ["Ate", "Santa Anita", "San Borja", "La Victoria"],
    "San Borja": ["La Molina", "San Luis", "Surco", "Surquillo"],
    "Surco": ["La Molina", "San Borja", "Barranco", "Chorrillos"],
    "Surquillo": ["San Borja", "Miraflores", "Barranco"],
    "Miraflores": ["Surquillo", "San Isidro", "Barranco"],
    "Barranco": ["Surco", "Surquillo", "Miraflores", "Chorrillos"],
    "Chorrillos": ["Surco", "Barranco"]
};

function buscarDistrito(grafo, distrito) {
    if (grafo[distrito] !== undefined) {
        return "Vecinos de " + distrito + ": " +
            grafo[distrito].join(", ");
    } else {
        return "El distrito " + distrito + " no existe en el mapa.";
    }
}

console.log("RED DE CONEXIONES DE LIMA");

for (const distrito in grafo) {
    console.log(distrito + ": " + grafo[distrito].join(", "));
}

console.log("\nPRUEBAS DE BUSQUEDA");

console.log(buscarDistrito(grafo, "Surco"));
console.log(buscarDistrito(grafo, "Chorrillos"));
console.log(buscarDistrito(grafo, "San Miguel"));

module.exports = grafo;

