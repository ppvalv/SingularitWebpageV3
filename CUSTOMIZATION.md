# Guía de Personalización - SingularIT Website

## 🎨 Personalizar Colores

### Cambiar la Paleta de Colores

Abre `css/modern-style.css` y edita las variables CSS al inicio:

```css
:root {
    --primary-black: #000;        /* Color fondo principal */
    --primary-white: #fff;        /* Color texto principal */
    --secondary-gray: #1a1a1a;    /* Gris secundario */
    --accent-green: #00ff41;      /* Color acentos principal */
    --accent-cyan: #00d4ff;       /* Color acentos secundario */
    --text-primary: #e0e0e0;      /* Texto claro */
    --text-secondary: #999;       /* Texto oscuro */
    --border-color: #333;         /* Color bordes */
}
```

### Ejemplos de Cambios de Color

#### Cambiar verde neón por otro color
```css
--accent-green: #ff00ff;  /* Magenta */
--accent-green: #ffff00;  /* Amarillo */
--accent-green: #ff6b6b;  /* Rojo */
```

#### Cambiar fondo
```css
--primary-black: #111;     /* Gris muy oscuro */
--primary-black: #1a1a2e;  /* Azul oscuro */
```

## 📝 Editar Contenido

### Cambiar Textos Principales

#### Logo/Nombre de la Empresa
En `index.html`, busca:
```html
<span class="logo-text">SingularIT</span>
```
Reemplaza `SingularIT` con tu nombre.

#### Título Hero
En `index.html`, busca la sección `.terminal-body`:
```html
<p class="terminal-line">$ SingularIT Security Services</p>
```

#### Descripciones de Secciones
Busca cada `<section>` y edita el contenido dentro:
```html
<h2 class="section-title">About SingularIT</h2>
<p>Tu nuevo contenido aquí</p>
```

### Cambiar Información de Contacto

En la sección `contact-section`:
```html
<p><a href="mailto:tuEmail@tudominio.com">tuEmail@tudominio.com</a></p>
```

### Cambiar Enlaces de Redes Sociales

Busca en la sección contact y footer:
```html
<a href="https://facebook.com/tuPerfil" target="_blank">Facebook</a>
<a href="https://instagram.com/tuPerfil" target="_blank">Instagram</a>
<a href="https://x.com/tuPerfil" target="_blank">X</a>
```

## 🎬 Personalizar Animaciones

### Cambiar Velocidad de Animaciones

En `css/modern-style.css`, busca la animación y edita `duration`:

```css
@keyframes typewriter {
    /* Cambiar de 1s a 2s */
    animation: typewriter 2s steps(50) forwards;
}
```

### Cambiar Retraso de Animaciones

Busca `animation-delay`:
```css
.terminal-line:nth-child(1) {
    animation-delay: 0.3s;  /* Cambiar este valor */
}
```

### Agregar Nueva Animación

1. Define los keyframes:
```css
@keyframes tuAnimacion {
    0% {
        opacity: 0;
        transform: translateX(-20px);
    }
    100% {
        opacity: 1;
        transform: translateX(0);
    }
}
```

2. Aplica a un elemento:
```css
.mi-elemento {
    animation: tuAnimacion 1s ease-out forwards;
}
```

## 🌈 Agregar Nuevas Secciones

### Plantilla de Nueva Sección

```html
<!-- Nueva Sección -->
<section class="mi-seccion" id="mi-id">
    <div class="section-container">
        <div class="section-header">
            <h2 class="section-title">Mi Título</h2>
            <div class="title-line"></div>
        </div>
        
        <div class="section-content">
            <!-- Tu contenido aquí -->
        </div>
    </div>
</section>
<!-- End Nueva Sección -->
```

### Agregar a Navegación

En `index.html`, agrega a `.navbar-menu`:
```html
<li class="navbar-item"><a href="#mi-id" class="navbar-link">Mi Sección</a></li>
```

## 📱 Personalizar Responsive

### Cambiar Breakpoints

En `css/modern-style.css`, busca `@media`:
```css
@media (max-width: 768px) {
    /* Cambiar este valor para tablet */
}

@media (max-width: 480px) {
    /* Cambiar este valor para móvil */
}
```

### Ocultar Elementos en Móvil

```css
@media (max-width: 768px) {
    .elemento-desktop {
        display: none;
    }
}
```

## 🔧 Personalizar Formulario

### Cambiar Campos del Formulario

En `index.html`, sección `.contact-form`:
```html
<div class="form-group">
    <input type="email" placeholder="Tu Email" required>
</div>
```

