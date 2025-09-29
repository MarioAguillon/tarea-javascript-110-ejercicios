// clasificacion sw edad conternarios

function clasificarEdad(edad) {
    // Primer ternario: ¿Es menor de 18?
    return (edad < 18) ? 'Menor' : 
           // Segundo ternario: ¿Es menor de 65? (Significa que está entre 18 y 64)
           (edad < 65) ? 'Adulto' : 
           // Si ambas son FALSE, es 65 o más.
           'Jubilado';
}

// --- Bloque de Prueba ---
console.log("Edad 15:", clasificarEdad(15));  // Esperamos: Menor
console.log("Edad 40:", clasificarEdad(40));  // Esperamos: Adulto
console.log("Edad 70:", clasificarEdad(70));  // Esperamos: Jubilado

module.exports = clasificarEdad; // exportamos la funcion para pruebas externas