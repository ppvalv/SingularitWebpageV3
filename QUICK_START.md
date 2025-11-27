# 🚀 Guía de Inicio Rápido - SingularIT Website

## Primeros Pasos

### 1. Abrir el Sitio
Simplemente abre el archivo `index.html` en tu navegador web moderno:
- Doble-click en `index.html`
- O arrastra el archivo a tu navegador
- O usa live server en tu editor de código

### 2. Estructura Básica
```
SingularitWebpageV3/
├── index.html          ← Archivo principal (abre aquí)
├── css/
│   └── modern-style.css ← Estilos (no eliminar)
├── js/
│   └── modern-script.js ← Lógica (no eliminar)
├── images/
│   └── fingerprint.ico  ← Favicon
├── README.md           ← Documentación
├── CHANGELOG.md        ← Cambios realizados
├── CUSTOMIZATION.md    ← Guía de personalización
└── IMPLEMENTATION_SUMMARY.md ← Resumen de lo hecho
```

## Funcionalidades Principales

### Navegación
- Click en los elementos del menú para navegar
- El menú se actualiza automáticamente según la sección
- En móvil, click en ☰ para abrir el menú

### Secciones
1. **Home** - Terminal interactiva con efecto typewriter
2. **About** - Información de la empresa
3. **Services** - Descripción de los 6 servicios
4. **Contact** - Formulario de contacto e información

### Botón Threema
Círculo verde flotante en la esquina inferior derecha:
- Click para ir a Threema
- Aparece en todos los tamaños de pantalla

### Formulario de Contacto
- Completa los campos (nombre, email, mensaje)
- Click en "Send Message"
- Recibirás confirmación visual

## Personalización Básica (Sin Código)

### Cambiar el Nombre de la Empresa
1. Abre `index.html` con un editor de texto
2. Busca `<span class="logo-text">SINGULARIDAD</span>`
3. Reemplaza "SINGULARIDAD" con tu nombre
4. Guarda y recarga el navegador

### Cambiar Email de Contacto
1. En `index.html`, busca `contacto@singularidad.mx`
2. Reemplaza con tu email
3. Guarda

### Cambiar Enlace de Redes Sociales
1. En `index.html`, busca:
   - `https://facebook.com`
   - `https://instagram.com`
   - `https://x.com`
2. Reemplaza con tus perfiles
3. Guarda

## Personalización Avanzada (Con CSS)

Ver archivo `CUSTOMIZATION.md` para:
- Cambiar colores
- Modificar animaciones
- Ajustar tipografía
- Agregar nuevas secciones

## Verificación

### ✅ Checklist de Funcionamiento
- [ ] El sitio carga sin errores
- [ ] La navegación funciona
- [ ] El menú se abre en móvil
- [ ] Las animaciones son suaves
- [ ] El formulario de contacto funciona
- [ ] El botón Threema es clickeable
- [ ] La página es responsiva (prueba en móvil)

### 🧪 Probar en Móvil
1. Abre el sitio en tu teléfono
2. Verifica:
   - Menú hamburguesa funciona
   - Texto es legible
   - Botones son clickeables
   - Formulario es accesible

## Solución de Problemas

### El sitio se ve blanco/vacío
- Verifica que los archivos CSS y JS estén en las carpetas correctas
- Abre la consola (F12) para ver errores
- Intenta con otro navegador

### Las animaciones no funcionan
- Algunos navegadores antiguos no soportan CSS3
- Usa Chrome, Firefox, Safari o Edge moderno
- El sitio debe funcionar igual, solo sin efectos visuales

### El formulario no envía
- Es normal, necesita backend (servidor)
- Ver instrucciones en `CUSTOMIZATION.md`

### Las redes sociales no funcionan
- Reemplaza los URLs con tus perfiles reales
- Asegúrate de que existan los perfiles

## Subir a Internet

### Opciones Gratuitas
1. **GitHub Pages** - Perfecto para sitios estáticos
2. **Netlify** - Muy fácil de usar
3. **Vercel** - Excelente para sitios web
4. **Firebase Hosting** - De Google

### Pasos Básicos
1. Subir archivos a la plataforma
2. Configurar dominio (opcional)
3. ¡Listo!

## URLs Importantes

- 📧 Email: contacto@singularidad.mx
- 💬 Signal: https://signal.org
- 💬 Threema: https://threema.ch
- 👥 Facebook: https://facebook.com
- 📷 Instagram: https://instagram.com
- 𝕏 X: https://x.com

## Atajos Útiles

### En el Navegador
- `Home` + `Inicio` - Va a la sección superior
- `Fin` - Va al footer
- `F12` - Abre herramientas de desarrollo
- `Ctrl + Shift + M` - Modo móvil

### En el Editor
- `Ctrl + F` - Buscar texto
- `Ctrl + H` - Buscar y reemplazar
- `Alt + Z` - Ajustar texto
- `Ctrl + /` - Comentar línea

## Mejores Prácticas

✅ DO:
- Guardar cambios frecuentemente
- Probar en navegadores diferentes
- Hacer backup del sitio
- Actualizar meta tags
- Usar HTTPS en producción

❌ DON'T:
- Eliminar archivos CSS o JS
- Cambiar nombres de carpetas
- Usar caracteres especiales en archivos
- Dejar código comentado en producción

## Contacto para Soporte

Si tienes preguntas sobre personalización:
1. Ver `README.md` para documentación completa
2. Ver `CUSTOMIZATION.md` para guías específicas
3. Ver `CHANGELOG.md` para cambios realizados

## Próximos Pasos

1. **Personaliza** el contenido (nombre, email, etc.)
2. **Prueba** en navegadores y dispositivos
3. **Sube** a tu servidor web
4. **Monitorea** con Google Analytics (opcional)

---

**¡Tu sitio está listo para usar!**

Para detalles completos, consulta los archivos .md incluidos.
