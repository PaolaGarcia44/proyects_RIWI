# RUEDA LIBRE

## Descripción del proyecto

Rueda Libre es una página web para una empresa que alquila bicicletas en Medellín. En la página se puede ver la flota, las tarifas, los recorridos y también se puede hacer una reserva. Además hice Rueda Nocturna, que es una landing para salidas en bici de noche (de jueves a sábado) con planes, rutas y un formulario de inscripción.

El proyecto lo fui armando por partes: primero solo HTML con etiquetas semánticas, después CSS propio, después Bootstrap 5 y al final Tailwind con DaisyUI. En este README dejé toda la bitácora de como fue ese proceso.

 
## Enlaces publicados
 
- Rueda Libre:https://paolagarcia44.github.io/proyects_RIWI/main/Trayecto1/DAY1.html
- Rueda Nocturna: https://paolagarcia44.github.io/proyects_RIWI/main/Trayecto1/Nocturna/componentes.html
- Repositorio: https://github.com/PaolaGarcia44/proyects_RIWI/tree/main/Trayecto1

## Páginas
 
| Página        | Archivo                             |
|---------------|-------------------------------------|
| Inicio        | `DAY1.html`                         |
| Reservas      | `paginas/reservas.html`             |
| Tarifas       | `paginas/tarifas.html`              |
| Rueda Nocturna| `Nocturna/componentes.html`         |

## Tecnologías
 
- HTML5 y CSS3
- Bootstrap 5 (en Rueda Libre)
- Tailwind CSS 4 y DaisyUI (en Rueda Nocturna)
- Bootstrap Icons
- Git y GitHub
- DevTools, el validador del W3C y WebAIM Contrast Checker

### Mi recomendación para Rueda Libre
 
Yo recomiendo seguir con **Tailwind** para Rueda Libre. Es verdad que al comienzo toca aprender más clases y eso demora, pero deja mantener los colores, los botones y las tarjetas con el estilo propio del proyecto. Además ayuda a que la página se vea bien en celular, tablet y computador.
 
Bootstrap también es buena opción si se necesita sacar una página rápido, pero Tailwind se ajusta mejor a la imagen que quiere tener Rueda Libre.
 
## Capturas
 
### Escritorio
![Escritorio](img/capturas/escritorio.png)

### Celular
![Celular](img/capturas/celular.png)

### Modo oscuro
![Modo oscuro](img/capturas/oscuro.png)

## Aprendizajes
La verdad tailwind no me gusto sin usar libreria era mucho más dificil, pero sin la libreria
es un dolor de cabeza, apredi varias cosas pero principalmente en que el front-end no se me da mucho 
jajja , continuando con la idea es que boopstrap es un poco más rapido de implementar pero es más 
estructurado tailwind. 

## Autora:
# PAOLA ANDREA GARCIA TANGARIFE 
 
## 1. Archivos revisados

- DAY1.html: página de inicio del sitio.
- paginas/reservas.html: formulario para solicitar una reserva.
- paginas/tarifas.html: tarifas de alquiler y recorridos.
- img/logo.png, img/image1.jpg e img/image2.jpg: imágenes utilizadas por las
  páginas del reto.

No se encontraron archivos CSS ni JavaScript en Reto1. Se documenta su papel
previsto en la sección 3, pero actualmente el navegador presenta la estructura
y ejecuta la validación nativa de HTML.

## 2. Rol de HTML, CSS y JavaScript

- HTML: define la estructura, el contenido y el significado de la interfaz.
  Ejemplo concreto de las etiquetas y pestañas;
  en reservas.html, `form`, `fieldset`, `legend`, `label` e
  `input` organizan la reserva y permiten validar campos como correo, fecha y
  cantidad.
- CSS controlará la presentación visual, el espaciado, la distribución
  responsive y el contraste. Ejemplo concreto para este sitio:
  `body { color: #1F2937; background: #FFF8E7; }` y un estilo de enlace o
  botón con color de foco visible.

- JavaScript añadirá comportamiento que HTML no cubre por sí solo. Ejemplo
  concreto: escuchar el evento `submit`, mostrar un resumen accesible de la
  reserva y actualizar dinámicamente el costo según el tipo de bicicleta, el
  plan y la cantidad. No se agregó JavaScript todavia por que esta en construcción desde cero de estructura,
  pero el formulario actual funciona con validación HTML nativa.

## 3. Comunicación HTTP local

Para probar códigos HTTP se debe servir la carpeta Reto1 con un servidor local
en el puerto 8000. Los resultados registrados son:

REGISTRO DE PETICIONES HTTP

| Petición | Protocolo | Host | Puerto | Ruta | Resultado |
|---|---|---|---|---|---|
| `http://localhost:8000/DAY1.html` | HTTP | localhost | 8000 | `/DAY1.html` | 200 OK: documento encontrado |
| `http://localhost:8000/ruta-inexistente.html` | HTTP | localhost | 8000 | `/ruta-inexistente.html` | 404 Not Found: recurso inexistente |


La URL local completa se descompone así: `http` es el protocolo, `localhost`
es el host, `8000` es el puerto y `/DAY1.html` es la ruta del recurso.
La apertura directa mediante `file:///C:/Users/Paola/proyects_RIWI/Reto1/...`
usa el protocolo `file`, no tiene host ni puerto HTTP y por eso no permite
registrar códigos HTTP 200 o 404.

## 4. Estructura y contenido

4.0 Esquema de regiones

Cada página sigue esta estructura semántica:

Página
├── header
│   └── nav y título
├── main
│   ├── section o article de contenido principal
│   └── aside para información complementaria, cuando aplica
└── footer


En DAY1.html, `main` contiene presentación, servicios, proceso, beneficios,
ubicación y contacto. En tarifas.html contiene las tablas y la información
complementaria. En reservas.html contiene el contacto, el horario y el
formulario dividido en los `fieldset` de datos, alquiler y confirmación.

4.1 DAY1.html

- Encabezado con el nombre del sitio y menú de navegación.
- Enlaces a las páginas de tarifas y reservas.
- Secciones de presentación, servicios, proceso de alquiler, beneficios,
  ubicación y contacto.
- Imágenes de la carpeta img y un mapa incrustado.
- Pie de página con la información de Rueda Libre.

4.2 paginas/tarifas.html

