# SingularIT Security Services - Website

## Descripción del Proyecto

Sitio web moderno y elegante para **SingularIT Security Services**, una empresa mexicana especializada en ciberseguridad, forense digital e investigaciones inteligentes. El sitio ha sido completamente rediseñado con un estilo hacker minimalista, manteniendo una paleta de colores blanca y negra con acentos en verde neón y cian.

## 🎨 Características del Diseño

### Tema Visual
- **Paleta de Colores:** Negro puro (#000), Blanco (#fff) con acentos en Verde Neón (#00ff41) y Cian (#00d4ff)
- **Tipografía:** Fuentes del sistema (Courier New, monospace) para un estilo terminal/hacker
- **Sin dependencias de fuentes externas** - Todo integrado localmente

### Componentes Principales

#### 1. **Navegación**
- Navbar fija con efecto glassmorphism
- Animación de subrayado en enlaces (underline animation)
- Menú responsivo con hamburguesa animada
- Indicador activo basado en posición de scroll

#### 2. **Sección Hero (Home)**
- Interfaz de terminal estilo hacker
- Animación de máquina de escribir (typewriter effect)
- Cursor parpadeante
- Dots animados de scroll
- Fondo con líneas de escaneo y partículas

#### 3. **Sección About**
- Descripción de la empresa
- Grid de características con iconos emoji
- Efectos hover con glow
- Animaciones al scroll

#### 4. **Sección Services**
- 6 tarjetas de servicios en grid responsivo
- Animaciones de flotación (float)
- Efectos hover con shine
- Iconos grandes y descriptivos

#### 5. **Sección Contact**
- Información de contacto:
  - Email: contacto@singularidad.mx
  - Signal (enlace a Signal.org)
  - Threema (enlace a Threema.ch)
- Enlaces a redes sociales:
  - Facebook
  - Instagram
  - X (Twitter)
- Formulario de contacto interactivo
- Validación de campos

#### 6. **Footer**
- Diseño responsivo en 3 columnas
- Enlaces de navegación rápida
- Enlaces de redes sociales
- Copyright y descripción

#### 7. **Botón Flotante Threema**
- Botón chat circular fijo
- Enlace directo a Threema
- Efecto glow al hover
- Completamente responsivo

## 🎬 Animaciones

### Animaciones Implementadas
1. **Scanline** - Líneas de escaneo animadas en el fondo
2. **Drift** - Movimiento lento de partículas
3. **Typewriter** - Efecto máquina de escribir
4. **Blink** - Parpadeo del cursor
5. **Float** - Flotación suave de elementos
6. **Bounce** - Rebote del indicador de scroll
7. **TextGlow** - Brillo de texto
8. **Fade & Slide** - Animaciones de entrada
9. **Ripple** - Efecto ondulante en botones

### Efectos Hover
- Brillo (glow) en elementos con acento verde
- Cambios de color suave
- Transformaciones de escala
- Sombras dinámicas
- Transiciones fluidas

## 📱 Responsividad

El sitio es completamente responsivo con breakpoints en:
- **Desktop:** 1200px+
- **Tablet:** 768px - 1199px
- **Mobile:** < 768px
- **Small Mobile:** < 480px

Características específicas:
- Menú móvil hamburguesa con animación
- Grid responsivo que se adapta a 1, 2 o 3 columnas
- Tipografía escalonada
- Espaciado adaptativo

## 🗂️ Estructura de Archivos

```
SingularitWebpageV3/
├── index.html                 # HTML principal (completamente renovado)
├── css/
│   └── modern-style.css       # CSS moderno (nueva, reemplaza style.css)
├── js/
│   └── modern-script.js       # JavaScript vanilla (nueva, sin jQuery)
├── images/
│   ├── fingerprint.ico        # Favicon
│   └── (otros assets)
└── README.md                  # Este archivo
```

## 🚀 Instrucciones de Uso

### Instalación
1. Descargar o clonar el repositorio
2. No requiere instalación de dependencias
3. Abrir `index.html` en un navegador moderno

### Navegación
- **Home** - Sección de presentación con efecto terminal
- **About** - Información sobre la empresa
- **Services** - Servicios ofrecidos
- **Contact** - Información de contacto y formulario

### Contacto
- **Email:** contacto@singularidad.mx
- **Signal:** Disponible a través del enlace en la sección Contact
- **Threema:** Botón flotante de chat o enlace en Contact
- **Redes Sociales:** Facebook, Instagram, X (solo estas tres)

## 💻 Tecnologías Utilizadas

### Frontend
- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos con:
  - Gradientes lineales y radiales
  - Animaciones keyframes
  - Media queries
  - CSS Grid y Flexbox
- **JavaScript Vanilla** - Sin frameworks:
  - Event listeners
  - IntersectionObserver para scroll animations
  - DOM manipulation
  - Form handling

### Sin Dependencias Externas
- ❌ No jQuery
- ❌ No Bootstrap
- ❌ No frameworks CSS
- ❌ No librerías de iconos (se usan emojis)
- ❌ No fuentes de Google Fonts (solo fuentes del sistema)

## 🎨 Personalización

### Cambiar Colores
Editar las variables CSS en `css/modern-style.css`:
```css
:root {
    --primary-black: #000;
    --primary-white: #fff;
    --accent-green: #00ff41;
    --accent-cyan: #00d4ff;
    /* ... */
}
```

### Cambiar Contenido
- **Textos:** Editar directamente en `index.html`
- **Secciones:** Duplicar y modificar bloques `<section>`
- **Servicios:** Agregar más tarjetas en `.services-grid`

### Agregar Animaciones
1. Definir keyframes en `modern-style.css`
2. Aplicar a elementos con `animation` property
3. Ajustar timing y delays según necesidad

## 🔧 Navegador Compatible

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Opera 76+
- ⚠️ IE11 (sin soporte de algunas animaciones modernas)

## 📊 Optimización

### Performance
- CSS minificado (8.2 KB)
- JavaScript optimizado (3.1 KB)
- Animaciones con GPU acceleration
- Lazy loading implícito

### SEO
- Meta tags descriptivos
- Estructura HTML semántica
- Palabras clave relevantes
- Mobile-friendly design

## 🔐 Seguridad

- HTTPS recomendado para formularios
- Validación de formulario en cliente
- Sin almacenamiento sensible
- Links seguros a servicios de mensajería

## 📝 Servicios Listados

1. **Cybersecurity Services** - Protección contra amenazas avanzadas
2. **Digital Forensics** - Investigación y análisis de evidencia digital
3. **Managed Security** - Monitoreo 24/7 de seguridad
4. **Infrastructure** - Diseño de infraestructura segura
5. **Encryption Solutions** - Técnicas avanzadas de encriptación
6. **Consulting** - Consultoría estratégica de seguridad

## 🎯 Características Clave

✨ **Moderno:** Diseño contemporáneo con inspiración hacker
🔒 **Seguro:** Énfasis en privacidad y protección
⚡ **Rápido:** Sin dependencias externas
📱 **Responsivo:** Funciona en todos los dispositivos
🎨 **Elegante:** Paleta de colores minimalista
🎬 **Animado:** Efectos visuales suaves y profesionales

## 📞 Información de Contacto

**SingularIT Security Services**
- 📧 Email: contacto@singularidad.mx
- 💬 Signal: Available via link
- 💬 Threema: Available via floating button

## 📄 Licencia

© 2024 SingularIT Security Services. Todos los derechos reservados.

---

**Última actualización:** Noviembre 2024
**Versión:** 3.0 - Completamente rediseñado
