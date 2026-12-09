# 🧹 Cleanup Analysis - Project Modernization Phase 4

**Project:** Hotel Aventura Suite v2.1.0  
**Date:** December 9, 2026  
**Goal:** Remove legacy template artifacts and unused files  

---

## 📋 Analysis of Root Directory

### Current State in Root `/`
```
apple-touch-icon-114x114.png    ← Should be in /public/favicons/
apple-touch-icon-72x72.png      ← Should be in /public/favicons/
apple-touch-icon.png            ← Should be in /public/favicons/
ico.png                         ← Should be in /public/favicons/

index.html                      ← DUPLICATE (also in /public/)
galeria.html                    ← DUPLICATE (also in /public/)
enviar_email.php                ← DUPLICATE (also in /public/)

[Documentation & Config files]   ← These are OK
```

---

## 🎯 3 Cleanup Tasks

### TASK 1: Remove Legacy Template Artifacts

#### Problem
The project started with an HTML/CSS template. Need to remove all old template code.

#### What to Remove
- ❌ `index.html` - OLD (keep `/public/index.html`)
- ❌ `galeria.html` - OLD (keep `/public/galeria.html`)
- ❌ `enviar_email.php` - OLD (keep `/public/enviar_email.php`)
- ❌ `recursos/` folder - OLD (all moved to `/public/assets/`)
- ❌ `imagenes/` folder - OLD (all moved to `/public/assets/images/`)
- ❌ `/docs/screenshot-desktop.png` - Maybe keep if needed for README

#### These are Safe to Delete
✅ Old files in root (duplicates exist in `/public/`)
✅ `recursos/` folder (everything moved)
✅ `imagenes/` folder (everything moved)

---

### TASK 2: Where Should apple-touch-icon Go?

#### Current Setup ❌
```
/apple-touch-icon-114x114.png
/apple-touch-icon-72x72.png
/apple-touch-icon.png
/ico.png
```

#### Correct Setup ✅

**Option A: In `/public/favicons/` (RECOMMENDED)**
```
/public/favicons/
├── apple-touch-icon.png
├── apple-touch-icon-72x72.png
├── apple-touch-icon-114x114.png
├── favicon.ico
└── [other favicon variants]
```

**HTML Reference:**
```html
<link rel="apple-touch-icon" href="favicons/apple-touch-icon.png">
<link rel="apple-touch-icon-precomposed" sizes="114x114" href="favicons/apple-touch-icon-114x114.png">
<link rel="apple-touch-icon-precomposed" sizes="72x72" href="favicons/apple-touch-icon-72x72.png">
<link rel="icon" href="favicons/favicon.ico">
```

**Why `/public/favicons/` is better:**
- ✅ All public assets in one place
- ✅ Clear organization
- ✅ Works with all servers
- ✅ Professional structure
- ✅ Easy to manage all favicon variants

**Option B: Keep in Root**
- ❌ Mixes HTML with static assets
- ❌ Clutters root directory
- ❌ Not following standard structure

---

### TASK 3: Unused/Outdated Files to Delete

#### In `/recursos/` (OLD - ALL TO DELETE)
```
recursos/css/ie7/              ← IE7 support (2009-2011) - OBSOLETE
recursos/css/style.css         ← Old CSS (replaced by modern.css)
recursos/css/menu.css          ← Old CSS (merged into modern.css)
recursos/css/headlines.css     ← Old CSS (merged into modern.css)
recursos/css/retina.css        ← Old CSS (Retina no longer needed)
recursos/css/responsive.css    ← Old CSS (replaced by modern approach)
recursos/css/animsition.min.css ← Old plugin (replaced by CSS animations)
recursos/css/slick.css         ← Old carousel (maybe replace)
recursos/css/venobox.css       ← Old lightbox (maybe replace)

recursos/js/jquery-2.1.3.min.js       ← jQuery 2013 (REPLACED by Vanilla JS)
recursos/js/jquery-2.1.0.min.map      ← jQuery map file (not used)
recursos/js/main.js                    ← Old JavaScript
recursos/js/functions.js               ← Old functions
recursos/js/plugins.js                 ← Old plugins
recursos/js/classie.js                 ← Old library
recursos/js/counterup.js               ← Old plugin
recursos/js/item-filter.js             ← Old plugin
recursos/js/piechart.js                ← Old plugin
recursos/js/gmap3.js                   ← Old Google Maps library
recursos/js/snap.svg-min.js            ← Old SVG library
recursos/js/social-buttons.js          ← Old plugin
recursos/js/bpHS.min.js                ← Old plugin
recursos/js/modernizr-2.8.3.min.js     ← Old (modernizr)
recursos/js/select.min.js              ← Old plugin
recursos/js/venobox.min.js             ← Old lightbox (replaced)
recursos/js/slick.min.js               ← Old carousel (maybe replace)
recursos/js/smooth-scroll.js           ← Old smooth scroll
recursos/js/jquery.raty.min.js         ← jQuery plugin (old)
recursos/js/jquery.responsiveTabs.min.js ← jQuery plugin (old)
```

#### In `/imagenes/` (OLD - ALL MOVED TO /public/assets/images/)
```
imagenes/venobox/              ← Old lightbox library assets (REPLACED)
imagenes/[all other images]    ← All moved to /public/assets/images/
```

#### In Root Directory
```
index.html                     ← OLD (new one in /public/)
galeria.html                   ← OLD (new one in /public/)
enviar_email.php               ← OLD (new one in /public/)
apple-touch-icon-*.png        ← Should move to /public/favicons/
ico.png                        ← Should move to /public/favicons/
```

