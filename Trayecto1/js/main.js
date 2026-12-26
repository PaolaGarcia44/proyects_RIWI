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

let respuesta;

do {
const tipoBicicleta = prompt("Ingrese el tipo de bicicleta (urbana, montana, electrica):").trim().toLowerCase();
const plan = prompt("Ingrese el plan: (una_hora, medio_dia, dia_completo)").trim().toLowerCase();
const cantidad2 = Number(prompt("Ingrese la cantidad de bicicletas:"));
const dia = prompt (" ingrese el día de la semana:").trim().toLowerCase();

console.log("Tipo:", tipoBicicleta);
console.log("Plan:", plan);
console.log("Cantidad:", cantidad2);
console.log("Día:", dia);
//CONDICIONALES PARA VALIDAR LA CANTIDAD DE BICICLETAS
if (Number.isNaN(cantidad2) || cantidad2 < 1) {
    console.warn("Cantidad inválida.");
} else {
    console.log(" cantidad valida")


// SWITCH PARA VALIDAR EL TIPO DE BICICLETA Y PLAN

let total2 = 0;
let tarifaValida = true;

switch (tipoBicicleta) {

    case "urbana":
        switch (plan) {
            case "una_hora":
                total2 = tarifas.urbana.una_hora * cantidad2;
                break;

            case "medio_dia":
                total2 = tarifas.urbana.medio_dia * cantidad2;
                break;

            case "dia_completo":
                total2 = tarifas.urbana.dia_completo * cantidad2;
                break;

            default:
                console.warn("Plan no válido");
                tarifaValida = false;
        }
        break;

    case "montana":
        switch (plan) {
            case "una_hora":
                total2 = tarifas.montana.una_hora * cantidad2;
                break;

            case "medio_dia":
                total2 = tarifas.montana.medio_dia * cantidad2;
                break;

            case "dia_completo":
                total2 = tarifas.montana.dia_completo * cantidad2;
                break;

            default:
                console.warn("Plan no válido");
                tarifaValida = false;
        }
        break;

    case "electrica":
        switch (plan) {
            case "una_hora":
                total2 = tarifas.electrica.una_hora * cantidad2;
                break;

            case "medio_dia":
                total2 = tarifas.electrica.medio_dia * cantidad2;
                break;

            case "dia_completo":
                total2 = tarifas.electrica.dia_completo * cantidad2;
                break;

            default:
                console.warn("Plan no válido");
                tarifaValida = false;
        }
        break;

    default:
        console.warn("Tipo de bicicleta no válido");
        tarifaValida = false;
}
if (tarifaValida) {

let descuento = 0;
let totalFinal = total2;
let mensajeDescuento = descuento > 0 ? "Promoción aplicada" : "Sin promoción";

 if (tipoBicicleta === "urbana" && dia === "martes") {

    const bicicletasCobradas = Math.ceil(cantidad2 / 2);

    totalFinal = (total2 / cantidad2) * bicicletasCobradas;

    descuento = total2 - totalFinal;

} else if (
    tipoBicicleta === "electrica" &&
    ["lunes", "martes", "miercoles", "jueves"].includes(dia)
) {

    descuento = total2 * 0.20;
    totalFinal = total2 - descuento;

}

// ACTUALIZAR MENSAJE DE PROMOCIÓN
mensajeDescuento = descuento > 0 ? "Promoción aplicada" : "Sin promoción";

// RESULTADO DE LA COTIZACIÓN

            console.log(`Subtotal: $${total2}`);
            console.log(`Descuento aplicado: $${descuento}`);
            console.log(`Mensaje: ${mensajeDescuento}`);
            console.log(`Total final: $${totalFinal}`);

            alert(
                `COTIZACIÓN RUEDA LIBRE\n\n` +
                `Bicicleta: ${tipoBicicleta}\n` +
                `Plan: ${plan}\n` +
                `Cantidad: ${cantidad2}\n` +
                `Día: ${dia}\n\n` +
                `Subtotal: $${total2}\n` +
                `Descuento: $${descuento}\n` +
                `Total final: $${totalFinal}`
            );
        }

        }

        // MENÚ PARA REPETIR LA COTIZACIÓN

 respuesta = (prompt(
        'Escriba "salir" para terminar o cualquier otra tecla para realizar otra cotización.'
    ) || "").trim().toLowerCase();

} while (respuesta !== "salir");

console.log("Cotizador finalizado.");
alert("Gracias por utilizar Rueda Libre.");
    


    