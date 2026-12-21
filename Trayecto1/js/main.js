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


// caso ejemplo
const cantidad = 2;
const total =  tarifas.electrica.medio_dia * cantidad;
console.table (tarifas);
console.log(`Total de la cotización: ${cantidad} bicicletas electricas por medio día =  $${total}.`); 