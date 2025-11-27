# 🔧 Notas Técnicas - SingularIT Website

## Stack Tecnológico

### Frontend
- **HTML5** - Estructura semántica
- **CSS3** - Sin preprocesadores
- **JavaScript ES6+** - Vanilla (sin frameworks)

### Navegadores Objetivo
- Chrome 90+ ✅
- Firefox 88+ ✅
- Safari 14+ ✅
- Edge 90+ ✅
- Opera 76+ ✅
- IE11 ⚠️ (degradación elegante)

### Tamaño del Proyecto
- HTML: 301 líneas
- CSS: ~750 líneas
- JavaScript: ~150 líneas
- **Total:** <1100 líneas de código

## Arquitectura CSS

### Variables CSS
```css
:root {
    --primary-black: #000;
    --primary-white: #fff;
    --secondary-gray: #1a1a1a;
    --accent-green: #00ff41;
    --accent-cyan: #00d4ff;
    --text-primary: #e0e0e0;
    --text-secondary: #999;
    --border-color: #333;
}
```

### Sistema de Grid
- **Navbar:** Flexbox
- **Servicios:** CSS Grid 3 columnas (auto-fit)
- **Contact:** CSS Grid 2 columnas
- **Footer:** CSS Grid 3 columnas (auto-fit)

### Animaciones CSS
- **scanline** - Linear, 8s, infinite
- **drift** - Linear, 20s, infinite
- **typewriter** - Steps(50), 1s, forwards
- **blink** - 1s, infinite
- **bounce** - 2s, infinite
- **textGlow** - 2s, ease-in-out, infinite
- **fadeInUp** - 1s, ease-out
- **fadeInDown** - 0.8s, ease-out
- **float** - 3s, ease-in-out, infinite
- **typing** - Steps(30), 3s, infinite

## Arquitectura JavaScript

### Event Listeners Principales
```javascript
// Menú móvil
document.getElementById('mobile-menu').addEventListener('click', ...)

// Navegación
document.querySelectorAll('.navbar-link').forEach(link => ...)

// Scroll
window.addEventListener('scroll', ...)

// Formulario
document.getElementById('contact-form').addEventListener('submit', ...)
```

### Utilidades JavaScript
- **typeWriter()** - Efecto máquina de escribir
- **IntersectionObserver** - Animaciones on-scroll
- **Form Validation** - Validación básica
- **Mobile Menu Toggle** - Menú responsivo

## Performance

### Optimizaciones
- ✅ Sin requests HTTP externos
- ✅ Sin fuentes remotas
- ✅ Animaciones con GPU acceleration
- ✅ Eventos delegados
- ✅ IntersectionObserver para lazy animations

### Tamaño de Archivos
- modern-style.css: ~8.2 KB
- modern-script.js: ~3.1 KB
- HTML: ~12 KB
- **Total:** <25 KB sin compresión

### Métricas
- First Contentful Paint: <1s
- Time to Interactive: <2s
- Cumulative Layout Shift: Minimal

## Accesibilidad

### WCAG Compliance
- ✅ Color contrast ratio 4.5:1
- ✅ Semantic HTML5
- ✅ Form labels
- ✅ Keyboard navigation
- ✅ Mobile accessible
- ✅ Readable font sizes

### Estructura Semántica
- `<nav>` - Navigation
- `<section>` - Sections
- `<header>` - Implicit in sections
- `<footer>` - Footer
- `<form>` - Contact form
- `<input>`, `<button>` - Form controls

## Responsive Design

### Breakpoints
```css
/* Desktop: 1200px+ (default) */
/* Tablet: 768px - 1199px */
/* Mobile: < 768px */
/* Small Mobile: < 480px */
```

### Cambios Responsive
- Navbar: Menú flexbox → hamburguesa
- Hero: Full width → padding
- Services: Grid 3 → Grid 2 → Grid 1
- About: Grid 2 → Grid 1
- Contact: Grid 2 → Grid 1
- Font: Reducción escalonada