- Menú con enlaces al inicio y a reservas.
- Tabla de tarifas para bicicletas urbana, montaña y eléctrica.
- Tabla de recorridos: Río y parques, Sabores de barrio y Reto Las Palmas.
- Información sobre elementos recomendados para llevar.
- Enlace para realizar una reserva.

4.3 paginas/reservas.html

- Datos del cliente: nombre, documento, correo y celular.
- Datos del alquiler: fecha, tipo de bicicleta, plan, cantidad y recorrido
  guiado.
- Comentarios adicionales y aceptación obligatoria de las políticas.
- Botón para enviar la reserva.
- Correo de contacto y horario de atención.

## 5. Tabla de rutas relativas


+---------------------------+---------------------------+-------------------------+----------+
| Archivo de origen        | Recurso o destino         | Ruta escrita            | ¿Existe? |
+---------------------------+---------------------------+-------------------------+----------+
| DAY1.html                | paginas/tarifas.html      | paginas/tarifas.html     | Sí       |
| DAY1.html                | paginas/reservas.html     | paginas/reservas.html    | Sí       |
| DAY1.html                | img/image1.jpg            | img/image1.jpg           | Sí       |
| DAY1.html                | img/image2.jpg            | img/image2.jpg           | Sí       |
----------------------------------------------------------------------------------------------
| paginas/tarifas.html     | DAY1.html                 | ../DAY1.html             | Sí       |
| paginas/tarifas.html     | paginas/reservas.html     | reservas.html            | Sí       |
| paginas/tarifas.html     | img/logo.png              | ../img/logo.png          | Sí       |
----------------------------------------------------------------------------------------------
| paginas/reservas.html    | DAY1.html                 | ../DAY1.html             | Sí       |
| paginas/reservas.html    | paginas/tarifas.html      | tarifas.html             | Sí       |
| paginas/reservas.html    | img/logo.png              | ../img/logo.png          | Sí       |
+---------------------------+---------------------------+-------------------------+----------+


Las rutas se calculan desde la carpeta del archivo que contiene el enlace.
`../` sube desde paginas hasta Reto1, mientras que una ruta sin `../` busca
el recurso en la misma carpeta.

## 6. Semántica HTML: auditoría, hallazgos y correcciones

No había etiquetas `div` ni `span` en los tres HTML. Por tanto, no fue
necesario conservar ninguna de ellas ni justificar su permanencia.

REGISTRO DE HALLAZGOS Y CORRECCIONES

| Hallazgo | Corrección aplicada |
|---|---|
| Se usaba `<center>`, una etiqueta de presentación obsoleta, para agrupar contenido. | Se eliminó en encabezados. Las imágenes promocionales se agruparon con `figure` y `figcaption`, y las llamadas a la acción con `p` y `a`. CSS podrá controlar la alineación. |
| El botón de envío contenía un enlace a `DAY1.html`, por lo que no enviaba la reserva. | Se dejó un único `<button type="submit">Enviar reserva</button>`. |
| El label de tipo de bicicleta apuntaba a `tipo`, pero el select tenía `id` y `name` con espacios. | Se normalizó a `id="tipo"` y `name="tipo"`. |
| El campo documento tenía un `title` que hablaba de comenzar por 3, regla del celular. | Se corrigió el mensaje para indicar entre 6 y 10 dígitos. |
| Celular tenía `required` repetido y mensajes poco precisos. | Se dejó un solo `required` y se aclaró que debe tener 10 dígitos y comenzar por 3. |
| `scope="row"` estaba aplicado a celdas `td` de valores y recorridos. | Se retiró de los `td`; se mantuvo en los encabezados `th` donde corresponde. |
| El título de tarifas no tenía espacio antes de la barra vertical. | Se corrigió a "Tarifas \| Rueda Libre". |
| Enlaces abiertos en otra pestaña no tenían siempre una relación de seguridad. | Se agregó `rel="noopener noreferrer"` a los enlaces con `target="_blank"`. |

## 7. Justificación de controles

- Nombre completo: `text`, porque recibe texto; es obligatorio y tiene mínimo
  3 caracteres.
- Documento: `text` con `pattern`, porque se valida como una cadena de 6 a 10
  dígitos.
- Correo: `email`, porque el navegador valida su formato.
- Celular: `tel`, porque representa un número telefónico; exige 10 dígitos y
  comienza por 3.
- Fecha: `date`, con mínimo 2026-11-01 y máximo 2026-12-31.
- Tipo, plan y recorrido: `select`, porque las alternativas son limitadas y
  cada selección es obligatoria.
- Cantidad: `number`, con valores entre 1 y 6.
- Comentarios: `textarea`, porque permite texto libre y es opcional.
- Políticas: `checkbox` obligatorio, porque registra una aceptación explícita.

## 8. Tabla de pruebas de validación
Cada prueba se plantea con los demás campos válidos y se intenta enviar el
formulario.

TABLA DE PRUEBAS DE VALIDACIÓN DEL FORMULARIO
| Campo | Dato de prueba | Resultado esperado | Resultado obtenido |
|---|---|---|---|
| Nombre completo | Ana | Rechazar por tener menos de 3 caracteres. | Bloqueado por `minlength`. |
| Documento | 12345 | Rechazar por tener menos de 6 dígitos. | Bloqueado por `pattern`. |
| Documento | 12345678901 | Rechazar por tener más de 10 dígitos. | Bloqueado por `pattern`. |
| Correo | correo-invalido | Rechazar por formato incorrecto. | Bloqueado por `type=email`. |
| Celular | 2123456789 | Rechazar por no comenzar por 3. | Bloqueado por `pattern`. |
| Celular | 300123456 | Rechazar por no tener 10 dígitos. | Bloqueado por `minlength`/`pattern`. |
| Fecha | 2026-10-31 | Rechazar por ser anterior al mínimo. | Bloqueado por `min`. |
| Fecha | 2027-01-01 | Rechazar por ser posterior al máximo. | Bloqueado por `max`. |
| Tipo de bicicleta | Opción inicial vacía | Rechazar por no seleccionar tipo. | Bloqueado por `required`. |
| Plan | Opción inicial vacía | Rechazar por no seleccionar plan. | Bloqueado por `required`. |
| Cantidad | 0 | Rechazar por ser menor que 1. | Bloqueado por `min`. |
| Cantidad | 7 | Rechazar por ser mayor que 6. | Bloqueado por `max`. |
| Recorrido guiado | Opción inicial vacía | Rechazar por no seleccionar recorrido. | Bloqueado por `required`. |
| Políticas | Casilla sin marcar | Rechazar por no aceptar políticas. | Bloqueado por `required`. |

