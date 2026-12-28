console.log("conectado el JS del portafolio");

// Datos fijos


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

let hora = 0;

if (hora >= 6 && hora < 12) {
    console.log("Buenos días :",hora);
} else if (hora >= 12 && hora < 18) {
    console.log("Buenas tardes :",hora);
} else {
    console.log("Buenas noches :",hora);
}

//ternario de disponibilidad

let disponnibilidad = disponible ? "Estoy disponible para trabajar" : "No estoy disponible para trabajar";
console.log (disponnibilidad, disponible);

//contacto de prueba
let nombreContacto = "Juan";
let correoContacto = "juan.perezgmail.com"
let mensajeContacto = "Hola, estoy interesado en tus servicios de desarrollo web.";

//validación nombre
if (nombreContacto.trim()){
    console.log ("Nombre válido :",nombreContacto);
} else {
    console.log ("El nombre no puede estar vacío :",nombreContacto);
}

//validación correo
if (correoContacto.includes("@") && correoContacto.includes(".")) {
    console.log("Correo válido :",correoContacto);
} else {
    console.log("Correo inválido :",correoContacto);
}

//validación mensaje
if (mensajeContacto.trim().length >= 20) {
    console.log("Mensaje válido :",mensajeContacto);
} else {
    console.log("El mensaje debe tener al menos 20 caracteres :",mensajeContacto);
}

//ciclo de errores
let contadorArrobas = 0;
for ( let i = 0; i < correoContacto.length; i++) {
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
if ( contadorArrobas !== 1 || !correoContacto.includes(".")) {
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