---

## ✨ Cleanup Plan

### PHASE 1: Move Favicon Assets
1. Copy apple-touch-icon files to `/public/favicons/`
2. Copy ico.png to `/public/favicons/`
3. Update HTML references in `/public/*.html`

### PHASE 2: Clean Root Directory
1. Delete `index.html` (old - in `/public/index.html`)
2. Delete `galeria.html` (old - in `/public/galeria.html`)
3. Delete `enviar_email.php` (old - in `/public/enviar_email.php`)
4. Delete apple-touch-icon-*.png from root
5. Delete ico.png from root

### PHASE 3: Remove Legacy Folders
1. Delete `/recursos/` (all moved to `/public/assets/`)
2. Delete `/imagenes/` (all moved to `/public/assets/images/`)
3. Delete `/docs/` (not needed - use `/docs/` in root if needed)

---

## 🎯 Final Root Structure After Cleanup

```
Hotel-Aventura-Suite/
│
├── 📂 public/              ← All web content
│   ├── assets/             ← All resources
│   ├── favicons/           ← ALL favicon assets (moved from root)
│   └── [HTML + PHP files]
│
├── 📂 src/                 ← Source files (optional)
├── 📂 dist/                ← Build output
├── 📂 build/               ← Build scripts
├── 📂 .github/             ← GitHub workflows
│
└── 📄 Config Files ONLY
    ├── package.json
    ├── .eslintrc.json
    ├── .stylelintrc.json
    ├── .editorconfig
    ├── .gitignore
    ├── .env.example
    ├── pre-commit
    │
    ├── README.md           ← Main documentation
    ├── CHANGELOG.md
    ├── LICENSE
    ├── CONTRIBUTING.md
    ├── CODE_OF_CONDUCT.md
    ├── TECHNICAL_DOCS.md
    │
    └── [Modernization docs]
        ├── MODERNIZATION_COMPLETE.md
        ├── NEW_STRUCTURE.md
        ├── RESTRUCTURING_COMPLETE.md
        ├── STRUCTURE_ANALYSIS.md
        └── VALIDATION_CHECKLIST.md
```

---

## 📊 Files to Delete Summary

### TO DELETE (170+ files from old structure)

**Root Directory:**
- ❌ index.html (1 file)
- ❌ galeria.html (1 file)
- ❌ enviar_email.php (1 file)
- ❌ apple-touch-icon-114x114.png (1 file)
- ❌ apple-touch-icon-72x72.png (1 file)
- ❌ apple-touch-icon.png (1 file)
- ❌ ico.png (1 file)

**Folders:**
- ❌ `/recursos/` - Entire folder (25+ files)
  - Old CSS files (10+)
  - Old JS files (15+)
  
- ❌ `/imagenes/` - Entire folder (110+ files, but keep structure copies already in `/public/assets/images/`)
  - Old galeria/ (60 files - already in `/public/assets/images/gallery/`)
  - Old venobox/ (10+ files - replace with modern lightbox)
  - Other images (50+ files - already categorized in `/public/assets/images/`)

**Result:**
- **Total deletions:** ~125 old files
- **New project:** ~190 files (clean, modern, organized)

---

## ✅ Verification After Cleanup

After cleanup, root should ONLY have:
- ✅ Configuration files (package.json, .eslintrc.json, etc.)
- ✅ Documentation files (README.md, LICENSE, CHANGELOG.md, etc.)
- ✅ Hidden files (.git, .gitignore, .env.example, etc.)
- ✅ Hidden folders (.github, .husky, etc.)
- ✅ `/public/` folder (the actual web project)
- ✅ `/build/` folder (build scripts)
- ✅ `/dist/` folder (build output)
- ✅ `/src/` folder (optional source)

**NO HTML, CSS, JS, or IMAGE files in root!**

---

## 🚨 Important Notes

### Before You Delete

**CHECK THIS:**
1. All files copied to `/public/assets/` ✓
2. All HTML references updated ✓
3. Build script uses new structure ✓
4. `npm start` and `npm build` work correctly

### Keep in Root

**DO NOT DELETE:**
- ✅ `.git/` - Version control
- ✅ `.github/` - GitHub workflows
- ✅ `.gitignore` - Git config
- ✅ `.env.example` - Environment template
- ✅ `package.json` - npm config
- ✅ `README.md` - Main documentation
- ✅ `LICENSE` - Project license
- ✅ All `*.md` documentation files
- ✅ `.eslintrc.json`, `.stylelintrc.json` - Linting
- ✅ `.editorconfig` - Editor config

### Safe to Delete

- ❌ Any `.html` file in root (duplicates in `/public/`)
- ❌ Any `.php` file in root (duplicates in `/public/`)
- ❌ Any `.css` file in root (all in `/public/assets/css/`)
- ❌ Any `.js` file in root (all in `/public/assets/js/`)
- ❌ Any image files in root (all in `/public/assets/` or `/public/favicons/`)
- ❌ `/recursos/` folder (old, all moved)
- ❌ `/imagenes/` folder (old, all moved)

---

## 🎯 Recommended Order

1. **First:** Move favicon files to `/public/favicons/`
2. **Second:** Update HTML references for favicons
3. **Third:** Delete root HTML/PHP/image files
4. **Fourth:** Delete `/recursos/` folder
5. **Fifth:** Delete `/imagenes/` folder
6. **Finally:** Test everything works

---

Generated with ❤️ by Copilot
