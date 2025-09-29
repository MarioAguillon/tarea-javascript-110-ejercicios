// 103 - Determina si un número es positivo, negativo o cero usando ternario anidado.

function signoNumero(n) {
    // Primer ternario: ¿Es positivo? (n > 0)
    // Si es TRUE, devuelve 'Positivo'.
    // Si es FALSE, pasa a la segunda condición (ternario anidado).
    return (n > 0) ? 'Positivo' : 
           // Segundo ternario: ¿Es negativo? (n < 0)
           (n < 0) ? 'Negativo' : 
           // Si ambas son FALSE, debe ser cero.
           'Cero';
}

// --- Bloque de Prueba ---
console.log("El 10 es:", signoNumero(10));  // Esperamos: Positivo
console.log("El -5 es:", signoNumero(-5));  // Esperamos: Negativo
console.log("El 0 es:", signoNumero(0));    // Esperamos: Cero

module.exports = signoNumero;