## 9. Auditoría de accesibilidad

- Todos los documentos tienen `lang="es"`, `charset` y `viewport`.
- Los encabezados siguen una jerarquía de página, secciones y artículos.
- Los campos del formulario tienen `label` asociado mediante `for` e `id`.
- Las imágenes tienen texto alternativo descriptivo.
- El mapa tiene `title` para lectores de pantalla.
- Las tablas tienen encabezados `th` con `scope="col"` y encabezados de fila
  con `scope="row"`.
- Los controles de selección tienen una opción inicial explícita y obligatoria.
- La navegación usa enlaces reales; las acciones de envío usan un botón real.
- Se eliminaron `center` y el enlace anidado dentro de un botón para evitar
  semántica ambigua.
- Pendiente para una futura hoja CSS: conservar foco visible, no depender solo
  del color y adaptar tablas e imágenes a pantallas pequeñas.

 ## 10. Mapa de uso de color y contraste

+------------------+----------+---------------------------------------------+
| Color            | Código   | Uso propuesto                               |
+------------------+----------+---------------------------------------------+
| Blanco           | #FFFFFF  | Fondo claro y texto sobre fondos oscuros. |
| Verde Ruta       | #317F43  | Botones y elementos de navegación.        |
| Naranja Pedal    | #EC7C26  | Destacados y acentos visuales.            |
| Azul Noche       | #191970  | Texto, títulos y fondos de botones.       |
| Crema            | #FFFDD0  | Fondo principal cálido.                   |
| Gris Asfalto     | #5E5E5D  | Texto secundario sobre fondos claros.     |
+------------------+----------+---------------------------------------------+

## 11. CLASIFICACIÓN DE COMBINACIONES DE COLOR

Criterio WCAG AA:
- Texto normal: contraste mínimo de 4.5:1.
- Texto grande: contraste mínimo de 3:1.
- Menos de 3:1: no apto para texto, ni siquiera grande.

| Combinación | Contraste aproximado | Clasificación | Uso |
|---|---|---|---|
| Blanco sobre Naranja Pedal | 2.8:1 | No apta | No usar para texto sobre naranja. |
| Blanco sobre Verde Ruta | 4.94:1 | Apta para texto normal | Texto blanco en botones verdes. |
| Azul Noche sobre Naranja Pedal | 5.28:1 | Apta para texto normal | Texto azul sobre fondo naranja. |
| Azul Noche sobre Crema | 14.29:1 | Apta para texto normal | Texto principal sobre fondo crema. |
| Gris Asfalto sobre Crema | 6.24:1 | Apta para texto normal | Texto secundario sobre fondo crema. |
| Verde Ruta sobre Crema | 4.75:1 | Apta para texto normal | Texto verde sobre fondo crema. |
| Naranja Pedal sobre Crema | 2.7:1 | No apta | No usar para texto sobre crema. |
| Blanco sobre Azul Noche | 14.84:1 | Apta para texto normal | Texto blanco sobre fondo azul oscuro. |

## 12. MAPA DE USO DE COLOR ELEGIDO

Las combinaciones que más me gustan por el momento son Azul Noche con
Crema y Azul Noche con Blanco. Se propone aplicarlas así:

+------------------+------------------+-----------------------------------------------+
| Elemento         | Color            | Uso                                           |
+------------------+------------------+-----------------------------------------------+
| Texto principal  | Azul Noche       | Texto sobre fondo crema o blanco.             |
| Fondo principal  | Crema            | Fondo general de la página.                   |
| Fondo alterno    | Blanco           | Formularios, tablas y bloques de lectura.     |
| Botones          | Azul Noche       | Botones con texto blanco.                     |
| Enlaces          | Azul Noche       | Enlaces sobre crema o blanco; subrayarlos.    |
| Acentos visuales | Naranja Pedal    | Decoración o destacados sin texto pequeño.    |
| Botones verdes   | Verde Ruta       | Pueden llevar texto blanco, por su contraste. |
+------------------+------------------+-----------------------------------------------+

Conclusión:
Azul Noche sobre Crema y Azul Noche sobre Blanco son las combinaciones
preferidas y tienen contraste suficiente para texto normal. Blanco sobre
Verde Ruta también es apta para texto normal.

Blanco sobre Naranja Pedal y Naranja Pedal sobre Crema no alcanzan el mínimo
de 3:1 para texto grande, por lo que no se usarán para texto. El naranja se
reservará para acentos visuales o se combinará con texto Azul Noche.

## 13. PALETA PROPUESTA POR EL CLIENTE

El cliente propuso los siguientes códigos.

+------------------+----------+--------------------------------------+
| Color            | Código   | Uso propuesto por el cliente         |
+------------------+----------+--------------------------------------+
| Verde Ruta       | #1E7A4F| Botones y enlaces                    |
| Naranja Pedal    | #F39A2B| Destacados y botones secundarios     |
| Azul Noche       | #14213D| Títulos y encabezado                 |
| Crema            | #FAF6EF| Fondo general                        |
| Gris Asfalto     | #5B6470| Texto secundario                     |
+------------------+----------+--------------------------------------+

## 14. Resumen de cambios

Se actualizaron DAY1.html, paginas/reservas.html y paginas/tarifas.html para
corregir semántica, asociación de controles, envío del formulario, encabezados
de tablas, seguridad de enlaces y textos de ayuda. Esta bitácora registra cada
hallazgo y su corrección, contiene la tabla de rutas, los códigos HTTP, el
esquema de regiones, la justificación de controles, las pruebas de validación,
la auditoría de accesibilidad y el mapa de uso de color.

COMPROBACIÓN DE HERENCIA CSS EN DEVTOOLS

**Tabla de comprobación**

| Tipo de propiedad | Propiedad CSS | Valor observado | Comprobación |
|---|---|---|---|
| Se hereda | `color` | `rgb(25, 25, 112)` | El elemento hijo puede heredar el color de su elemento padre. |
| No se hereda | `display` | `block` / `list-item` | Cada elemento tiene su propio valor de visualización. |

PROCEDIMIENTO REALIZADO:

