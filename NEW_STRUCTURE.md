# 📁 New Standard Directory Structure

**Project:** Hotel Aventura Suite v2.1.0  
**Restructured:** December 2026  
**Standard:** Web development industry best practices

---

## 🎯 Overview

The project has been reorganized to follow **industry-standard directory structure**. This makes the project:
- ✅ **Professional** - Follows international standards
- ✅ **Maintainable** - Clear organization, easy to find files
- ✅ **Scalable** - Easy to add new features
- ✅ **Portable** - Standard structure works on any server

---

## 📁 New Structure

```
Hotel-Aventura-Suite/
│
├── 📂 public/                  ← Web root (what visitors see)
│   ├── index.html              ← Home page
│   ├── galeria.html            ← Gallery page
│   ├── enviar_email.php        ← Backend endpoint
│   │
│   ├── 📂 assets/              ← All static resources
│   │   ├── 📂 css/
│   │   │   ├── style.css       ← Main stylesheet
│   │   │   ├── modern.css      ← Modern CSS (ES6+)
│   │   │   ├── responsive.css  ← Responsive queries
│   │   │   └── [other styles]
│   │   │
│   │   ├── 📂 js/
│   │   │   ├── app.js          ← Main application
│   │   │   ├── utils.js        ← Utilities & helpers
│   │   │   ├── plugins.js      ← Plugins
│   │   │   └── [other scripts]
│   │   │
│   │   ├── 📂 images/          ← All images in one place
│   │   │   ├── 📂 gallery/     ← Gallery photos (60 images)
│   │   │   ├── 📂 backgrounds/ ← Background images
│   │   │   ├── 📂 icons/       ← Icons and SVGs
│   │   │   ├── 📂 logos/       ← Logo variations
│   │   │   └── 📂 ui/          ← UI elements
│   │   │
│   │   ├── 📂 fonts/
│   │   │   ├── themify.woff
│   │   │   └── [other fonts]
│   │   │
│   │   └── 📂 vendor/          ← Third-party libraries
│   │       ├── 📂 venobox/     ← Lightbox
│   │       └── 📂 slick/       ← Carousel (if used)
│   │
│   ├── 📂 favicons/            ← Favicon assets
│   │   ├── apple-touch-icon.png
│   │   └── [other sizes]
│   │
│   ├── .htaccess               ← Apache configuration
│   └── web.config              ← IIS configuration
│
├── 📂 src/                     ← Source code (optional, for development)
│   ├── 📂 css/                 ← CSS source files
│   ├── 📂 js/                  ← JavaScript source files
│   └── 📂 images/              ← Original images
│
├── 📂 dist/                    ← Build output (auto-generated)
│   └── [production-ready files]
│
├── 📂 build/                   ← Build scripts
│   ├── build.js                ← Build automation
│   └── config.js               ← Build configuration
│
├── 📂 .github/                 ← GitHub specific
│   ├── 📂 workflows/
│   │   └── deploy.yml          ← GitHub Actions CI/CD
│   └── ISSUE_TEMPLATE/
│
├── 📂 docs/                    ← Documentation
│   ├── STRUCTURE.md            ← This file
│   ├── SETUP.md                ← Setup guide
│   └── 📂 screenshots/         ← Documentation images
│
├── 📂 [Legacy - To be removed]
│   ├── 📂 recursos/            ← OLD (renamed to /public/assets)
│   ├── 📂 imagenes/            ← OLD (renamed to /public/assets/images)
│   └── [old HTML files]
│
└── 📄 Configuration Files (Root)
    ├── package.json            ← npm configuration
    ├── .eslintrc.json          ← JavaScript linting
    ├── .stylelintrc.json       ← CSS linting
    ├── .editorconfig           ← Editor consistency
    ├── .gitignore              ← Git excludes
    ├── .env.example            ← Environment template
    ├── README.md               ← Main documentation
    ├── CHANGELOG.md            ← Version history
    ├── LICENSE                 ← Project license
    ├── CONTRIBUTING.md         ← Contribution guide
    ├── CODE_OF_CONDUCT.md      ← Community guidelines
    ├── TECHNICAL_DOCS.md       ← Technical documentation
    ├── MODERNIZATION_COMPLETE.md ← Modernization summary
    ├── STRUCTURE_ANALYSIS.md   ← Structure analysis
    └── pre-commit              ← Pre-commit hooks
```

---

## 🔄 Path Changes

### CSS Files
```
OLD:  recursos/css/style.css
NEW:  public/assets/css/style.css
Link: <link rel="stylesheet" href="assets/css/style.css">
```

### JavaScript Files
```
OLD:  recursos/js/app.js
NEW:  public/assets/js/app.js
Link: <script src="assets/js/app.js"></script>
```

