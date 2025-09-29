//  Determina si un número es par o impar usando el operador ternario.

function parOImpar(numero) {
    // El operador ternario evalúa la condición (numero % 2 === 0).
    // Si es TRUE, devuelve 'Par'.
    // Si es FALSE, devuelve 'Impar'.
    return (numero % 2 === 0) ? 'Par' : 'Impar';
}

// --- Bloque de Prueba ---
console.log("El 4 es:", parOImpar(4));   // Esperamos: Par
console.log("El 7 es:", parOImpar(7));   // Esperamos: Impar

module.exports = parOImpar;