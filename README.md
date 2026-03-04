# The Gou Club - Web Platform

## Visión General
**The Gou Club** es una plataforma web dinámica, inmersiva y de alta calidad diseñada para una comunidad de "Wild Seekers". Este proyecto representa la **Fase 1 y Fase 2** del desarrollo frontend estático de la plataforma, que busca transmitir un estilo de vida de aventura, conexión y pertenencia bajo la filosofía de impacto positivo.

El diseño sigue estrictamente el Brandbook proporcionado con el concepto "Gou Beyond" y una personalidad "Bold, Free, Wanderous".

## Tecnologías Utilizadas
Este proyecto ha sido desarrollado utilizando tecnologías web frontend modernas y ligeras sin depender de frameworks pesados o procesos de build complejos:

*   **HTML5:** Estructura semántica de todas las páginas de la plataforma.
*   **CSS3:** Estilos globales (`css/style.css`), tipografía, sistema espacial y el manejo de colores utilizando Custom Properties (CSS Variables).
*   **JavaScript (ES6):** (`js/main.js`) Se encarga de la interactividad del Navbar (cambio de fondo al hacer scroll), scroll suave de anclas y del efecto de "máquina de escribir" dinámico del Hero Section del inicio.
*   **Bootstrap 5.3.2 (vía CDN):** Usado estrictamente para el grid system responsivo (`container`, `row`, `col-*`) y clases de utilidad limitadas, manteniendo el diseño fiel a Custom CSS puro donde fue necesario.

## Identidad Visual y UI
La plataforma implementa los estilos base de la marca The Gou Club:
*   **Colores Principales:**
    *   Fondo/Base: White sand (`#EFEFDF`)
    *   Backgrounds Oscuros/Footer: Volcanic Black (`#2A2623`)
*   **Acentos y Botones:**
    *   Primario: Gou Orange (`#C05016`)
    *   Secundario: Jungle Green (`#40441f`) y Ocean Blue (`#007887`)
*   **Tipografía:** Integración fluida con Google Fonts (`Inter` y `Playfair Display`) como fuentes *fallback* temporales hasta la adición de los *fonts* oficiales (Acumin, PP Fragment).

## Estructura de Secciones y Páginas

La plataforma está dividida en las siguientes páginas principales:

### 1. Home (`index.html`)
La landing principal presenta la marca con un Hero section inmersivo de pantalla completa (imagen de fondo con *overlay* oscuro), seguido text dinámico. Contiene un grid responsivo con los **8 Destinos** de viaje (tarjetas con hover effect que muestran el texto de Impacto de cada destino).

### 2. Portal Wild Seekers (`miembros.html`)
Una página que simula el área privada de los miembros de The Gou Club. Consta de un Flow donde se aprecia el Login inicial y posteriormente, mediante un mock script con JS, se revela el Dashboard. Este Dashboard contiene el resumen financiero (anticipos y monto restante) y la lista de descargables.

### 3. Destinos Interiores
8 páginas interiores detalladas, una para cada experiencia de viaje ofrecida en el Home. Cada página detalla el "Gou Impact", "Tu Misión Ahí", e información logística de la inversión y duración, de igual manera cuenta con botones de *Call-To-Action* que redirigen al usuario directamente al flujo de reservas de WhatsApp del Club.

Lista de Destinos:
1.  Costa Rica (`destino-costa-rica.html`)
2.  Bali Adventure (`destino-bali-adventure.html`)
3.  Cozumel (`destino-cozumel.html`)
4.  Punta Zicatela (`destino-punta-zicatela.html`)
5.  Bali Voluntariado (`destino-bali-voluntariado.html`)
6.  Nusa Penida (`destino-nusa-penida.html`)
7.  Hua Hin (`destino-hua-hin.html`)
8.  Chiang Mai (`destino-chiang-mai.html`)

## Estructura de Archivos
\`\`\`
tgc-web/
├── index.html                   # Landing page principal
├── miembros.html                # Portal Wild Seekers mock login/dashboard
├── destino-*.html               # Archivos individuales para cada destino interior
├── css/
│   └── style.css                # Hoja de estilos principal y variables globales
├── js/
│   └── main.js                  # Scripts interactivos globales
├── img/
│   └── TGC.webp                 # Logo Oficial (Aplicado con filtros CSS inversos)
└── README.md                    # Este archivo de documentación
\`\`\`

## Cómo Ejecutar el Proyecto
Dado que se trata de un sitio web estático tradicional, no se necesitan instalaciones locales de Node, empaquetadores o dependencias de servidor.

**Método 1: Ejecución Directa**
Simplemente abre el archivo `index.html` en cualquier navegador web moderno (Chrome, Safari, Firefox).

**Método 2: Usar un Servidor Local (Recomendado)**
Para asegurar que todo el enrutamiento funcione sin problemas de políticas CORS, abre una terminal en la raíz del proyecto y corre el servidor de Python:
\`\`\`bash
# Navegar a la carpeta del proyecto
cd path/to/tgc-web

# Iniciar servidor local
python3 -m http.server 8000
\`\`\`
Y luego navega a `http://localhost:8000` en tu navegador de preferencia.
