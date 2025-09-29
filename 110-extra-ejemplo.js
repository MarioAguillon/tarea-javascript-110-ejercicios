//Determina el estado del agua (Sólido, Líquido, Gaseoso) a presión estándar (0°C y 100°C)

function estadoAgua(temperatura) {
    // Primer ternario: ¿Es la temperatura menor o igual a 0°C?
    return (temperatura <= 0) ? 'Sólido (Hielo)' :
           // Segundo ternario: ¿Es la temperatura menor a 100°C? (Significa que está entre 0 y 99.99...)
           (temperatura < 100) ? 'Líquido (Agua)' :
           // Si ambas son FALSE, es 100°C o más.
           'Gaseoso (Vapor)';
}

// --- Bloque de Prueba ---
console.log("-5°C:", estadoAgua(-5));    // Esperamos: Sólido (Hielo)
console.log("50°C:", estadoAgua(50));    // Esperamos: Líquido (Agua)
console.log("100°C:", estadoAgua(100));  // Esperamos: Gaseoso (Vapor)

module.exports = estadoAgua;