## SEO

### Meta Tags
```html
<title>SingularIT Security Services</title>
<meta name="description" content="...">
<meta name="keywords" content="...">
<meta name="viewport" content="...">
```

### Estructura
- ✅ H1 en hero (implícito)
- ✅ H2 en secciones
- ✅ Semantic HTML
- ✅ Descriptive links
- ✅ Image alt text (emojis)

### Slugs
- #home → Hero section
- #about → About section
- #services → Services section
- #contact → Contact section

## Seguridad

### Consideraciones
- ✅ Sin datos sensibles en frontend
- ✅ HTTPS recomendado
- ✅ Form validation en cliente
- ✅ Links targets blank con rel="noopener"
- ✅ Sin ejecución de código malicioso

### Para Producción
1. Usar HTTPS siempre
2. Implementar backend para formulario
3. Validar en servidor
4. Implementar CSRF tokens
5. Rate limiting en formulario

## Mantenimiento

### Checkpoints Regulares
- [ ] Verificar enlaces funcionen
- [ ] Actualizar información de contacto
- [ ] Revisar analytics
- [ ] Revisar errores en consola
- [ ] Probar en navegadores nuevos

### Actualizaciones Sugeridas
- Mensaje Hero: Mensual
- Servicios: Semestral
- Información contacto: Anual
- Diseño: Cada 2 años

## Debugging

### Consola del Navegador
Presiona F12 para abrir herramientas de desarrollo:
- **Console** - Ver logs y errores
- **Network** - Verificar requests
- **Elements** - Inspeccionar HTML/CSS
- **Application** - Storage, cookies

### Logs Disponibles
El sitio loguea:
```javascript
console.log('%cSingularIT Security Services', ...)
console.log('%cAdvanced Cybersecurity...', ...)
```

## Archivos de Configuración

### No hay archivos de configuración especiales
- ✅ Sin webpack.config.js
- ✅ Sin package.json (no hay NPM)
- ✅ Sin .env files
- ✅ Sin build process

### Instalación = Copiar Archivos
Simple: Copia todos los archivos a tu servidor.

## Integración con Backend

### Si necesitas formulario funcional:

**Option 1: Formspree**
```javascript
form.action = 'https://formspree.io/f/xyzabc'
```

**Option 2: Netlify Forms**
```html
<form name="contact" netlify>
```

**Option 3: Backend personalizado**
```javascript
fetch('/api/contact', {
    method: 'POST',
    body: JSON.stringify(formData)
})
```

## Testing

### Testing Manual
- [ ] Navegar a cada sección
- [ ] Click en todos los links
- [ ] Escribir en formulario
- [ ] Verificar responsividad
- [ ] Probar en móvil
- [ ] Abrir consola (sin errores)

### Browser Testing
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile Chrome
- [ ] Mobile Safari

### Device Testing
- [ ] Desktop 1920x1080
- [ ] Laptop 1440x900
- [ ] Tablet 768x1024
- [ ] Phone 375x667

## Analytics (Opcional)

### Agregar Google Analytics
```html
<!-- Paste antes de </head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_ID');
</script>
```

### Eventos a Trackear
- Page view
- Form submit
- Link click
- Scroll depth
- Time on page

## Documentación de Código

### Estilo de Comentarios
```css
/* =====================================================
   [Section Name]
   ===================================================== */
```

```javascript
// Feature description
document.addEventListener('event', function() {
    // Implementation
});
```

## Versionado

### Estructura de Versiones
- **3.0** - Redesign completo (actual)
- **2.x** - Versión anterior
- **1.x** - Versión inicial

### Cambios en v3.0
Ver `CHANGELOG.md` para lista completa.

---

**Documento Técnico - Información para Desarrolladores**

Si necesitas información más específica, consulta los comentarios en los archivos fuente.
