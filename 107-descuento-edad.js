

function diaLaboral(dia) {
    // Si el día es Sábado (6) O Domingo (7).
    // Si es TRUE, devuelve 'Fin de Semana'.
    // Si es FALSE, devuelve 'Laboral'.
    return (dia === 6 || dia === 7) ? 'Fin de Semana' : 'Laboral';
}

// --- Bloque de Prueba ---
console.log("Día 3 (Miércoles):", diaLaboral(3)); // Esperamos: Laboral
console.log("Día 6 (Sábado):", diaLaboral(6));    // Esperamos: Fin de Semana

module.exports = diaLaboral;