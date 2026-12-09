# Guía de Contribución

¡Gracias por tu interés en contribuir a Hotel Aventura Suite! 🎉

## Código de Conducta

Este proyecto y todos sus participantes están sujetos a nuestro Código de Conducta. Al participar, se espera que mantengas un ambiente respetuoso y profesional.

## ¿Cómo Puedo Contribuir?

### Reportar Bugs 🐛

Antes de crear un reporte de bug, por favor:
1. Revisa la lista de [Issues](https://github.com/sionchezcarlos/Hotel-Aventura-Suite/issues)
2. Verifica que el bug no haya sido reportado

Cuando reportes un bug, incluye:
- Una descripción clara y descriptiva
- Pasos específicos para reproducir el problema
- Comportamiento observado vs. comportamiento esperado
- Screenshots si es posible
- Tu entorno (navegador, sistema operativo, versión de Node.js)

**Ejemplo:**
```
Título: El menú no se abre en dispositivos móviles

Descripción:
En Safari iPhone 14, el menú overlay no se abre cuando se hace click en el botón hamburguesa.

Pasos para reproducir:
1. Abrir sitio en Safari iPhone
2. Hacer click en botón menú (esquina superior izquierda)
3. El menú no aparece

Esperado: El menú debe deslizarse desde la izquierda
Actual: Nada sucede
```

### Sugerir Mejoras 💡

Las sugerencias de mejora son siempre bienvenidas. Para sugerir una mejora:

1. Usa un título claro y descriptivo
2. Proporciona una descripción detallada de la mejora sugerida
3. Incluye ejemplos prácticos
4. Explica por qué sería útil

### Pull Requests 🔀

1. **Fork el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/Hotel-Aventura-Suite.git
   cd Hotel-Aventura-Suite
   ```

2. **Crea una rama para tu feature**
   ```bash
   git checkout -b feature/nombre-descriptivo
   # o para bugfixes
   git checkout -b bugfix/nombre-bug
   ```

3. **Instala dependencias**
   ```bash
   npm install
   ```

4. **Realiza tus cambios**
   - Sigue las convenciones de código del proyecto
   - Mantén commits pequeños y descriptivos
   - Ejecuta linters antes de hacer commit:
     ```bash
     npm run lint
     npm run lint:css
     ```

5. **Prueba localmente**
   ```bash
   npm start
   # Abre http://localhost:8000
   ```

6. **Commit tus cambios**
   ```bash
   git commit -m "feat: descripción breve de los cambios"
   # o
   git commit -m "fix: descripción breve del fix"
   ```

   **Convención de mensajes de commit:**
   - `feat:` Nueva característica
   - `fix:` Corrección de bug
   - `docs:` Cambios de documentación
   - `style:` Cambios de formato (sin afectar funcionalidad)
   - `refactor:` Reorganización de código
   - `perf:` Mejoras de rendimiento
   - `test:` Adición o cambios de tests

7. **Push a tu rama**
   ```bash
   git push origin feature/nombre-descriptivo
   ```

8. **Abre un Pull Request**
   - Proporciona una descripción clara de los cambios
   - Incluye referencias a issues relacionados (#123)
   - Adjunta screenshots si hay cambios visuales

## Estándares de Código

### JavaScript
- Usa ESLint (configuración incluida)
- 2 espacios para indentación
- Variables con `const` preferentemente, `let` si es necesario
- Evita `var`
- Usa nombres descriptivos para variables y funciones
- Comenta el código complejo

### CSS
- Usa Stylelint (configuración incluida)
- 2 espacios para indentación
- Preferir clases sobre IDs para estilos
- Usar nomenclatura BEM cuando sea posible
- Agrupar propiedades relacionadas

### HTML
- Semántica HTML5 correcta
- Atributos alt en todas las imágenes
- Uso de aria-labels para accesibilidad
- Indentación consistente

### PHP
- 4 espacios para indentación
- Validación y sanitización de entrada
- Uso de prepared statements (si se implementa BD)
- Manejo adecuado de errores

## Convenciones del Proyecto

### Estructura de Archivos
```
proyecto/
├── index.html              # Página principal
├── galeria.html            # Página de galería
├── enviar_email.php        # Backend del formulario
├── package.json            # Dependencias
└── recursos/
    ├── css/               # Estilos
    ├── js/                # Scripts
    ├── fonts/             # Fuentes
    └── img/               # Imágenes
```

### Nombres de Branches
- `feature/nombre-caracteristica` - Nuevas características
- `bugfix/descripcion-bug` - Correcciones de bugs
- `docs/tema` - Cambios de documentación
- `refactor/descripcion` - Refactorización

## Proceso de Revisión

1. Los cambios serán revisados por los mantenedores
2. Se pueden solicitar cambios antes de mergear
3. Una vez aprobado, tu PR será merged
4. Tu contribución será reconocida en el CHANGELOG

## Desarrollo Local

### Requerimientos
- Node.js 16+
- npm 8+
- PHP 7.4+ (para testing del formulario)

### Setup
```bash
# Clonar repositorio
git clone https://github.com/sionchezcarlos/Hotel-Aventura-Suite.git
cd Hotel-Aventura-Suite

# Instalar dependencias
npm install

# Iniciar servidor local
npm start

# En otra terminal: ejecutar linters
npm run lint
npm run lint:css
```

### Comandos Útiles
```bash
npm start          # Inicia servidor PHP en localhost:8000
npm run build      # Construir para producción
npm run lint       # Lint JavaScript
npm run lint:css   # Lint CSS
npm run lint -- --fix    # Arreglar automáticamente JS
npm run lint:css -- --fix # Arreglar automáticamente CSS
```

## Documentación

- Actualiza el README.md si cambias funcionalidad
- Documenta funciones nuevas con JSDoc
- Incluye ejemplos de uso para features nuevas
- Actualiza este archivo si cambias el proceso

## Licencia

Al contribuir, aceptas que tus contribuciones estarán bajo la licencia CC-BY-NC-4.0 del proyecto.

## Preguntas o Necesitas Ayuda?

- Abre un [Issue](https://github.com/sionchezcarlos/Hotel-Aventura-Suite/issues)
- Revisa la [Wiki](https://github.com/sionchezcarlos/Hotel-Aventura-Suite/wiki)
- Contacta a: mercadeo.laaventura@gmail.com

---

¡Gracias por contribuir! 🚀