Se inspeccionaron los elementos de la página mediante las herramientas de desarrollador del navegador (DevTools). Se revisaron las propiedades CSS y los valores mostrados para cada elemento.

RESULTADO:

Se identificó color como una propiedad que se hereda y display como una propiedad que no se hereda. Los valores registrados corresponden a los observados durante la inspección.

Nota: Para confirmar directamente la herencia de color, se debe verificar en la pestaña Styles que el valor del elemento hijo provenga del elemento padre.



Análisis de especificidad:

a: especificidad (0, 0, 1).

.active: especificidad (0, 1, 0).

#menu: especificidad (1, 0, 0).

#menu a: especificidad (1, 0, 1).

#menu a.active: especificidad (1, 1, 1).

Resultado de la inspección:

En DevTools observé que la regla #menu a.active aparece sin tachaduras y establece el fondo verde claro mediante var(--color-verde-claro) y el color del texto mediante var(--color-azul-oscuro). También comprobé que existe otra regla general, #menu a, que define las propiedades de los enlaces del menú.

Causa identificada:

En la inspección realizada no se encontró evidencia de que la clase active estuviera fallando, ya que el navegador reconoce la regla CSS correspondiente y muestra sus propiedades como activas. Por lo tanto, no fue necesario modificar esta clase.

Conclusión:

Aprendí a utilizar DevTools para inspeccionar elementos HTML, verificar las clases CSS y comparar la especificidad de los selectores. También comprendí que una regla con mayor especificidad puede prevalecer sobre otra cuando ambas establecen la misma propiedad y no intervienen otros factores de la cascada CSS.


+-----------------------+---------------------+----------------------------------+
| Elemento o propiedad  | Antes del cambio    | Después del cambio               |
+-----------------------+---------------------+----------------------------------+
| Elemento inspeccionado| section.servicios   | section.servicios                |
| Ancho del contenedor  | 800px               | 800px                            |
| Ancho medido          | 768px               | 768px                            |
| box-sizing            | content-box         | border-box                       |
+-----------------------+---------------------+----------------------------------+
| Observación           | El ancho no cambió; se debe verificar que la propiedad |
|                       | se esté aplicando a la tarjeta y no al contenedor.     |
+-----------------------+---------------------+----------------------------------+

CIERRE DE BITÁCORA SEMANAL

Durante esta semana trabajé en el desarrollo del proyecto Rueda Libre Medellín, aplicando los conocimientos de HTML y CSS aprendidos en los diferentes MiniRetos.

¿QUÉ CONSTRUÍ EN LOS MINIRETOS?

En los primeros MiniRetos trabajé en la estructura de las páginas HTML, organizando los encabezados, títulos, párrafos, imágenes, enlaces y diferentes secciones del contenido.

Después, trabajé en los estilos CSS para mejorar la presentación visual de las páginas. Aprendí a utilizar variables para definir colores, fuentes y espacios, y a organizar los elementos para mantener una apariencia coherente.

También construí un menú de navegación para acceder a las páginas de inicio, reservas y tarifas. Practiqué el uso de selectores CSS, clases, identificadores y pseudoclases como :hover y :focus.

En los ejercicios de formularios trabajé con campos de entrada, etiquetas, botones y atributos de validación HTML. También realicé pruebas con datos incorrectos para comprobar el comportamiento de las validaciones.

Además, mejoré la presentación de las imágenes y las tarjetas de servicios, agregué una etiqueta para destacar contenido nuevo y configuré un enlace fijo de WhatsApp que permanece visible al desplazarse por la página.

Finalmente, trabajé en la accesibilidad mediante indicadores de foco visibles, textos alternativos para las imágenes y estados visuales para los enlaces y botones. También aprendí a organizar el archivo CSS por secciones y a identificar reglas duplicadas o errores de sintaxis.

¿QUÉ APRENDÍ?

Aprendí que HTML permite estructurar el contenido de una página, mientras que CSS permite definir su apariencia. Comprendí que los selectores sirven para aplicar estilos a elementos específicos y que las variables CSS facilitan el mantenimiento de los colores, las fuentes y los espacios.

También aprendí a identificar errores en las rutas de los archivos, a relacionar las páginas HTML con una hoja de estilos compartida y a interpretar errores 404, como el que apareció al buscar el archivo favicon.ico.

Durante los ejercicios comprendí que algunos errores se producen por pequeños detalles de sintaxis, nombres de clases incorrectos o rutas mal configuradas. Por eso, es importante revisar el código y probar los cambios en el navegador.

¿QUÉ MEJORARÍA?

Me gustaría mejorar la organización de mi código para evitar errores y facilitar su mantenimiento. También quiero practicar más los selectores CSS, las pseudoclases, la validación de formularios y el diseño adaptable a diferentes tamaños de pantalla.

Además, quiero fortalecer mi capacidad para identificar y solucionar errores de manera independiente, comprendiendo por qué ocurren en lugar de limitarme a copiar una solución.

CONCLUSIÓN

Esta semana avancé en la construcción de Rueda Libre Medellín y comprendí mejor cómo se complementan HTML y CSS para crear páginas web funcionales y visualmente organizadas. Aunque todavía necesito practicar algunos conceptos, cada MiniReto me permitió adquirir nuevos conocimientos y desarrollar más confianza al trabajar con código.

CONCLUSIÓN DE UN ENCABEZADO QUE SE ACOMODA FLEXBLOX

Al estrechar la ventana del navegador el contenido que se muestra se comprime y se reduce, pero al meterme en devtools al mirarlo
en diferentes dispositivos se ve la mitad del contenido que contiene realmente.

PRUEBAS RESPONSIVE DE LA FLOTA

Ancho de pantalla | Columnas observadas
1280 px           | [3 columnas de las tarjetas]
900 px            | [2 columnas de las tarjetas]
500 px            | [1 columnas de las tarjetas]

Conclusión:
Se comprobó cómo se reorganizan las tarjetas de bicicletas
en diferentes anchos de pantalla.

REGISTRO DE USO DE FLEXBOX Y GRID

1. Portada
Usé Grid para organizar el texto y la imagen en dos columnas y centrar el contenido verticalmente.

2. Galería de rutas
Usé Grid para distribuir las tres tarjetas en columnas iguales y mantener una separación uniforme.

3. Reservas
Usé Grid para distribuir el formulario y la información de contacto en proporción 2:1, dando más espacio al formulario.