Puedes agregar más campos:
```html
<div class="form-group">
    <input type="text" placeholder="Tu Teléfono" required>
</div>
<div class="form-group">
    <input type="date" required>
</div>
```

### Cambiar Validación

En `js/modern-script.js`, busca `contact-form` y edita la validación.

## 🎨 Personalizar Servicios

### Cambiar Servicios

En la sección `services-grid`, cada tarjeta es:
```html
<div class="service-card">
    <div class="service-icon">🛡️</div>
    <h3>Cybersecurity Services</h3>
    <p>Descripción del servicio...</p>
</div>
```

Edita el ícono emoji, título y descripción.

### Agregar Más Servicios

Simplemente copia el bloque `.service-card` y agrega más.

## 🎯 Personalizar Botón Threema

Cambiar el enlace:
```html
<a href="https://threema.ch/TU-ID" target="_blank" class="threema-button">
```

Cambiar el icono:
```html
<span class="button-icon">💬</span>  <!-- Cambiar emoji -->
<span class="button-text">Threema</span>
```

## 🔤 Cambiar Tipografía

### Cambiar Fuente del Sistema

En `css/modern-style.css`:
```css
body {
    font-family: 'Courier New', monospace;  /* Cambiar aquí */
}
```

Otras opciones:
```css
font-family: 'Courier New', monospace;  /* Terminal */
font-family: 'Monaco', monospace;        /* Alternativa */
font-family: 'Menlo', monospace;         /* Mac */
font-family: 'Consolas', monospace;      /* Windows */
```

## 🌐 Cambiar Idioma

### Traducir Textos al Español

Ejemplo en hero section:
```html
<p class="terminal-line">$ Servicios de Ciberseguridad</p>
<p class="terminal-line"><span class="cursor">></span> Protegiendo tu identidad digital</p>
```

## 📊 Personalizar Footer

### Agregar Secciones al Footer

```html
<div class="footer-section">
    <h4>Recursos</h4>
    <ul>
        <li><a href="#">Blog</a></li>
        <li><a href="#">Documentación</a></li>
    </ul>
</div>
```

## ⚙️ Personalizar JavaScript

### Cambiar Velocidad de Scroll

```javascript
html {
    scroll-behavior: smooth;  /* "smooth" o "auto" */
}
```

### Agregar Nueva Funcionalidad

1. Abre `js/modern-script.js`
2. Agrega tu código al final
3. Usa selectores para targeting:
```javascript
document.querySelector('.mi-clase').addEventListener('click', function() {
    console.log('Click!');
});
```

## 🚀 Optimizaciones Sugeridas

### Performance
1. Comprimir imágenes
2. Minificar CSS/JS (opcional)
3. Agregar viewport meta tag (ya incluido)

### SEO
1. Actualizar meta description
2. Agregar Open Graph tags
3. Crear sitemap.xml
4. Agregar robots.txt

### Seguridad
1. Usar HTTPS en producción
2. Validar formularios en servidor
3. Implementar reCAPTCHA si es necesario

## 📖 Estructura HTML Clave

```html
<!-- Navbar -->
<nav class="navbar">
    <!-- Logo y menú -->
</nav>

<!-- Hero Section -->
<section class="hero-section" id="home">
    <!-- Contenido terminal -->
</section>

<!-- About -->
<section class="about-section" id="about">
    <!-- Información -->
</section>

<!-- Services -->
<section class="services-section" id="services">
    <!-- Tarjetas de servicios -->
</section>

<!-- Contact -->
<section class="contact-section" id="contact">
    <!-- Formulario y info -->
</section>

<!-- Footer -->
<footer class="footer">
    <!-- Links y copyright -->
</footer>

<!-- Botón Threema -->
<a class="threema-button">...</a>
```

## 🎓 Recursos Útiles

- CSS Grid: https://cssgridlayout.io
- Flexbox: https://flexboxfroggy.com
- Animaciones CSS: https://animista.net
- Gradientes: https://cssgradient.io
- Colores: https://colorhexa.com

## ✅ Checklist de Personalización

- [ ] Cambiar nombre de la empresa
- [ ] Actualizar email de contacto
- [ ] Cambiar enlaces de redes sociales
- [ ] Actualizar descripción de servicios
- [ ] Cambiar paleta de colores si lo deseas
- [ ] Ajustar velocidades de animación
- [ ] Probar en móvil
- [ ] Probar en navegadores diferentes
- [ ] Agregar tu favicon
- [ ] Actualizar meta tags

---

**Necesita ayuda?** Verifica el archivo `README.md` para más información.
