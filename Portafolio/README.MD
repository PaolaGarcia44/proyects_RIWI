 #Portafolio

 Documentación
 `Index.html`

Se creó la estructura principal del portafolio web, incluyendo el contenido y las secciones que presentan la información, los proyectos y los datos de contacto.

 `style.css`

Se agregaron los estilos visuales del portafolio: colores, tipografías, distribución, espaciado y diseño de los diferentes elementos de la página.

 Archivos principales

- `Index.html`: estructura y contenido de la página.
- `style.css`: estilos y presentación visual.

EXPLORACIÓN DE EFECTOS:

Explorando un poco con el framework de boostrap , descubri que no hay manera de que haya efectos para los
textos y navbar pero pude investigar que si se puede aplicar con librerias de css. de esta manera hice que el portafolio tenga varios de ellos que son los siguientes:


## Exploración de efectos

Explorando el framework Bootstrap, descubrí que no trae efectos de animación para los textos ni para el navbar. Investigué y encontré que sí se pueden agregar con librerías externas de CSS y JavaScript. Así que el portafolio usa las siguientes:

<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>


- **Dónde se ve:** navbar (`navbar`, `sticky-top`, `shadow`), tarjetas (`card`, `rounded-4`), botones (`btn`, `rounded-pill`) e insignias (`badge`).
- **Nota:** el archivo `.js` es el que hace que el menú del celular se abra y se cierre.

### 2. Animate.css 4.1.1

- **Qué es:** una librería de CSS con animaciones listas para usar con clases.
- **Por qué la usé:** porque Bootstrap no trae animaciones para textos ni para el navbar.

<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/animate.css@4.1.1/animate.min.css">


- **Dónde se ve:**
  - Navbar: `animate__fadeInDown` (baja suavemente al cargar).
  - Textos del inicio: `animate__fadeInUp` y `animate__fadeIn`.
  - Botón "Ver proyectos": `animate__fadeIn` con `animate__delay-2s` (aparece de último).

### 3. AOS 2.3.4 (Animate On Scroll)

- **Qué es:** una librería que activa animaciones cuando se baja por la página.
- **Por qué la usé:** Animate.css solo se ve al cargar la página. Con AOS las tarjetas de proyectos aparecen cuando llego a esa sección.*

<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.css">
<script src="https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.js"></script>
<script>
  AOS.init({ duration: 800, once: true });
</script>

- **Dónde se ve:** en las tarjetas de proyectos, con `data-aos="fade-up"` y `data-aos-delay` (150 y 300) para que salgan una tras otra.
- **Nota:** `once: true` hace que la animación ocurra solo una vez.

### 4. Font Awesome 6.5.2

- **Qué es:** una librería de iconos.
- **Por qué la usé:** para poner los iconos de GitHub, LinkedIn y portafolio en los botones de contacto.
- **Cómo se agrega:**

<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">


- **Dónde se ve:** en la sección Contacto, con las clases `fa-github`, `fa-linkedin` y `fa-briefcase`.

## Otros detalles

- **Botón de subir:** el triángulo es un `svg` escrito directamente en el HTML, sin librería. El botón es fijo (`position: fixed`) y sube con `href="#inicio"`.
- **Desplazamiento suave:** `scroll-behavior: smooth` en `style.css`.

----------------------------------------------------------------------------------------------------------------------
# implementación de JS en PORTAFOLIO

¿por qué no es undefined y si es null?

por que se sabe que el contenido es vacio y se coloco intencionalmente...se sabe que hay algo y se deja vacio
para cambiarlo despues,pero undefined puede salir si se imprime un valor que no tiene una variable definida.es
por eso que sale null por que tenemos la variable y se declaro intencionalmente vacia.

¿que se hizo hoy?
se realizo la integración DE JS, se realiza unas pequeñas pruebas con la creación de variables y sus tipos de 
variables se une con el html del portafolio y se procede a continuar a verificar si funciona

## Captura de funcionamiento de JavaScript

![Funcionamiento de JavaScript](img/capturadefuncionamientodeJS.png)

# implementación de VALIDACIÓN 

## ¿Qué se agregó hoy?

Se agregaron nuevas funcionalidades al archivo `js/main.js`:

- Saludo personalizado según la hora usando `if / else if / else`.
- Disponibilidad para nuevos proyectos usando un ternario.
- Validación del nombre, correo y mensaje de contacto.
- Conteo de arrobas (`@`) mediante un ciclo `for`.
- Acumulación y reporte de errores en consola.

### Capturas de la funcionalidad


![HORA 6](img/Horario6.png) 
![HORA 13](img/Horario13.png)
![HORA 20](img/Horario20.png)
![HORA 0](img/Horario0.png)
![ERRORES DE @ y false](img/erroresFALSE&&@.png)  


### ¿Cómo se probó?

Se realizaron pruebas en la consola del navegador:

- **Saludo:** horas 6, 13, 20 y 0.
- **Disponibilidad:** valores `true` y `false`.
- **Correo:** sin arroba, con dos arrobas y con una arroba.
- **Contacto:** nombre vacío y mensaje con menos de 20 caracteres.
- **Reporte:** se comprobó que muestra todos los errores juntos.

### Resultado

Se completó la actividad y se practicó el uso de condicionales, ciclos, operadores lógicos y validaciones en JavaScript.

