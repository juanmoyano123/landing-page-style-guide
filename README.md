# 🎨 Landing Page Component Library

Una colección completa y moderna de componentes para crear landing pages impactantes, basada en Bootstrap 5.3.8 con estilos personalizados, animaciones suaves y soporte para dark mode.

![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.8-purple)
![License](https://img.shields.io/badge/License-MIT-blue)
![Status](https://img.shields.io/badge/Status-Ready-green)

## ✨ Características

- 🎯 **Componentes Completos**: Más de 50 variantes de componentes organizados por categorías
- 🌗 **Dark Mode**: Soporte completo para modo oscuro con toggle interactivo
- 📱 **Responsive Design**: Mobile-first, optimizado para todos los dispositivos
- ⚡ **Animaciones Suaves**: Scroll animations y efectos hover para mejorar UX
- 🎨 **Gradientes Modernos**: Paleta de gradientes predefinidos listos para usar
- ♿ **Accesible**: Cumple con estándares WCAG para accesibilidad
- 🚀 **Performance**: Optimizado con lazy loading y debouncing
- 💅 **Estilos Personalizables**: CSS variables para fácil customización

## 📦 Contenido del Style Guide

### 1. **Tipografía**
- Headings (H1-H6) con diferentes pesos y tamaños
- Display headings para secciones hero
- Body text con variantes (lead, regular, small, muted)
- Utilidades de texto (colores, alineación, transformaciones)
- Listas con diferentes estilos

### 2. **Headers & Navegación**
- Navbar light con CTAs
- Navbar dark con búsqueda
- Navbar transparente para heros
- Sticky navigation con scroll effect
- Responsive mobile menu

### 3. **Hero Sections**
- Hero centrado con imagen
- Hero split screen (50/50)
- Hero con formulario de registro
- Diferentes layouts y variantes
- Backgrounds con gradientes

### 4. **Features & Beneficios**
- Grid de features con iconos (6 columnas)
- Layout alternado (zigzag) con imágenes
- Lista compacta de features
- Cards con hover effects

### 5. **Call to Actions (CTAs)**
- Botones en todos los colores y tamaños
- Botones outline y solid
- Botones con iconos
- Botones circulares (icon-only)
- Secciones de CTA completas
- Grupos de botones (horizontal/vertical)

### 6. **Testimonios & Social Proof**
- Cards de testimonios con avatares
- Logos de clientes
- Estadísticas numéricas
- Ratings con estrellas

### 7. **Pricing & Planes**
- 3 tiers de pricing (Starter, Professional, Enterprise)
- Toggle mensual/anual
- Tabla de comparación de features
- Cards con badge "Más Popular"

### 8. **Formularios**
- Newsletter signup (inline y stacked)
- Formulario de contacto completo
- Lead generation form
- Validación en tiempo real
- Mensajes de éxito

### 9. **Footers**
- Footer simple con redes sociales
- Footer multi-columna
- Footer con CTA y newsletter
- Enlaces organizados por categorías

## 🚀 Inicio Rápido

### Instalación

1. **Clonar o descargar** este repositorio:
```bash
git clone <repository-url>
cd component-library
```

2. **Abrir el archivo** `index.html` en tu navegador:
```bash
open index.html
# o
start index.html  # Windows
```

### Estructura de Archivos

```
component-library/
├── index.html              # Página principal del style guide
├── css/
│   └── style.css          # Estilos personalizados
├── js/
│   └── script.js          # JavaScript interactivo
├── bootstrap-5.3.8/       # Framework Bootstrap
│   ├── dist/
│   │   ├── css/
│   │   └── js/
│   └── scss/              # Archivos fuente SCSS
└── README.md              # Este archivo
```

## 🎨 Uso de Componentes

### Copiar un Componente

Todos los componentes están diseñados para ser **plug-and-play**. Simplemente:

1. Navega a la sección del componente que necesitas
2. Copia el HTML del componente
3. Pégalo en tu proyecto
4. Ajusta colores, textos e imágenes según necesites

### Ejemplo: Usar un Hero Section

```html
<section class="hero-centered bg-gradient-primary text-white rounded-3 p-5">
    <div class="row align-items-center">
        <div class="col-lg-6 text-center text-lg-start mb-4 mb-lg-0">
            <h1 class="display-4 fw-bold mb-4">Tu Título Aquí</h1>
            <p class="lead mb-4">Tu descripción aquí...</p>
            <div class="d-flex gap-3 justify-content-center justify-content-lg-start">
                <button class="btn btn-light btn-lg">CTA Principal</button>
                <button class="btn btn-outline-light btn-lg">CTA Secundario</button>
            </div>
        </div>
        <div class="col-lg-6">
            <!-- Tu imagen aquí -->
        </div>
    </div>
</section>
```

## 🎯 Personalización

### CSS Variables

Puedes personalizar fácilmente los colores y estilos modificando las variables CSS en `css/style.css`:

```css
:root {
    /* Colores Primarios */
    --primary-color: #0d6efd;
    --primary-dark: #0a58ca;
    --primary-light: #6ea8fe;

    /* Gradientes */
    --gradient-primary: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

    /* Espaciado */
    --section-padding: 5rem 0;

    /* Sombras */
    --shadow-lg: 0 1rem 3rem rgba(0, 0, 0, 0.175);
}
```

### Dark Mode

El dark mode está implementado con Bootstrap 5.3+ data attributes:

```javascript
// Activar dark mode
document.documentElement.setAttribute('data-bs-theme', 'dark');

// Activar light mode
document.documentElement.setAttribute('data-bs-theme', 'light');
```

## 🔧 JavaScript Features

El archivo `js/script.js` incluye:

- ✅ **Smooth Scrolling**: Navegación suave entre secciones
- ✅ **Scroll Reveal**: Animaciones al hacer scroll
- ✅ **Dark Mode Toggle**: Cambio de tema con persistencia
- ✅ **Back to Top Button**: Botón flotante para volver arriba
- ✅ **Navbar Scroll Effect**: Efecto al hacer scroll en la navegación
- ✅ **Form Validation**: Validación en tiempo real de formularios
- ✅ **Active Nav Link**: Actualización automática de links activos
- ✅ **Pricing Toggle**: Switch entre precios mensuales/anuales

## 🌈 Gradientes Disponibles

```css
.bg-gradient-primary    /* Púrpura → Violeta */
.bg-gradient-secondary  /* Rosa → Rojo */
.bg-gradient-success    /* Azul → Cyan */
.bg-gradient-info       /* Verde → Turquesa */
.bg-gradient-warm       /* Rosa → Amarillo */
.bg-gradient-cool       /* Cyan → Morado Oscuro */
```

## 📱 Responsive Breakpoints

El style guide es completamente responsive con breakpoints de Bootstrap:

- **xs**: < 576px (Mobile)
- **sm**: ≥ 576px (Mobile landscape)
- **md**: ≥ 768px (Tablets)
- **lg**: ≥ 992px (Desktop)
- **xl**: ≥ 1200px (Large desktop)
- **xxl**: ≥ 1400px (Extra large)

## ♿ Accesibilidad

Este style guide incluye:

- Navegación por teclado completa
- Focus states visibles
- ARIA labels donde son necesarios
- Soporte para `prefers-reduced-motion`
- Contraste de colores WCAG AA
- Semántica HTML correcta

## 🛠️ Tecnologías Utilizadas

- **Bootstrap 5.3.8** - Framework CSS
- **Bootstrap Icons** - Librería de iconos
- **Vanilla JavaScript** - Sin dependencias adicionales
- **CSS Custom Properties** - Variables CSS nativas
- **Intersection Observer API** - Para animaciones scroll

## 📝 Ejemplos de Uso

### Crear una Landing Page Completa

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mi Landing Page</title>
    <link href="bootstrap-5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="css/style.css" rel="stylesheet">
</head>
<body>
    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg navbar-light bg-white sticky-top">
        <!-- Copiar navbar del style guide -->
    </nav>

    <!-- Hero Section -->
    <section class="hero-main bg-gradient text-white py-5">
        <!-- Copiar hero del style guide -->
    </section>

    <!-- Features -->
    <section id="features" class="py-5">
        <!-- Copiar features del style guide -->
    </section>

    <!-- Pricing -->
    <section id="pricing" class="py-5 bg-light">
        <!-- Copiar pricing del style guide -->
    </section>

    <!-- Footer -->
    <footer class="bg-dark text-white py-5">
        <!-- Copiar footer del style guide -->
    </footer>

    <script src="bootstrap-5.3.8/dist/js/bootstrap.bundle.min.js"></script>
    <script src="js/script.js"></script>
</body>
</html>
```

## 🎓 Mejores Prácticas

1. **Consistencia**: Usa los componentes tal como están para mantener consistencia visual
2. **Responsive**: Siempre prueba en diferentes tamaños de pantalla
3. **Accesibilidad**: Mantén los ARIA labels y roles semánticos
4. **Performance**: Optimiza imágenes antes de usarlas
5. **Dark Mode**: Prueba todos los componentes en ambos temas
6. **Formularios**: Siempre incluye validación y feedback al usuario

## 🐛 Troubleshooting

### Los estilos no se cargan
- Verifica que las rutas a los archivos CSS sean correctas
- Asegúrate de que Bootstrap se cargue antes que `style.css`

### Las animaciones no funcionan
- Verifica que `script.js` esté cargado al final del body
- Comprueba la consola del navegador para errores

### Dark mode no funciona
- Asegúrate de tener Bootstrap 5.3+ (soporta data-bs-theme)
- Verifica que el botón tenga el ID correcto: `id="darkModeToggle"`

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Siéntete libre de usar, modificar y distribuir como desees.

## 🤝 Contribuciones

Las contribuciones son bienvenidas! Si tienes ideas para nuevos componentes o mejoras:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nuevo-componente`)
3. Commit tus cambios (`git commit -m 'Add: nuevo componente de galería'`)
4. Push a la rama (`git push origin feature/nuevo-componente`)
5. Abre un Pull Request

## 📚 Recursos Adicionales

- [Bootstrap 5.3 Documentation](https://getbootstrap.com/docs/5.3/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [CSS Variables Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)

## 👨‍💻 Créditos

Inspirado en Bootstrap 5.3.8 y diseñado con componentes modernos para landing pages profesionales.

---

**Hecho con ❤️ y Bootstrap**

¿Preguntas? Abre un issue o contacta al equipo de desarrollo.
