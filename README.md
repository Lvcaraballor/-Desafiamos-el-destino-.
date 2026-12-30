# ¿Desafiamos el destino?

Una experiencia literaria digital en forma de libro de correspondencia personal. La lectura recorre cinco cartas sobre el amor, la distancia, la nostalgia, el miedo a perder a alguien y la decisión de permanecer. Las cartas I y II incluyen los textos compartidos para este proyecto; las cartas III, IV y V son espacios preparados para incorporar escritos originales.

## Concepto e inspiración

El proyecto toma como referencia emocional la canción «Desafiando el destino» de María Becerra, sin reproducir su letra. La portada utiliza una frase original para esta experiencia. El diseño evoca un cuaderno antiguo: papel cálido, sobres, sellos, estrellas y anotaciones manuscritas. La pregunta que acompaña el recorrido es: **¿Desafiamos el destino?**

## Tecnologías

- HTML5 semántico.
- CSS3, diseño responsive y animaciones respetuosas con `prefers-reduced-motion`.
- JavaScript nativo, sin frameworks ni proceso de compilación.
- Fuentes Cormorant Garamond, Lora y Caveat servidas por Google Fonts (con fuentes del sistema como alternativa).
- Ilustraciones SVG originales guardadas localmente en `assets/`.

## Estructura

```text
.
├── index.html
├── style.css
├── script.js
├── README.md
├── AGENTS.md
└── assets/
    ├── sello.svg
    ├── sobre-estrellado.svg
    ├── foto-analogica.svg
    └── flor-seca.svg
```

## Funcionalidades

- Portada ilustrada y apertura animada del libro.
- Cinco cartas con numeración, fechas editables y navegación anterior/siguiente; la Carta II ocupa dos páginas y la Carta III se distribuye en seis.
- Barra de progreso sobre las once páginas de lectura y navegación directa al inicio de cada carta.
- Texto largo que continúa verticalmente sin reducir el tamaño para encajar en una sola página.
- Barra de progreso y navegación directa entre cartas.
- Controles de teclado (flechas izquierda/derecha) y deslizamiento táctil.
- Botón para volver a la portada desde cualquier carta.
- Música ambiental sintetizada en el navegador, siempre iniciada manualmente y con control de encendido/apagado.
- Adaptación a móviles, tablets y pantallas grandes; los textos de las cartas III, IV y V están reservados para escritos originales.

## Abrir localmente

Abre `index.html` directamente en un navegador moderno o sirve la carpeta con un servidor estático local. No se requiere instalar dependencias.

## Publicar en GitHub Pages

1. Sube los archivos a la rama `main` del repositorio.
2. En GitHub, abre **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**.
4. Elige la rama **main** y la carpeta **/(root)**; guarda los cambios.
5. Espera a que finalice la acción de publicación y abre la URL que GitHub muestre en **Settings → Pages**.

Este sitio no requiere build, dependencias, configuración de rutas ni workflow personalizado. Usa rutas relativas para funcionar en GitHub Pages.

## Créditos y atribuciones

- Concepto, textos y recursos SVG creados para este sitio; la Carta II se conserva según el texto suministrado por la autora del proyecto.
- Referencia emocional: «Desafiando el destino», de María Becerra. No se incluyen letras de la canción.
- Cormorant Garamond, Lora y Caveat: distribuidas mediante Google Fonts.