4. Fila del formulario
Usé Grid para colocar los campos de documento y celular en la misma fila, con el mismo ancho y una separación uniforme.

5. Encabezado
Usé Flexbox para organizar el logo, el título y el menú, permitiendo distribuirlos y alinearlos dentro de la misma fila.

6. Pie de página
Usé Flexbox para distribuir los bloques de información y alinearlos, manteniendo una separación entre ellos.

CONCLUSIONES DE ERRORES RESPONSIVE:

En 360px las imagenes se comprimen bien pero los textos en la pagina inicial posee problemas, por que se mueve 
hacia el lado derecho.

En 768px las imagenes se ven bien pero en la parte de mapa se ve demasiado grande y el menu hamburguesa esta a un lado diferente al que lo coloque

En 1280px el icono de WhatsApp se esconde un poquito.




En la organización en cuanto tiempo de manera responsive 

en 


COMPARACIÓN: CSS PROPIO VS BOOTSTRAP

+----------------------+----------------------------------+----------------------------------+
| Aspecto              | CSS propio                       | Bootstrap                        |
+----------------------+----------------------------------+----------------------------------+
| Distribución         | Se define manualmente con CSS.   | Se usan clases de la grilla.     |
+----------------------+----------------------------------+----------------------------------+
| Diseño responsive    | Se configuran media queries.     | Se usan clases por dispositivo.  |
+----------------------+----------------------------------+----------------------------------+
| Espaciado            | Se ajusta con margin y gap.      | Se utiliza la clase g-3.         |
+----------------------+----------------------------------+----------------------------------+
| Imágenes             | Se configura su tamaño en CSS.   | Se utiliza la clase img-fluid.   |
+----------------------+----------------------------------+----------------------------------+
| Tiempo de desarrollo | Requiere más configuración.      | Permite avanzar más rápido.      |
+----------------------+----------------------------------+----------------------------------+
| Control del diseño   | Mayor libertad de personalización.| Depende de las clases Bootstrap.|
+----------------------+----------------------------------+----------------------------------+

TIEMPO INVERTIDO:
BOOSTRAP solamente en 25 minutos y solo por que me demore en conocer los conceptos, pero en cuanto optimización me ahorro demasiado tiempo,
en CSS me demore 40 minutos en realizarlo con los estilos y con las lineas y demás.

LÍNEAS DE CSS:
CSS propio: [15 líneas]
Bootstrap: [ entre 4 y 3 utilizadas por contenedor]

¿QUÉ ME DIO BOOTSTRAP SIN ESFUERZO?
Me permitió organizar las bicicletas según el tamaño de la pantalla,
adaptar las imágenes y agregar espacios entre las tarjetas.

¿QUÉ CONTROL PERDÍ?
Perdí parte del control sobre la distribución y los espacios
personalizados, porque ahora dependen de las clases de Bootstrap.


CLASES DE BOOTSTRAP CONSULTADAS

1. navbar-expand-lg
Permite que el menú de navegación se muestre expandido horizontalmente en pantallas grandes y como menú desplegable en pantallas pequeñas.

2. d-flex
Activa el sistema Flexbox para organizar los elementos de un contenedor.

3. flex-column
Organiza los elementos de forma vertical, uno debajo del otro.

4. flex-md-row
Organiza los elementos en fila horizontal desde el tamaño mediano de pantalla (768px).

5. justify-content-between
Distribuye los elementos dejando espacio entre ellos dentro del contenedor.


CONFLICTOS ENTRE BOOTSTRAP Y CSS PROPIO

1. Estilos del body:
Conflicto: Bootstrap y mi CSS definían diferentes valores para la fuente, el margen, el color del texto y el fondo.
Solución: Conservé mis estilos personalizados y cambié margin: auto por margin: 0.

2. Color de los enlaces:
Conflicto: Bootstrap establecía colores predeterminados para los enlaces del menú, mientras que mi diseño necesitaba mantener el color blanco sobre el fondo verde.
Solución: Personalicé los estados normal, hover y active utilizando los colores definidos en mis variables CSS.

3. Distribución del encabezado:
Revisión: Inspeccioné la clase .barra-superior con DevTools.
Resultado: La distribución Flexbox de mi CSS funciona correctamente y no encontré declaraciones incompatibles.
Solución: Conservé la configuración existente.


COMPARATIVA DE VERSIONES DE CSS

+----------------------+----------------------+----------------------+
| Caracteristica       | Version 1.5          | Version actual       |
+----------------------+----------------------+----------------------+
| Archivo              | Reto1/styles.css     | Trayecto1/styles.css |
| Cantidad de lineas   | 636                  | 502                  |
| Tiempo invertido     | 1 semana             | 2 a 3 dias           |
| Distribucion         | CSS propio           | CSS+Bootstrap        |
+----------------------+----------------------+----------------------+

VENTAJAS DE LA VERSION 1.5:
- Permitía personalizar la apariencia mediante CSS.
- Ofrecía mayor control sobre la distribución de los elementos.

DESVENTAJAS DE LA VERSION 1.5:
- Necesitaba más código para organizar los elementos.
- Requería más trabajo para adaptar la página a diferentes pantallas.

VENTAJAS DE LA VERSION ACTUAL:
- Bootstrap facilita la organización del contenido.
- Se redujo la cantidad de líneas de CSS.
- Permite aprovechar clases prediseñadas para organizar la página.

DESVENTAJAS DE LA VERSION ACTUAL:
- Es necesario conocer las clases de Bootstrap.
- Algunos ajustes requieren modificar el HTML.
- Se debe tener cuidado al eliminar estilos para no afectar la presentación.

CONCLUSION:
el ejercicio me permitió comprender que Bootstrap facilita la
organización de una página web y reduce la cantidad de código CSS.
En esta versión logré reducir 134 líneas y trabajar en menos tiempo.
También aprendí que CSS sigue siendo importante para personalizar
la apariencia de la página. Combinar ambas herramientas permite
obtener un código más organizado y adaptable a diferentes dispositivos.

RESUMEN DE ACTIVIDADES:

Durante esta semana trabajé en la mejora de la página
web Rueda Libre utilizando Bootstrap 5.

Aprendí a organizar el contenido mediante filas y
columnas, crear tarjetas para mostrar las bicicletas,
implementar un carrusel de promociones y personalizar
los botones.

