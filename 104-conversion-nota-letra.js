
// Regla: Divisible por 4 Y (NO divisible por 100 O divisible por 400).

function esBisiesto(anio) {
    // La condición es la lógica completa de bisiesto entre paréntesis.
    // Si es TRUE, devuelve 'Bisiesto'.
    // Si es FALSE, devuelve 'No Bisiesto'.
    const condicion = (anio % 4 === 0) && (anio % 100 !== 0 || anio % 400 === 0);
    
    return condicion ? 'Bisiesto' : 'No Bisiesto';
}

// --- Bloque de Prueba ---
console.log("1900 es:", esBisiesto(1900)); // Esperamos: No Bisiesto (Divisible por 100 y no por 400)
console.log("2000 es:", esBisiesto(2000)); // Esperamos: Bisiesto (Divisible por 400)
console.log("2024 es:", esBisiesto(2024)); // Esperamos: Bisiesto (Divisible por 4)
console.log("2023 es:", esBisiesto(2023)); // Esperamos: No Bisiesto

module.exports = esBisiesto;