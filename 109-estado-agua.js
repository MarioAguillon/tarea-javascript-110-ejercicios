// 109 - Clasifica un triángulo por la longitud de sus lados (a, b, c) con ternarios anidados.

function tipoTriangulo(a, b, c) {
    // Primer ternario: ¿Son los tres lados iguales?
    return (a === b && b === c) ? 'Equilátero' :
           // Segundo ternario: ¿Son al menos dos lados iguales?
           (a === b || b === c || a === c) ? 'Isósceles' :
           // Si ninguna es TRUE, los tres son diferentes.
           'Escaleno';
}

// --- Bloque de Prueba ---
console.log("3, 3, 3:", tipoTriangulo(3, 3, 3));   // Esperamos: Equilátero
console.log("3, 4, 3:", tipoTriangulo(3, 4, 3));   // Esperamos: Isósceles
console.log("3, 4, 5:", tipoTriangulo(3, 4, 5));   // Esperamos: Escaleno

module.exports = tipoTriangulo;