También agregué iconos de Bootstrap, mejoré el menú
de navegación y adapté las páginas para diferentes
tamaños de pantalla(que fue lo más maluco.con Bootstrap me ahorre un montón de tiempo).

Finalmente, realicé pruebas de visualización en
celulares, tabletas y computadores, navegación con
teclado y revisión del contraste de colores.

CONCLUSIÓN:

Esta semana aprendí a utilizar Bootstrap para
organizar y mejorar la presentación de una página
web. Comprendí cómo combinar sus herramientas con
CSS para personalizar el diseño y adaptar el sitio
a diferentes dispositivos. css es poderoso pero BOOSTRAP te automatiza tiempo.

CONSTRUCCIÓN DE BOTÓN CON BOOSTRAP VS TAILWIND

Bootstrap (Semana 2):

Construí el botón utilizando las clases que ofrece Bootstrap,
 como btn y btn-primary, que permiten darle apariencia y estilos de manera rápida mediante 
 componentes ya definidos.

Tailwind (Hoy):

Construí el botón utilizando clases individuales como bg-gray-900, 
text-white, rounded-lg, px-4, py-2 y hover:bg-green-700. Esto me permitió personalizar el color,
el tamaño, los bordes y el comportamiento del botón.


Bootstrap es un framework basado en componentes que ya vienen diseñados,
mientras que Tailwind es utility-first,permite construir los estilos combinando pequeñas
clases según lo que se necesita.
También aprendí que en Tailwind el orden de las clases dentro de class no cambia el resultado visual,
 mientras que mantenerlas organizadas facilita la lectura del código en Bootstrap.

 CLASES QUE USO EN INDEX.HTML DEL OUTPUT.CSS

pude observar que hay varias cosas que netamente no lo nombre pero automaticamente se trae en el 
archivo de OUTPUT, ya que se trae de configuración o son necesarios para el funcionamiento del proyecto.
esas cosas son:

como @layer, variables CSS, @property y reglas para los elementos HTML
Estilos de reinicio (Preflight), que modifican los estilos predeterminados del navegador.

---------------------------------------------------------------------------------------------------------
REGLAS DEL KIT

Durante la experimentación con Tailwind.css pude aplicar varios tipos de radios de bordes,escala de espaciados,y mismo 
color en los componentes, realmente la ejecución de este punto era muy similar al anterior de CARDS DE RUTAS NOCTURNAS
y se usa como plantilla para la realización de este punto. solo cambia el tema del formulario, y los recuadros de las 
alertas.

son las siguientes:

| Tipos de bordes | Colores | Tipos de espaciados | Tipos de margen | Separaciones |
|---|---|---|---|---|
| `rounded-full` | `#FFFDD0` | `p-3` | `mb-3` | `gap-5` |
| `rounded-lg` | `#EC7C26` | `p-4` | `mb-4` | `gap-6` |
| `rounded-xl` | `#317F43` | `p-5` | `mt-2` | `space-y-4` |
| | `#FFFFFF` | `p-6` | `my-4` | |
| | `bg-gray-900` | `px-3` | | |
| | Otros subtonos de la misma paleta | `px-4` | | |
---------------------------------------------------------------------------------------------------------

CONTRASTE DE COLORES EN COMPONENTES.HTML
como cambie los colores y no utilice con la sugerencia que salia inicialmente las contrastes de colores son diferentes Aunque uso algunos de los sugeridos
 en el modo claro, utilice WebAIM Contrast Checker para el chequeo de contraste.

1. Modo claro
Texto (Foreground)	Fondo (Background)	Contrast Ratio	WCAG AA
#111827 Gray 900	#FFFDD0 Crema	17.07:1	✅
#FFFDD0 Crema	#191970 Azul noche	14.29:1	✅
#FFFFFF Blanco	#EC7C26 Naranja pedal	2.81:1	❌
#FFFFFF Blanco	#374151 Gray 700	10.31:1	✅
#111827 Gray 900	#FFFFFF Blanco	17.74:1	✅
#EC7C26 Naranja pedal	#FFFFFF Blanco	2.81:1	❌
#6B7280 Gray 500	#FFFFFF Blanco	4.83:1	✅
#FFFFFF Blanco	#22C55E Green 500	2.28:1	❌
#FFFFFF Blanco	#EAB308 Yellow 500	1.92:1	❌
#FFFFFF Blanco	#EF4444 Red 500	3.76:1	❌
#164E63 Cyan 900	#FFFFFF Blanco	9.11:1	✅
#FFFFFF Blanco	#06B6D4 Cyan 500	2.43:1	❌

2. Modo oscuro
Texto (Foreground)	Fondo (Background)	Contrast Ratio	WCAG AA
#F3F4F6 Gray 100	#111827 Gray 900	16.12:1	✅
#FFFFFF Blanco	#030712 Gray 950	20.13:1	✅
#FFFFFF Blanco	#1F2937 Gray 800	14.68:1	✅
#D1D5DB Gray 300	#1F2937 Gray 800	9.96:1	✅
#FB923C Orange 400	#1F2937 Gray 800	6.49:1	✅
#FFFFFF Blanco	#EA580C Orange 600	3.56:1	❌
#FFFFFF Blanco	#C2410C Orange 700	5.18:1	✅
#FFFFFF Blanco	#15803D Green 700	5.02:1	✅
#FFFFFF Blanco	#16A34A Green 600	3.30:1	❌
#FFFFFF Blanco	#CA8A04 Yellow 600	2.94:1	❌
#FFFFFF Blanco	#B91C1C Red 700	6.47:1	✅
#67E8F9 Cyan 300	#1F2937 Gray 800	10.13:1	✅
#FFFFFF Blanco	#0E7490 Cyan 700	5.36:1	✅
#D1D5DB Gray 300	#111827 Gray 900	12.04:1	✅
#D1D5DB Gray 300	#374151 Gray 700	7.00:1	✅
#E5E7EB Gray 200	#030712 Gray 950	16.26:1	✅

-----------------------------------------------------------------------------------------------------------------

ANÁLISIS DE LISTAS DE CLASES REPETIDAS EN LA LANDING

Se revisó `Nocturna/componentes.html` y se contó cada coincidencia exacta de la lista
contenida dentro de un atributo `class`. Los resultados más repetidos son:

