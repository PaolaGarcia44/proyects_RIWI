console.log("Rueda Libre JS v0.1 cargado");

const tarifas = {
    urbana: {
        una_hora: 10000,
        medio_dia: 30000,
        dia_completo: 50000
    },

    montana: {
        una_hora: 15000,
        medio_dia: 45000,
        dia_completo: 70000
    },

    electrica: {
        una_hora: 25000,
        medio_dia: 70000,
        dia_completo: 110000
    }
};


console.table(tarifas);

// dia 2 semana 1
//VARIABLES PARA USUARIO
function iniciarCotizador() {
let respuesta;

do {
const tipoBicicleta = prompt("Ingrese el tipo de bicicleta (urbana, montana, electrica):").trim().toLowerCase();
const plan = prompt("Ingrese el plan: (una_hora, medio_dia, dia_completo)").trim().toLowerCase();
const cantidad2 = Number(prompt("Ingrese la cantidad de bicicletas:"));
const dia = ((prompt("Ingrese el día de la semana:") || "")
            .trim().toLowerCase()) ||  "lunes";
console.log("Tipo:", tipoBicicleta);
console.log("Plan:", plan);
console.log("Cantidad:", cantidad2);
console.log("Día:", dia);

//CONDICIONALES PARA VALIDAR LA CANTIDAD DE BICICLETAS
 if (!Number.isInteger(cantidad2) || cantidad2 < 1) {

            console.warn("Cantidad inválida."); }


else {

            // Consultar tarifa
            const tarifa = obtenerTarifa(tipoBicicleta, plan);

            if (tarifa === null) {

                console.warn("Tipo de bicicleta o plan no válido.");

            } else {

                // Calcular valores de la cotización
                const subtotal = calcularSubtotal(tarifa, cantidad2);

                const totalFinal = cotizar(
                    tipoBicicleta,
                    plan,
                    cantidad2,
                    dia
                );

                const descuento = subtotal - totalFinal;

                const mensajeDescuento = descuento > 0
                    ? "Promoción aplicada"
                    : "Sin promoción";

                // Mostrar resultado
                console.log(`Subtotal: ${formatearPesos(subtotal)}`);
                console.log(`Descuento aplicado: ${formatearPesos(descuento)}`);
                console.log(`Mensaje: ${mensajeDescuento}`);
                console.log(`Total final: ${formatearPesos(totalFinal)}`);

                alert(
                    `COTIZACIÓN RUEDA LIBRE\n\n` +
                    `Bicicleta: ${tipoBicicleta}\n` +
                    `Plan: ${plan}\n` +
                    `Cantidad: ${cantidad2}\n` +
                    `Día: ${dia}\n\n` +
                    `Subtotal: ${formatearPesos(subtotal)}\n` +
                    `Descuento: ${formatearPesos(descuento)}\n` +
                    `Total final: ${formatearPesos(totalFinal)}`
                );
            }
        }

        // Menú para repetir la cotización
        respuesta = (prompt(
            'Escriba "salir" para terminar o cualquier otra tecla para realizar otra cotización.'
        ) || "").trim().toLowerCase();

    } while (respuesta !== "salir");

    console.log("Cotizador finalizado.");
    alert("Gracias por utilizar Rueda Libre.");
}

// dia 3 semana 1

function obtenerTarifa (tipo,plan)
{
if (!tarifas[tipo] || tarifas[tipo][plan]=== undefined) {
    return null;
}
return tarifas[tipo][plan];
}


function aplicarPromocion (subtotal, tipo, dia, cantidad){
if (tipo === "urbana" && dia === "martes") {
    const bicicletasCobradas = Math.ceil(cantidad / 2);
        const tarifa = subtotal / cantidad;
    return tarifa * bicicletasCobradas;
}else if (tipo === "electrica" && ["lunes", "martes", "miercoles", "jueves"].includes(dia)) {
    const descuento = subtotal * 0.20;
    return subtotal - descuento;

}
return subtotal;
}
function calcularSubtotal(tarifa, cantidad) {
    return tarifa * cantidad;
}
function cotizar (tipo,plan,cantidad=1,dia="lunes"){
const tarifa = obtenerTarifa(tipo,plan);
if (tarifa ===null || !Number.isInteger(cantidad) || cantidad < 1) {
    return null;
}
const subtotal = calcularSubtotal(tarifa, cantidad);
const totalFinal = aplicarPromocion(subtotal, tipo, dia, cantidad);
return totalFinal;
}

function formatearPesos(valor) {
    let numero = Math.trunc(valor).toString();
    let resultado = "";
    let contador = 0;

    for (let i = numero.length - 1; i >= 0; i--) {
        resultado = numero[i] + resultado;
        contador++;

        if (contador % 3 === 0 && i !== 0) {
            resultado = "." + resultado;
        }
    }

    return "$" + resultado;
}

// PRUEBAS DEL COTIZADOR

console.assert(
    cotizar("urbana", "una_hora") === 10000,
    "Error en la tarifa urbana"
);

console.assert(
    cotizar("urbana", "una_hora", 2, "martes") === 10000,
    "Error en la promoción de bicicletas urbanas"
);

console.assert(
    cotizar("urbana", "una_hora", 3, "martes") === 20000,
    "Error en la promoción urbana con cantidad impar"
);

console.assert(
    cotizar("electrica", "una_hora", 1, "lunes") === 20000,
    "Error en la promoción de bicicletas eléctricas"
);

console.assert(
    cotizar("electrica", "una_hora", 2, "viernes") === 50000,
    "Error en la tarifa eléctrica sin promoción"
);

console.assert(
    cotizar("montana", "medio_dia", 2, "viernes") === 90000,
    "Error en la tarifa de bicicletas de montaña"
);

// INICIAR MENÚ
iniciarCotizador();
