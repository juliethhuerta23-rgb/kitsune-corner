# Kitsune Corner

Sitio web de una tienda en línea de productos de anime (figuras, manga, ropa y accesorios) con envíos a todo Panamá.

> Proyecto final de Diseño de Páginas Web. El cliente y la marca son ficticios, con fines educativos.

- **Autor:** Julieth Huerta, Isaac Cubilla y Edward Hospina
- **Curso / Profesor:** desarrollo de sitio web/Ayax Mendoza
- **Sitio publicado:** https://juliethhuerta23-rgb.github.io/kitsune-corner/ 

---

## 1. Descripción del proyecto

**Cliente:** Kitsune Corner, una tienda de anime de la Ciudad de Panamá.

**Problema:** los fans de anime en Panamá tienen pocas opciones locales para comprar figuras, manga y ropa, y muchas veces deben importar por su cuenta y esperar meses.

**Propuesta:** un sitio web claro y rápido donde el cliente vea el catálogo, conozca la tienda y pueda escribir para hacer un pedido o un encargo especial.

**Público objetivo:** jóvenes y adultos aficionados al anime y al manga, que navegan sobre todo desde el celular.

## 2. Páginas del sitio

| Archivo | Contenido |
|---|---|
| `index.html` | Inicio: presentación, beneficios de comprar y productos destacados |
| `nosotros.html` | Historia, misión, visión, valores y tabla de zonas de envío |
| `productos.html` | Catálogo con 4 categorías (Figuras, Manga, Ropa y Accesorios) y botones para ir a cada una |
| `galeria.html` | Galería de imágenes de los productos |
| `contacto.html` | Formulario de contacto con validación y datos de la tienda |

## 3. Estructura de carpetas

```
kitsune-corner/
├── index.html
├── nosotros.html
├── productos.html
├── galeria.html
├── contacto.html
├── README.md
└── assets/
    ├── css/
    │   └── styles.css      Estilos de todo el sitio
    ├── js/
    │   └── main.js         Menú móvil y validación del formulario
    └── img/                Logo y fotos de los productos
```

## 4. Tecnologías usadas

- **HTML5** con etiquetas semánticas: `header`, `nav`, `main`, `section`, `article`, `footer`.
- **CSS3** en un solo archivo, con variables (`:root`), **CSS Grid** y **Flexbox**, y animaciones con `@keyframes`.
- **JavaScript** sin librerías, para el menú móvil y la validación del formulario.
- **Sin frameworks** ni dependencias: se abre directamente con el navegador.

## 5. Decisiones de diseño

- **Paleta:** azul noche `#14122b` (fondo del encabezado y pie), coral `#ff5d73` (botones y página activa), violeta `#7b61ff` (acentos) y un fondo claro `#f7f5ff`. Los tonos oscuros dan un aire "gamer" y los vivos recuerdan los colores del anime.
- **Tipografía:** _Poppins_ para títulos e _Inter_ para el texto, con _Arial_ como respaldo si no cargan.
- **Navegación:** el mismo menú en las 5 páginas, con la página actual resaltada (`aria-current="page"`).
- **Diseño responsive:** en pantallas de hasta 800 px el menú se convierte en un botón ☰, y las cuadrículas pasan a 2 columnas o a 1 columna, con `@media`.
- **Imágenes:** fotos propias de los productos, con `alt` descriptivo y `loading="lazy"` para que la página cargue más rápido.

## 6. Cómo funciona el JavaScript

El archivo `assets/js/main.js` hace dos cosas:

1. **Menú móvil:** al pulsar el botón ☰ se agrega o quita la clase `abierto` del menú (`classList.toggle`), y el CSS lo muestra u oculta.
2. **Validación del formulario:** al enviar, se detiene el envío normal (`preventDefault`) y se revisa:
   - Nombre: mínimo 3 caracteres.
   - Correo: debe contener `@` y un punto.
   - Asunto: debe elegirse una opción.
   - Mensaje: mínimo 10 caracteres.

   Si hay errores, se muestran en un aviso rojo. Si todo está bien, aparece un mensaje de éxito y se limpia el formulario.

> El formulario **no envía datos a ningún servidor**: el envío es simulado, porque el proyecto no incluye backend.

## 7. Accesibilidad y SEO

- Cada página tiene `lang="es"`, un `<title>` único y una `meta description`.
- Una sola etiqueta `<h1>` por página y títulos en orden (`h1`, `h2`, `h3`).
- Todas las imágenes tienen texto alternativo (`alt`).
- Cada campo del formulario tiene su `<label>` asociado.
- Enlace "Saltar al contenido" para quien navega con teclado, y foco visible.

## 8. Cómo ver el sitio en tu computadora

1. Descarga o clona la carpeta completa.
2. Abre `index.html` con doble clic (o con la extensión _Live Server_ en VS Code).

## 9. Cómo publicar el sitio

### Opción A: GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `kitsune-corner`).
2. Sube **el contenido de la carpeta**, de modo que `index.html` quede en la raíz del repositorio.
3. Ve a **Settings → Pages**.
4. En **Source** elige **Deploy from a branch**, la rama `main` y la carpeta `/ (root)`. Pulsa **Save**.
5. Espera uno o dos minutos. El enlace aparecerá arriba, con la forma `https://tu-usuario.github.io/kitsune-corner/`.

### Opción B: Netlify

1. Entra a [netlify.com](https://www.netlify.com) e inicia sesión.
2. Ve a **Add new site → Deploy manually**.
3. Arrastra la carpeta del sitio (la que contiene `index.html`) a la zona indicada.
4. Netlify te da un enlace al instante, que puedes cambiar en **Site settings → Change site name**.

## 10. Posibles mejoras futuras

- Carrito de compras y pasarela de pago.
- Envío real del formulario a un correo o base de datos.
- Buscador y filtros de productos.
- Versión en inglés.

---

© 2026 Kitsune Corner. 