| Componente / uso | Lista de clases | Veces |
|---|---|---|
| Etiquetas de datos de rutas | `text-sm text-gray-500 dark:text-gray-300` | 9 |
| Valores de datos de rutas | `text-xl font-bold text-gray-900 dark:text-white` | 9 |
| Tarjetas de "Cómo funciona" | `text-center p-4 bg-white text-gray-900 dark:bg-gray-800 dark:text-white rounded-xl border-2 border-gray-200 dark:border-gray-700 shadow-md` | 4 |
| Números de pasos | `text-4xl font-bold text-orange-700 dark:text-orange-400` | 4 |
| Títulos de pasos | `text-xl font-bold my-2` | 4 |
| Enlaces del menú | `rounded-lg hover:bg-terracota hover:text-gray-900 dark:hover:bg-orange-700 dark:hover:text-white` | 3 |
| Espaciado de secciones | `p-4 md:p-8 lg:p-12` | 3 |
| Contenedores principales | `max-w-5xl mx-auto px-4` | 3 |
| Tarjetas de rutas | `text-center text-gray-900 dark:text-white px-4 pb-4 bg-white dark:bg-gray-800 grid rounded-xl border-2 border-gray-200 dark:border-gray-700 shadow-md hover:border-orange-700 dark:hover:border-orange-400 hover:shadow-xl hover:bg-orange-200 dark:hover:bg-gray-700 transition-all duration-300 cursor-pointer` | 3 |
| Imágenes de rutas | `h-52 w-full object-cover rounded-xl` | 3 |
| Títulos de rutas | `text-2xl font-bold my-4` | 3 |
| Botones "Reservar" | `bg-cyan-700 dark:bg-cyan-700 text-white shadow-lg shadow-cyan-500/50 w-1/2 mx-auto rounded-full px-3 py-1 text-sm` | 3 |
| Botones "Inscríbete" | `btn bg-[#EC7C26] text-gray-900 border-none hover:bg-orange-700 hover:text-white dark:bg-orange-700 dark:text-white dark:hover:bg-orange-800` | 2 |
| Textos introductorios | `text-lg` | 2 |
| Títulos de sección | `text-2xl md:text-3xl lg:text-4xl p-3 font-bold text-center mb-6 text-white bg-gray-700 dark:bg-gray-950 dark:text-gray-100` | 2 |
| Etiquetas del formulario | `form-control w-full` | 2 |
| Texto de etiquetas | `font-bold mb-1` | 2 |
| Campos de entrada | `input input-bordered w-full bg-white text-gray-900 border-gray-300 placeholder-gray-500 dark:bg-gray-700 dark:text-white dark:border-gray-600 dark:placeholder-gray-300 focus:outline-orange-500` | 2 |
---------------------------------------------------------------------------------------------------------
Este es e resultado que salio en DEVTOOLS:
Nocturna: 56kb
libre css:  BOOSTRAP.min.css : 155.85kb

COMPARATIVA: BOOTSTRAP VS TAILWIND

| Criterio              | Bootstrap                         | Tailwind                         |
|-----------------------|-----------------------------------|----------------------------------|
| Curva de aprendizaje  | Más fácil al comenzar porque      | Al principio cuesta recordar     |
|                       | tiene componentes listos.         | muchas clases pequeñas.          |
|                       |                                   |     más engorrioso.              |
------------------------------------------------------------------------------------------------
| Personalización       | Se puede personalizar, pero       | Permite cambiar colores,         |
|                       | algunos estilos ya vienen hechos. | tamaños y espacios con libertad. |
------------------------------------------------------------------------------------------------
| Tamaño final          | Puede traer estilos que no todos  | Genera estilos según las clases  |
|                       | los elementos necesitan.          | usadas en el proyecto.           |
------------------------------------------------------------------------------------------------
| Casos de uso          | Bueno para formularios, menús     | Bueno para diseños personalizados|
|                       | y páginas rápidas.                | y páginas con una identidad      |
|                       |                                   | visual propia.                   |
------------------------------------------------------------------------------------------------
MEDICIÓN Y EXPERIENCIA:

En la prueba con Bootstrap pude organizar las tarjetas y el menú rápidamente,
usando clases como container, row, col e img-fluid. Esto redujo el tiempo de
trabajo, como ya había registrado en la bitácora.

En la prueba con Tailwind utilicé clases directamente en el HTML, por ejemplo
flex, grid, p-4, rounded-xl y text-center. El archivo input.css tiene 33 líneas
y el proyecto genera el archivo output.css automáticamente.

RECOMENDACIÓN PARA RUEDA LIBRE:

Recomiendo continuar con Tailwind para Rueda Libre. Aunque al comienzo se deben
aprender más clases, permite mantener los colores, botones y tarjetas con el
estilo propio del proyecto. Además, facilita adaptar la página a celulares,
tabletas y computadores.

Bootstrap sigue siendo una buena opción para crear una página rápidamente,
pero Tailwind se adapta mejor a la imagen personalizada de Rueda Libre.

Además quiero resaltar que durante mi elaboración del proyecto, hice modificaciones de los colores
de las paginas que son lo siguientes:

COMPARACIÓN DE COLORES ESPERADOS Y COLORES FINALES

Según la paleta de esta bitácora, los colores que debían utilizarse eran:

| Uso              | Color esperado | Código    |
|------------------|-----------------|-----------|
| Verde Ruta       | Verde           | #317F43   |
| Naranja Pedal    | Naranja         | #EC7C26   |
| Azul Noche       | Azul oscuro     | #191970   |
| Crema            | Fondo principal | #FFFDD0   |
| Blanco           | Fondo alterno   | #FFFFFF   |
| Gris Asfalto     | Texto secundario| #5E5E5D   |

En `Nocturna/componentes.html` los colores quedaron así, según la revisión de
contraste y el análisis de clases registrado anteriormente:

- Modo claro: texto #111827 sobre fondo #FFFDD0; tarjetas y campos con fondo
  #FFFFFF.

  
- Modo oscuro: fondo principal #111827 y #030712; tarjetas #1F2937 y #374151;
  texto #F3F4F6, #D1D5DB y #FFFFFF.
- Naranja: #EC7C26, #EA580C, #C2410C y #FB923C.
- Verde: #22C55E, #16A34A y #15803D.
- Amarillo: #EAB308 y #CA8A04.
- Rojo: #EF4444 y #B91C1C.
- Cian: #06B6D4, #164E63, #67E8F9 y #0E7490.
- Texto secundario: #6B7280.

