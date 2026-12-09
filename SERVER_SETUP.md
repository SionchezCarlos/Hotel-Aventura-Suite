# 🚀 Server Setup & Configuration

## Problema Resuelto - Forbidden Error

**Causa:** El servidor estaba configurado para servir desde la raíz del proyecto en lugar de desde `/public`.

## ✅ Soluciones Implementadas

### 1. **package.json - npm start corregido**
```json
"start": "php -S localhost:8000 -t public"
```
- `-t public`: Sirve el contenido desde la carpeta `/public`
- Ahora `http://localhost:8000` apunta al `/public` 

### 2. **.htaccess - Configuración permisiva**
- Removida la restricción `Require all denied` que bloqueaba el acceso
- Agregado `Require all granted` a nivel de directorio
- Configuración correcta de rewrite rules
- Protección de archivos sensibles (.env, .json, .md)

### 3. **Rutas de scripts actualizadas**
```json
"lint": "eslint public/assets/js --fix",
"lint:css": "stylelint public/assets/css --fix"
```
- Ahora apuntan a `/public/assets/` en lugar de `/recursos/`

---

## 🏃 Cómo Usar

### Iniciar el servidor
```bash
npm start
```

Luego accede a: **http://localhost:8000**

### Detener el servidor
Presiona `Ctrl+C` en la terminal

---

## 📂 Estructura de Servicio

```
http://localhost:8000/                    ← index.html (/public/index.html)
http://localhost:8000/galeria.html        ← /public/galeria.html
http://localhost:8000/assets/css/         ← /public/assets/css/
http://localhost:8000/assets/js/          ← /public/assets/js/
http://localhost:8000/assets/images/      ← /public/assets/images/
http://localhost:8000/favicons/           ← /public/favicons/
```

---

## ✅ Validación

El servidor está funcionando correctamente:
- ✅ http://localhost:8000 → HTTP 200 ✓
- ✅ http://localhost:8000/index.html → HTTP 200 ✓
- ✅ http://localhost:8000/galeria.html → HTTP 200 ✓
- ✅ http://localhost:8000/assets/css/style.css → HTTP 200 ✓

---

## 🔒 Seguridad

Los siguientes archivos están protegidos (devuelven 403):
- Archivos comenzando con `.` (`.env`, `.git`, etc.)
- Archivos de configuración (`.json`, `.md`, `.lock`, `.yml`, `.yaml`, `.config`)
- Esto protege información sensible en producción

---

## 🌐 Para Producción (Apache)

### Formulario de contacto

El endpoint `public/enviar_email.php` requiere un servidor que ejecute PHP. GitHub Pages solo sirve archivos estáticos, así que el formulario no puede enviar correo desde el despliegue actual de GitHub Pages. Para probarlo, usa FlyEnv con el sitio local o el servidor PHP local.

En FlyEnv, inicia Mailpit en su pestaña de servicio. El proyecto ya trae los valores locales de Mailpit en `.env.example`; copia ese archivo como `.env` en la raíz del proyecto. Mailpit captura el correo y lo muestra en `http://127.0.0.1:8025`, sin entregarlo a ninguna bandeja real.

Mailpit escucha por defecto en `127.0.0.1:1025` para SMTP y su bandeja web usa el puerto `8025`. FlyEnv no conecta automáticamente Mailpit con los proyectos, así que el formulario apunta a esos valores mediante `.env`.

Para producción, configura un relay SMTP del proveedor de correo como variables de entorno del servidor (no guardes contraseñas en el repositorio):

```text
CONTACT_EMAIL=sionchezcarlos@gmail.com
CONTACT_FROM_EMAIL=cuenta-remitente-autorizada@tu-dominio.example
SMTP_HOST=servidor-smtp-del-proveedor
SMTP_PORT=587
SMTP_ENCRYPTION=tls
SMTP_USERNAME=cuenta-remitente-autorizada@tu-dominio.example
SMTP_PASSWORD=contraseña-de-aplicación-del-proveedor
```

El remitente debe estar autorizado por el proveedor SMTP. Usa una contraseña de aplicación o credenciales SMTP, no la contraseña normal del correo. Si no defines `SMTP_HOST`, PHP intentará usar `mail()` y el servicio de correo configurado en el servidor.

En un servidor Apache real:

1. **Virtual Host apunta a `/public`:**
   ```apache
   <VirtualHost *:80>
       ServerName hotel-aventura.com
       DocumentRoot /var/www/html/Hotel-Aventura-Suite/public
   </VirtualHost>
   ```

2. **El .htaccess se aplica automáticamente** desde `/public/.htaccess`

3. **Reescrituras y compresión funcionan:**
   - Compresión gzip para CSS/JS
   - Cache headers para assets
   - Security headers
   - Rewrite rules para PHP

---

## 🐛 Troubleshooting

### "Forbidden" error
- ✅ Resuelto actualizando `-t public` en package.json
- ✅ Resuelto removiendo restricciones en .htaccess

### Assets no cargan
- Verificar que `/public/assets/` existe
- Verificar URL en HTML es relativa: `assets/css/style.css` (sin `/`)

### Favicon no aparece
- Verificar que `/public/favicons/` existe
- Verificar referencias en HTML: `<link rel="icon" href="favicons/favicon.ico">`

### 404 en galeria.html
- Verificar que `/public/galeria.html` existe
- Acceder a: http://localhost:8000/galeria.html (no /public/galeria.html)

---

## 📋 Comandos Útiles

```bash
# Iniciar servidor
npm start

# Build para producción
npm run build

# Lint JavaScript
npm run lint

# Lint CSS
npm run lint:css

# Deploy a GitHub Pages
npm run deploy
```

---

## 🎯 Próximos Pasos

1. ✅ Acceder a http://localhost:8000
2. ✅ Verificar que index.html carga correctamente
3. ✅ Verificar que galeria.html funciona
4. ✅ Verificar que los assets (CSS, JS, imágenes) cargan
5. ✅ Verificar que los favicons aparecen en el navegador
6. Realizar cambios según sea necesario
7. `npm run build` para generar /dist
8. Commit y push a GitHub

---

*Configuración actualizada: 2026-12-09*