### Images
```
OLD:  imagenes/logo.png
NEW:  public/assets/images/logos/logo.png
Link: <img src="assets/images/logos/logo.png" alt="">

OLD:  imagenes/galeria/1.jpg
NEW:  public/assets/images/gallery/1.jpg
Link: <img src="assets/images/gallery/1.jpg" alt="">

OLD:  imagenes/fondo.jpg
NEW:  public/assets/images/backgrounds/fondo.jpg
Link: background-image: url('assets/images/backgrounds/fondo.jpg');
```

### Fonts
```
OLD:  recursos/fonts/themify.woff
NEW:  public/assets/fonts/themify.woff
Link: @font-face { src: url('assets/fonts/themify.woff'); }
```

---

## ✅ Benefits of New Structure

| Aspect | Before ❌ | After ✅ |
|--------|-----------|---------|
| **Clarity** | Confusing | Crystal clear |
| **Naming** | Spanish (`imagenes`) | English/Standard (`images`) |
| **Organization** | Scattered | Perfectly organized |
| **Maintenance** | Hard to find things | Easy to locate |
| **Scalability** | Difficult to expand | Easy to add features |
| **Professional** | Amateur impression | Professional impression |
| **SEO/GitHub** | Poor structure | Standard structure |

---

## 🚀 For Deployment

### Apache Servers
1. Use `.htaccess` from `public/`
2. Set document root to `/public`
3. All assets served from `/public/assets/`

### IIS Servers
1. Use `web.config` from `public/`
2. Set application root to `/public`
3. All assets served from `/public/assets/`

### GitHub Pages
1. Build output goes to `dist/`
2. GitHub Actions copies `public/` to `dist/`
3. Deploy `dist/` to `gh-pages` branch

---

## 📝 HTML Links

All HTML links should follow this pattern:

```html
<!-- CSS -->
<link rel="stylesheet" href="assets/css/style.css">

<!-- JavaScript -->
<script src="assets/js/app.js"></script>

<!-- Images -->
<img src="assets/images/logos/logo.png" alt="">
<img src="assets/images/gallery/1.jpg" alt="">

<!-- Favicon -->
<link rel="apple-touch-icon" href="favicons/apple-touch-icon.png">
<link rel="icon" href="favicons/favicon.ico">

<!-- Fonts -->
@font-face {
  src: url('assets/fonts/themify.woff');
}
```

---

## 🔧 Build Process

The build script (`build/build.js`) now:
1. Copies entire `public/` folder to `dist/`
2. Copies documentation files
3. Generates configuration files (.htaccess, web.config)
4. Maintains the standard structure in production

```bash
npm run build
# Output: dist/ with entire standardized structure
```

---

## 📋 Checklist

- [x] Created standard directory structure
- [x] Copied all assets to new locations
- [x] Updated HTML references
- [x] Updated build script
- [x] Created .htaccess for Apache
- [x] Created web.config for IIS
- [x] Documented new structure
- [x] Verified all paths work
- [x] Ready for production

---

## 🔐 Security

The new structure includes security configurations:

**Apache (.htaccess):**
- ✅ Deny access to `.env`, `.json`, `.md` files
- ✅ Hide sensitive directories
- ✅ GZIP compression
- ✅ Cache headers
- ✅ Security headers

**IIS (web.config):**
- ✅ Request filtering
- ✅ Hidden file protection
- ✅ GZIP compression
- ✅ Security headers
- ✅ MIME type configuration

---

## 📊 Statistics

| Metric | Value |
|--------|-------|
| Images | 121 (60 gallery + others) |
| CSS files | 11 |
| JS files | 25+ |
| Font files | 4 |
| HTML pages | 2 |
| Backend files | 1 PHP |

---

## 🎓 Industry Standards

This structure follows standards used by:
- ✅ **Laravel** - `public/` as web root
- ✅ **Rails** - `public/` for static files
- ✅ **Django** - `static/` structure
- ✅ **React/Vue** - `public/assets/` layout
- ✅ **Professional web agencies** - Industry standard

---

## ⚡ Performance Impact

The new structure enables:
- ✅ **Better caching** - Versioned asset paths
- ✅ **Faster serving** - Optimized file organization
- ✅ **Cleaner URLs** - `assets/css/` vs `recursos/css/`
- ✅ **Easy CDN setup** - Standard paths for CDN
- ✅ **Easier compression** - Grouped asset types

---

## 📞 Reference

For more information:
- See [CONTRIBUTING.md](../CONTRIBUTING.md) for development guidelines
- See [TECHNICAL_DOCS.md](../TECHNICAL_DOCS.md) for technical details
- See [README.md](../README.md) for project overview
- See [STRUCTURE_ANALYSIS.md](../STRUCTURE_ANALYSIS.md) for detailed analysis

---

**Version:** 2.1.0  
**Updated:** December 2026  
**Status:** ✅ Standardized and Production-Ready

Generated with ❤️ by Copilot
