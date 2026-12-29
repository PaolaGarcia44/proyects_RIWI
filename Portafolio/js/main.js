console.log("conectado el JS del portafolio");

// Datos fijos

// Scope global
const nombre = "Paola";
const rol = "Estudiante de desarrollo web";
const ciudad = "Medellín";
const anos_de_practica = 1;
const correo = "paogarciat147@gmail.com";
const github = "paogarciat147";
const frase = "El éxito es la suma de pequeños esfuerzos repetidos día tras día.";
// Dato que puede cambiar
let disponible = false;

// Dato intencionalmente vacío
const sitioWeb = null;

// Mostrar los tipos de datos en la consola

console.table([
    { dato: "nombre", valor: nombre, tipo: typeof nombre },
    { dato: "rol", valor: rol, tipo: typeof rol },
    { dato: "ciudad", valor: ciudad, tipo: typeof ciudad },
    { dato: "anos_de_practica", valor: anos_de_practica, tipo: typeof anos_de_practica },
    { dato: "disponible", valor: disponible, tipo: typeof disponible },
    { dato: "correo", valor: correo, tipo: typeof correo },
    { dato: "github", valor: github, tipo: typeof github },
    { dato: "sitioWeb", valor: sitioWeb, tipo: typeof sitioWeb }
]);

//tarjeta de presentación
const tarjeta = `
================================
       TARJETA DE PRESENTACIÓN
================================
Nombre: ${nombre}
Rol: ${rol}
Ciudad: ${ciudad}
Experiencia: ${anos_de_practica} años
Disponible: ${disponible}
Correo: ${correo}
GitHub: ${github}
Frase: ${frase}
Sitio web: ${sitioWeb}
================================
`;

console.log(tarjeta);

// dia 2 semana 1
// 6 ,13,20,0

/* let hora = 0;

if (hora >= 6 && hora < 12) {
    console.log("Buenos días :", hora);
} else if (hora >= 12 && hora < 18) {
    console.log("Buenas tardes :", hora);
} else {
    console.log("Buenas noches :", hora);
} */

//ternario de disponibilidad

let disponnibilidad = disponible ? "Estoy disponible para trabajar" : "No estoy disponible para trabajar";
console.log(disponnibilidad, disponible);

/* //contacto de prueba
let nombreContacto = "Juan";
let correoContacto = "juan.perezgmail.com"
let mensajeContacto = "Hola, estoy interesado en tus servicios de desarrollo web.";

//validación nombre
if (nombreContacto.trim()) {
    console.log("Nombre válido :", nombreContacto);
} else {
    console.log("El nombre no puede estar vacío :", nombreContacto);
}

//validación correo
if (correoContacto.includes("@") && correoContacto.includes(".")) {
    console.log("Correo válido :", correoContacto);
} else {
    console.log("Correo inválido :", correoContacto);
}

//validación mensaje
if (mensajeContacto.trim().length >= 20) {
    console.log("Mensaje válido :", mensajeContacto);
} else {
    console.log("El mensaje debe tener al menos 20 caracteres :", mensajeContacto);
}

//ciclo de errores
let contadorArrobas = 0;
for (let i = 0; i < correoContacto.length; i++) {
    if (correoContacto[i] === "@") {
        contadorArrobas++;
    }
}
console.log(`El correo tiene ${contadorArrobas} arroba(s)`);

// validación de errores
let errores = "";
// Validación del nombre
if (!nombreContacto.trim()) {
    errores += "El nombre no puede estar vacío.\n";
}
//Validación del correo
if (contadorArrobas !== 1 || !correoContacto.includes(".")) {
    errores += "El correo no es válido.\n";
}
//Validación del mensaje
if (mensajeContacto.trim().length < 20) {
    errores += "El mensaje debe tener al menos 20 caracteres.\n";
}

if (errores) {
    console.error("Errores encontrados:\n" + errores);
} else {
    console.info("Forma enviada correctamente");
}
 */
//dia 3 semana 1

const obtenerSaludo = (hora) =>
    hora >= 6 && hora < 12
        ? "Buenos días"
        : hora >= 12 && hora < 18
            ? "Buenas tardes"
            : "Buenas noches";

function validarContacto(nombre, correo, mensaje) {

    // SCOPE DE FUNCIÓN: variables locales.
    let errores = "";
    let contadorArrobas = 0;

    // SCOPE DE BLOQUE: i solo existe dentro del ciclo.
    for (let i = 0; i < correo.length; i++) {

        if (correo[i] === "@") {
            contadorArrobas++;
        }
    }

    if (!nombre.trim()) {
        errores += "El nombre no puede estar vacío.\n";
    }

    if (contadorArrobas !== 1 || !correo.includes(".")) {
        errores += "El correo no es válido.\n";
    }

    if (mensaje.trim().length < 20) {
        errores += "El mensaje debe tener al menos 20 caracteres.\n";
    }

    return errores.trim();
}

function capitalizar(texto = "") {

    if (texto.length === 0) {
        return "";
    }

    let resultado = texto[0].toUpperCase();

    // SCOPE DE BLOQUE: i solo existe dentro del ciclo for.
    for (let i = 1; i < texto.length; i++) {
        resultado += texto[i];
    }

    return resultado;
}

function crearContadorDeVisitas() {

    // CLOSURE: variable privada que conserva su valor.
    let visitas = 0;

    return {
        incrementar: function () {
            visitas++;
        },

        obtenerVisitas: function () {
            return visitas;
        }
    };
}

// PRUEBAS DE OBTENER SALUDO

console.assert(
    obtenerSaludo(8) === "Buenos días",
    "Error en el saludo de la mañana"
);

console.assert(
    obtenerSaludo(15) === "Buenas tardes",
    "Error en el saludo de la tarde"
);


// PRUEBAS DE VALIDAR CONTACTO

console.assert(
    validarContacto(
        "Ana",
        "ana@example.com",
        "Quiero recibir información sobre sus servicios."
    ) === "",
    "Error: el contacto debería ser válido"
);

console.assert(
    validarContacto(
        "",
        "correo",
        "Hola"
    ) !== "",
    "Error: deberían aparecer mensajes de validación"
);


// PRUEBAS DE CAPITALIZAR

console.assert(
    capitalizar("rueda libre") === "Rueda libre",
    "Error al capitalizar el texto"
);

console.assert(
    capitalizar("") === "",
    "Error al manejar un texto vacío"
);


// PRUEBAS DEL CLOSURE

const contador = crearContadorDeVisitas();

console.assert(
    contador.obtenerVisitas() === 0 && contador.visitas === undefined,
    "Error: el contador debe iniciar en cero y ser privado"
);


// Simular tres visitas.

contador.incrementar();
contador.incrementar();
contador.incrementar();

console.assert(
    contador.obtenerVisitas() === 3,
    "Error: el contador debería registrar tres visitas"
);


console.log("Saludo:", obtenerSaludo(9));

const erroresContacto = validarContacto(
    "Juan",
    "juan.perez@gmail.com",
    "Hola, estoy interesado en tus servicios de desarrollo web."
);

console.log(
    erroresContacto === ""
        ? "Contacto válido"
        : erroresContacto
);

console.log("Texto:", capitalizar("rueda libre"));

console.log("Visitas de la sesión:", contador.obtenerVisitas());