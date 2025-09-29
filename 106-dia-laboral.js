// Convierte uma nota numerica (0 100) a una letra (A, B, , C, D)

function notaALetra(nota) {
    // Nota > 90? -> A
    return (nota >= 90) ? 'A' :
           // Nota > 80? -> B
           (nota >= 80) ? 'B' :
           // Nota > 70? -> C
           (nota >= 70) ? 'C' :
           // Nota > 60? -> D
           (nota >= 60) ? 'D' :
           // Si ninguna es TRUE, es F
           'F';
}

// --- Bloque de Prueba ---
console.log("Nota 95:", notaALetra(95)); // Esperamos: A
console.log("Nota 78:", notaALetra(78)); // Esperamos: C
console.log("Nota 55:", notaALetra(55)); // Esperamos: F

module.exports = notaALetra;