Por tanto, `componentes.html` no terminó usando únicamente la paleta esperada:
conservó #FFFDD0 y #EC7C26, pero incorporé tonos Gray, Orange, Green, Yellow,
Red y Cyan de Tailwind para los modos claro, oscuro y los estados interactivos.

En `DAY1.html`, los colores documentados como finales fueron:

- Fondo principal: #FFF8E7.
- Texto general: #1F2937.
- Navegación y botones: verde con texto blanco.
- Enlaces y títulos: Azul Noche #191970.
- Acentos visuales: Naranja Pedal #EC7C26.
- Fondos de contenido: #FFFFFF y tonos crema.

La diferencia principal fue, entonces, que `DAY1.html` quedó con una paleta más
cercana al diseño inicial, mientras `Nocturna/componentes.html` quedó con una
paleta ampliada de Tailwind para soportar modo claro, modo oscuro y estados de
los componentes.

------------------------------------------------------------------------------------------------------
CONTRARELOJ 1: TIEMPO REGISTRADO DE LA ACTIVIDAD ME GASTE 1 HORA 
CONTRARELOJ 2: TIEMPO REGISTRADO DE LA ACTIVIDAD ME GASTE 40 MINUTOS
CONTRARELOJ 3: TIEMPO REGISTRADO DE LA ACTIVIDAD ME GASTE 1 HORA

-----------------------------------------------------------------------------------------------------
## Inicio de integración de JAVASCRIPT

se realizó la integración de JS, donde se prueba si funciona con el navegador de chrome variables de tarifas,
 en las 3 paginas si funciona correctamente y se comprobo directamente en la consola del navegador si cargan y funcionan
 las variables codificadas.

## Conexión de JS a HTML

- [Captura de integración JS - Tarifas](img/capturas/integracion_js_correcta_tarifas.html.png)
- [Captura de integración JS - Reservas](img/capturas/integracion_js_correcta_reservas.html.png)
- [Captura de integración JS - Inicio](img/capturas/integracion_js_correcta_inicio.html.png)

## Correcto funcionamiento de JS en Console

- [Captura de consola - Inicio](img/capturas/captura_funcionamiento_integracion_JS_INICIO.png)
- [Captura de consola - Reservas](img/capturas/captura_funcionamiento_integracion_JS_RESERVAS.png)
- [Captura de consola - Tarifas](img/capturas/captura_funcionamiento_integracion_JS_TARIFAS.png)
-----------------------------------------
## ACTIVIDAD REALIZADA DIA 2 SEMANA1

¿Qué se agregó?

Solicitud de datos mediante prompt(): tipo de bicicleta, plan, cantidad y día de la semana.

Normalización de las entradas de texto con toLowerCase().

Validación de cantidades utilizando Number.isNaN() y condicionales.

Selección de tarifas mediante switch anidados.

Promoción 2x1 para bicicletas urbanas los martes.

Descuento del 20 % para bicicletas eléctricas de lunes a jueves.

Cálculo del subtotal, descuento y total final.

Visualización de resultados mediante alert() y console.log().

Repetición de cotizaciones mediante un ciclo do...while, con opción de finalizar escribiendo salir.

Uso del operador ternario para mostrar un mensaje sobre la promoción aplicada.

## Pruebas realizadas

| Caso de prueba | Resultado esperado |
|---|---|
| 3 bicicletas urbanas, una hora, martes | Total: $20.000 |
| 1 bicicleta eléctrica, día completo, miércoles | Total: $88.000 |
| Cantidad igual a 0 | Mensaje de cantidad inválida |
| Cantidad con texto no numérico | Mensaje de cantidad inválida |
| Tipo de bicicleta inexistente | Mensaje de tipo no válido |
| Plan inexistente | Mensaje de plan no válido |
| Nueva cotización después de una entrada inválida | El menú permite continuar |


## Evidencia de funcionamiento

Se realizaron pruebas desde paginas/tarifas.html, verificando los resultados en las ventanas de alerta y en la consola del navegador.

Captura de pantalla:
- [Captura de consola - Promoción 2x1](img/capturas/DESCUENTO_DEL_20%-BICICLETA_ELECTRICA.png)
- [Captura de consola - Descuento del 20%](img/capturas/PROMOCION2X1-BICICLETA_URBANA.png)
- [Captura de consola - Validación de entradas y repetición de menú](img/capturas/VALIDACION_DE_ENTRADAS.png)

## Observaciones

Se implementaron las promociones y las validaciones solicitadas para permitir realizar varias cotizaciones sin detener el menú ante una entrada inválida.

-----------------------------------------
## ACTIVIDAD REALIZADA DIA 3 SEMANA 1

¿Qué se agregó?

Refactorización del cotizador, separando las reglas en funciones.

Creación de obtenerTarifa() para consultar los precios.

Creación de aplicarPromocion() para gestionar los descuentos.

Creación de calcularSubtotal() para calcular el valor inicial.

Creación de cotizar() para obtener el total final.

Implementación de parámetros por defecto: cantidad 1 y día "lunes".

Creación de formatearPesos() utilizando un ciclo for para separar los miles.

Organización de las variables temporales dentro de las funciones.

Creación de iniciarCotizador() para conservar el menú y llamar a cotizar().

Implementación de seis pruebas con console.assert().

## Pruebas realizadas

| Caso de prueba                              | Resultado esperado |
|---------------------------------------------|--------------------|
| 1 bicicleta urbana, una hora                | Total: $10.000     |
| 2 bicicletas urbanas, una hora, martes      | Total: $10.000     |
| 3 bicicletas urbanas, una hora, martes      | Total: $20.000     |
| 1 bicicleta eléctrica, una hora, lunes      | Total: $20.000     |
| 2 bicicletas eléctricas, una hora, viernes  | Total: $50.000     |
| 2 bicicletas de montaña, medio día, viernes | Total: $90.000     |

## Evidencia de funcionamiento

Se agregaron seis pruebas con console.assert() para comprobar las tarifas y promociones. También se conservó el menú interactivo mediante prompt(), alert() y el ciclo do...while.

Captura de pantalla:
- [Captura de consola - Promoción 2x1](img/capturas/CAPTURA_SEM_1_DIA_3.png)


## Observaciones

Se organizó el código para que cada función tenga una responsabilidad específica. El menú ahora utiliza cotizar() en lugar de repetir los cálculos y las condiciones de las promociones.


