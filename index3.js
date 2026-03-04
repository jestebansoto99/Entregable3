const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

// --- Funciones de Operación ---
const suma = (a, b) => a + b;
const resta = (a, b) => a - b;
const multiplicacion = (a, b) => a * b;
const division = (a, b) => (b === 0 ? "Error: No se puede dividir entre 0" : a / b);

function calculadora(num1, num2, operacion) {
    switch (operacion.toLowerCase()) {
        case "suma": return suma(num1, num2);
        case "resta": return resta(num1, num2);
        case "multiplicacion": return multiplicacion(num1, num2);
        case "division": return division(num1, num2);
        default: return "Operación no válida";
    }
}

// --- Lógica de Interacción ---
function preguntar() {
    console.log("\n----------------------------");
    readline.question("Ingrese operación (suma, resta, multiplicacion, division) o escriba 'salir': ", (op) => {
        
        // Verificación de salida inmediata
        if (op.toLowerCase() === "salir") {
            console.log("\nCerrando calculadora... ¡Adiós! 👋\n");
            readline.close();
            return;
        }

        // Validación de operación válida antes de pedir números
        const operacionesValidas = ["suma", "resta", "multiplicacion", "division"];
        if (!operacionesValidas.includes(op.toLowerCase())) {
            console.log("❌ Error: Operación desconocida. Intenta de nuevo.");
            return preguntar(); // Reinicia el ciclo
        }

        readline.question("Introduce el primer número: ", (n1) => {
            readline.question("Introduce el segundo número: ", (n2) => {
                const num1 = parseFloat(n1);
                const num2 = parseFloat(n2);

                // Validación de que sean números reales
                if (isNaN(num1) || isNaN(num2)) {
                    console.log("❌ Error: Por favor, ingresa solo números.");
                } else {
                    const resultado = calculadora(num1, num2, op);
                    console.log(`\n✅ RESULTADO: ${resultado}`);
                }

                // Recursión para mantener el bucle infinito hasta 'salir'
                preguntar();
            });
        });
    });
}

console.clear(); // Limpia la consola al iniciar
console.log("=== CALCULADORA INTERACTIVA DE CONSOLA ===");
preguntar();