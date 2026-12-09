# Documentación Técnica - Hotel Aventura Suite

## Índice
1. [Arquitectura General](#arquitectura-general)
2. [Stack Tecnológico](#stack-tecnológico)
3. [Estructura de Carpetas](#estructura-de-carpetas)
4. [Componentes Principales](#componentes-principales)
5. [Seguridad](#seguridad)
6. [Performance](#performance)
7. [Integración Continua](#integración-continua)

## Arquitectura General

Hotel Aventura Suite es un sitio web estático con backend PHP para manejo de formularios.

```
┌─────────────────────────────────────────┐
│          Cliente (Browser)              │
│    HTML5 + CSS3 + JavaScript (ES6)      │
└────────────────┬────────────────────────┘
                 │
        ┌────────▼─────────┐
        │  HTTP Requests   │
        └────────┬─────────┘
                 │
    ┌────────────▼──────────────┐
    │   Web Server (PHP/Apache) │
    │   ├─ index.html          │
    │   ├─ galeria.html        │
    │   └─ enviar_email.php    │
    └────────────┬──────────────┘
                 │
        ┌────────▼─────────┐
        │  SMTP Gateway    │
        │  (Envío de mail) │
        └──────────────────┘
```

### Flujo de Datos

#### 1. Renderizado de Página
```
1. Usuario abre index.html
2. Navegador descarga HTML
3. Parsea CSS (10 archivos)
4. Parsea JavaScript (20+ archivos)
5. Ejecuta jQuery + plugins
6. Renderiza DOM con animaciones
7. Página lista para interactuar
```

#### 2. Envío de Formulario
```
1. Usuario completa formulario de contacto
2. Hace click en "Enviar"
3. JavaScript valida localmente (opcional)
4. Envía POST request a enviar_email.php
5. PHP valida y sanitiza entrada
6. PHP genera email con estructura
7. PHP ejecuta mail() para enviar
8. Respuesta JSON al cliente
9. JavaScript muestra confirmación
```

## Stack Tecnológico

### Frontend
| Tecnología | Versión | Uso |
|------------|---------|-----|
| HTML | 5 | Estructura |
| CSS | 3 | Estilos |
| JavaScript | ES5/ES6 | Interactividad |
| jQuery | 2.1.3 | Manipulación DOM (a reemplazar) |
| Swiper | 11.0.5 | Carrusel |
| VenoBox | - | Galería lightbox |
| Google Maps API | 3 | Ubicación |
| Font Awesome / Themify Icons | - | Iconos |

### Backend
| Componente | Especificación |
|------------|----------------|
| Servidor | Apache/Nginx + PHP 7.4+ |
| Formulario | POST → enviar_email.php |
| Email | Función mail() de PHP |
| Autenticación | Basada en CSRF tokens |

### DevOps
| Herramienta | Uso |
|------------|-----|
| Node.js | Gestión de scripts y build |
| npm | Gestor de paquetes |
| ESLint | Linting de JavaScript |
| Stylelint | Linting de CSS |
| GitHub Pages | Hosting estático |

## Estructura de Carpetas

```
Hotel-Aventura-Suite/
│
├── 📄 Archivos de Configuración
│   ├── package.json              # Dependencias y scripts
│   ├── .gitignore                # Git ignore rules
│   ├── .env.example              # Variables de entorno template
│   ├── .eslintrc.json            # Configuración ESLint
│   ├── .stylelintrc.json         # Configuración Stylelint
│   └── .editorconfig             # Estándares de editor
│
├── 📋 Documentación
│   ├── README.md                 # Documentación principal
│   ├── CONTRIBUTING.md           # Guía de contribución
│   ├── CHANGELOG.md              # Historial de cambios
│   ├── LICENSE                   # Licencia CC-BY-NC-4.0
│   ├── CODE_OF_CONDUCT.md        # Código de conducta
│   └── TECHNICAL_DOCS.md         # Este archivo
│
├── 🌐 HTML Pages
│   ├── index.html                # Página principal
│   └── galeria.html              # Página de galería
│
├── 📧 Backend
│   └── enviar_email.php          # Manejador de formulario
│
├── 📁 recursos/
│   │
│   ├── css/
│   │   ├── style.css             # Estilos principales
│   │   ├── responsive.css        # Media queries
│   │   ├── menu.css              # Estilos del menú
│   │   ├── headlines.css         # Tipografía
│   │   ├── animsition.min.css    # Animaciones
│   │   ├── venobox.css           # Galería
│   │   ├── slick.css             # Carrusel
│   │   ├── retina.css            # Retina display
│   │   └── ie7/                  # Soporte IE7 (deprecado)
│   │
│   ├── js/
│   │   ├── main.js               # Lógica principal
│   │   ├── utils.js              # Utilidades (NEW)
│   │   ├── functions.js          # Funciones globales
│   │   ├── plugins.js            # Inicialización de plugins
│   │   ├── jquery-2.1.3.min.js   # jQuery (a reemplazar)
│   │   ├── slick.min.js          # Carrusel
│   │   ├── venobox.min.js        # Galería
│   │   ├── smooth-scroll.js      # Scroll suave
│   │   ├── gmap3.js              # Google Maps
│   │   ├── modernizr-2.8.3.min.js # Feature detection (deprecado)
│   │   └── ...otros/             # Otros plugins
│   │
│   ├── fonts/
│   │   └── [archivos de fuentes] # Fuentes tipográficas
│   │
│   └── img/
│       └── [imágenes]            # Imágenes de recursos
│
├── 📁 imagenes/
│   ├── logo.png                  # Logo principal
│   ├── logo-blanco.png           # Logo inverso
│   ├── galeria/                  # Fotos de galería
│   └── ...                       # Otras imágenes
│
└── 📁 docs/
    └── screenshot-desktop.png    # Screenshot para README
```

## Componentes Principales

### 1. Sistema de Formularios (enviar_email.php)

**Responsabilidades:**
- Validación CSRF
- Sanitización de entrada
- Generación de email
- Envío mediante SMTP
- Respuesta JSON

**Validaciones:**
```php
✓ Token CSRF válido
✓ Método POST requerido
✓ Campos obligatorios presentes
✓ Email válido (filter_var)
✓ Longitud de inputs limitada
✓ Sin inyección de headers
✓ Sanitización de strings
```

**Respuesta:**
```json
{
  "status": "success|error",
  "message": "Descriptivo del resultado"
}
```

### 2. Sistema de Navegación

**Elementos:**
- Menú overlay con animación SVG
- Navegación responsive
- Links internos (#sections)
- Enlaces a otras páginas

**Archivos:**
- `menu.css` - Estilos
- `main.js` - Lógica de overlay
- HTML en ambas páginas

### 3. Hero Slider

**Plugins:**
- Slick Carousel
- Animaciones CSS3

**Características:**
- Full-screen hero
- Auto-play
- Navegación manual
- Efectos de transición

### 4. Galería de Fotos

**Plugin:** VenoBox (Lightbox)

**Características:**
- Modal de imagen
- Navegación entre fotos
- Efectos suave
- Responsive

### 5. Google Maps

**Integración:**
- API de Google Maps v3
- Marcador de ubicación
- Customización de estilos

**Archivo:** `recursos/js/gmap3.js`

### 6. Formulario de Contacto

**Campos:**
- Nombre (text)
- Email (email)
- Asunto (text)
- Mensaje (textarea)

**Proceso:**
```
Validación Local (opcional)
         ↓
Envío AJAX
         ↓
enviar_email.php
         ↓
Respuesta JSON
         ↓
Mostrar resultado al usuario
```

## Seguridad

### Implementaciones Actuales

#### 1. CSRF Protection
```php
// Validar token en cada request
if ($_SESSION['csrf_token'] !== $_POST['csrf_token']) {
    return error 403;
}
```

#### 2. Input Sanitization
```php
filter_var($email, FILTER_VALIDATE_EMAIL)
filter_var($string, FILTER_SANITIZE_STRING)
```

#### 3. Email Header Injection Prevention
```php
// Detectar saltos de línea
if (preg_match('/[\r\n]/', $input)) {
    return error;
}
```

#### 4. POST-Only Endpoints
```php
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    return error 405;
}
```

### Mejoras Futuras

- [ ] Rate limiting en envío de emails
- [ ] Captcha (reCAPTCHA v3)
- [ ] SPF/DKIM/DMARC para emails
- [ ] Content Security Policy headers
- [ ] Subresource Integrity (SRI) para CDN

## Performance

### Optimizaciones Actuales

1. **Compresión:**
   - Minificación de CSS/JS (a implementar)
   - GZIP en servidor

2. **Caching:**
   - Browser caching (headers HTTP)
   - Service Workers (a implementar)

3. **Lazy Loading:**
   - A implementar para imágenes

4. **Code Splitting:**
   - Separación de plugins (a optimizar)

### Métricas Target

| Métrica | Target | Actual |
|---------|--------|--------|
| First Contentful Paint | < 1s | A medir |
| Largest Contentful Paint | < 2.5s | A medir |
| Cumulative Layout Shift | < 0.1 | A medir |
| Time to Interactive | < 3s | A medir |

### Plan de Optimización

```
Fase 1: Minificación
├─ CSS → 1 archivo (~50KB)
├─ JS → 2-3 archivos (~100KB)
└─ Imágenes → WebP + fallback

Fase 2: Lazy Loading
├─ Imágenes en galería
├─ Imágenes en hero
└─ Videos (si se agregan)

Fase 3: PWA
├─ Service Worker
├─ Offline support
└─ App manifest
```

## Integración Continua

### GitHub Actions (Planeado)

```yaml
on: [push, pull_request]

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm install
      - run: npm run lint
      - run: npm run lint:css

  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm install
      - run: npm run build

  deploy:
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm install
      - run: npm run build
      - run: npm run deploy
```

### Pre-commit Hooks

```bash
# Ejecutar antes de cada commit
✓ ESLint (JavaScript)
✓ Stylelint (CSS)
✓ File size check
✓ CHANGELOG update
```

## Mapeo de URLs

```
/index.html
  ├─ #home-section      → Hero
  ├─ #about             → Nuestro Hotel
  ├─ #service           → Camarotes
  ├─ #team              → Dobles
  ├─ #portfolio         → Eventos
  ├─ #blog              → Piscina
  └─ #contact           → Formulario

/galeria.html
  └─ Galería de fotos

/enviar_email.php
  └─ Endpoint de formulario (POST)
```

## Variables de Entorno (.env)

```bash
CONTACT_EMAIL=mercadeo.laaventura@gmail.com
CONTACT_FORM_ENABLED=true
GOOGLE_MAPS_API_KEY=your_key_here
SITE_URL=https://sionchezcarlos.github.io/Hotel-Aventura-Suite/
SITE_NAME=Hotel Aventura Suite
```

## Próximas Migraciones

### jQuery → Vanilla JavaScript
```
Estado: Planeado para v2.1.0

Librerías jQuery actuales:
├─ jQuery 2.1.3 (22KB)
├─ Slick Carousel → Swiper (10KB)
├─ Smooth Scroll
└─ Otros plugins

Plan:
1. Reemplazar Slick con Swiper
2. Implementar smooth scroll nativo
3. Reemplazar jQuery selectors
4. Eliminar jQuery de build
```

### Modernización del Stack
```
Estado: Considerado para v3.0.0

Opciones:
1. Vue.js + Vite
2. React + Next.js
3. SvelteKit
4. Astro

Criterios:
✓ Static generation
✓ SEO-friendly
✓ Performance
✓ DX (Developer Experience)
```

---

**Última actualización:** 2026-12-09
**Versión:** 2.0.0
**Mantener:** Carlos Sionchez
