// 108 - Aplica un descuento del 10% si la edad es menor de 18 o mayor de 65.

function aplicarDescuento(precio, edad) {
    // Condición: ¿Edad menor de 18 O mayor de 65?
    const esElegible = (edad < 18 || edad > 65);
    
    // Ternario: Si es elegible, aplica 10% de descuento (precio * 0.9).
    // Si no es elegible, mantiene el precio original.
    const precioFinal = esElegible ? precio * 0.9 : precio;
    
    // Usamos toFixed para redondear el resultado a 2 decimales
    return parseFloat(precioFinal.toFixed(2));
}

// --- Bloque de Prueba ---
console.log("Precio $100, Edad 10:", aplicarDescuento(100, 10)); // Esperamos: 90
console.log("Precio $100, Edad 40:", aplicarDescuento(100, 40)); // Esperamos: 100
console.log("Precio $150, Edad 70:", aplicarDescuento(150, 70)); // Esperamos: 135

module.exports = aplicarDescuento; 