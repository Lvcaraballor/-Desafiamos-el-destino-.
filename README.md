# ¿Desafiamos el destino?

Una experiencia literaria digital en forma de libro de correspondencia personal. La lectura recorre siete cartas sobre el amor, la distancia, la nostalgia, el miedo a perder a alguien y la decisión de permanecer. Las cartas incorporan los textos personales compartidos para este proyecto.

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
├── .github/
│   └── workflows/
│       └── pages.yml
└── assets/
    ├── sello.svg
    ├── sobre-estrellado.svg
    ├── foto-analogica.svg
    └── flor-seca.svg
```

## Funcionalidades

- Portada ilustrada y apertura animada del libro.
- Siete cartas con numeración, fechas editables y navegación anterior/siguiente; las cartas II, III, IV, V, VI y VII ocupan dos, seis, cuatro, cuatro, cuatro y cuatro páginas, respectivamente.
- Contador por carta y página, barra de progreso sobre las veinticinco páginas de lectura y navegación directa al inicio de cada carta.
- Texto largo que continúa verticalmente sin reducir el tamaño para encajar en una sola página.
- Controles de teclado (flechas izquierda/derecha) y deslizamiento táctil.
- Botón para volver a la portada desde cualquier carta.
- Enlace al tema «Desafiando el destino» en Spotify desde su mención en la Carta II.
- Epílogo nocturno con aparición pausada de «¿Desafiamos el destino?» y opciones para volver a la portada o releer las cartas.
- Música ambiental sintetizada en el navegador, siempre iniciada manualmente y con control de encendido/apagado.
- Adaptación a móviles, tablets y pantallas grandes; las cartas extensas conservan los párrafos y continúan en páginas consecutivas.

## Abrir localmente

Abre `index.html` directamente en un navegador moderno o sirve la carpeta con un servidor estático local. No se requiere instalar dependencias.

## Publicar en GitHub Pages

El workflow `.github/workflows/pages.yml` publica automáticamente el contenido estático de la raíz al subir cambios a `main`; también puede iniciarse manualmente desde **Actions**. No requiere compilación ni dependencias.

Para usar publicación directa desde la rama, abre **Settings → Pages → Build and deployment**, selecciona **Deploy from a branch**, y elige **main** y **/(root)**.

El sitio no requiere proceso de compilación ni dependencias. Usa rutas relativas para funcionar en GitHub Pages.

## Créditos y atribuciones

- Concepto y recursos SVG creados para este sitio; los textos personales se incorporaron según los originales suministrados por la autora.
- Referencia emocional: «Desafiando el destino», de María Becerra. No se incluyen letras de la canción.
- Cormorant Garamond, Lora y Caveat: distribuidas mediante Google Fonts.
