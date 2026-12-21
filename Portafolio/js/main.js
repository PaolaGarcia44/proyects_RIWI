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
let disponible = true;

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