# Hotel Aventura Suite – Website

> A modern, responsive website for **Hotel Aventura Suite**, a cruise-ship-themed hotel located in Tucacas, Falcón, Venezuela.
>
> **[🌐 Live Demo](https://sionchezcarlos.github.io/Hotel-Aventura-Suite/)** | **[📸 Screenshot](docs/screenshot-desktop.png)**

![Hotel Aventura Suite - Homepage](docs/screenshot-desktop.png)

## ✨ Features

- 🎨 **Full-screen hero slider** with booking call-to-action
- 🏨 **Hotel showcase** sections covering services, cabins, and facilities
  - Adult and children pools
  - Private parking
  - Restaurant and bar
  - Conference rooms
  - 24-hour security
- 🖼️ **Photo gallery** with VenoBox lightbox
- 📍 **Location map** with Google Maps integration
- 💌 **Contact form** with secure PHP backend
- 📱 **Fully responsive** design for mobile, tablet, and desktop
- ⚡ **Optimized performance** with lazy loading and minified assets

## 🛠️ Tech Stack

**Frontend:**
- HTML5
- CSS3 (SCSS)
- Vanilla JavaScript (transitioning from jQuery)
- Swiper (carousel)
- Smooth Scroll

**Backend:**
- PHP 7.4+
- Form validation & security

**Build Tools:**
- Node.js & npm
- ESLint
- Stylelint

## 📋 Project Structure

**Standard Industry Structure** (v2.1.0+)

```
Hotel-Aventura-Suite/
│
├── 📂 public/              # Web root (what browsers see)
│   ├── index.html          # Main page
│   ├── galeria.html        # Gallery page
│   ├── enviar_email.php    # Contact form backend
│   │
│   ├── 📂 assets/
│   │   ├── css/            # Stylesheets
│   │   │   ├── style.css
│   │   │   ├── modern.css
│   │   │   ├── responsive.css
│   │   │   └── ...
│   │   ├── js/             # JavaScript
│   │   │   ├── app.js
│   │   │   ├── utils.js
│   │   │   ├── plugins.js
│   │   │   └── ...
│   │   ├── images/         # Images (organized)
│   │   │   ├── gallery/    # 60+ gallery photos
│   │   │   ├── backgrounds/
│   │   │   ├── icons/
│   │   │   ├── logos/
│   │   │   └── ui/
│   │   ├── fonts/          # Font files
│   │   └── vendor/         # Third-party libraries
│   │
│   ├── favicons/           # Favicon assets
│   ├── .htaccess           # Apache config
│   └── web.config          # IIS config
│
├── 📂 src/                 # Source files (optional)
├── 📂 dist/                # Build output
├── 📂 build/               # Build scripts
├── 📂 .github/             # GitHub workflows
├── 📂 docs/                # Documentation
│
└── 📄 Config Files (Root)
    ├── package.json
    ├── .eslintrc.json
    ├── .stylelintrc.json
    ├── .editorconfig
    ├── .gitignore
    ├── .env.example
    ├── README.md
    └── [other docs]
```

**Key Improvements (v2.1.0):**
- ✅ **Standard structure** - `public/assets/` follows industry practices
- ✅ **Clear organization** - Images in `assets/images/` with categories
- ✅ **Professional paths** - `assets/css/` instead of `recursos/css/`
- ✅ **Easy maintenance** - Logical folder hierarchy
- ✅ **Better deployment** - `public/` as web root (Laravel/Rails standard)

For detailed structure info, see [NEW_STRUCTURE.md](NEW_STRUCTURE.md)

## 🚀 Getting Started

### Prerequisites

- **Node.js** 16+ and **npm** 8+
- **PHP** 7.4+ (for local testing of contact form)
- Modern web browser
- Git

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/sionchezcarlos/Hotel-Aventura-Suite.git
   cd Hotel-Aventura-Suite
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```
   The site will be available at `http://localhost:8000`

5. **Build for production:**
   ```bash
   npm run build
   ```

## 📝 Usage

### Starting Local PHP Server

For testing the contact form locally:

```bash
npm start
# or manually
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

### Building for Production

```bash
npm run build
```

This will:
- Minify CSS and JavaScript
- Optimize images
- Generate production-ready files in the `dist/` folder

### Code Quality

```bash
# Lint JavaScript
npm run lint

# Lint CSS
npm run lint:css

# Fix issues automatically
npm run lint -- --fix
npm run lint:css -- --fix
```

## 🔒 Security

This project follows security best practices:

✅ **Email Form Security:**
- CSRF token validation
- Input sanitization and validation
- Email header injection prevention
- Rate limiting ready
- POST-only endpoint
- Proper error handling

✅ **Code Security:**
- No hardcoded credentials (uses `.env`)
- HTTPS recommended for production
- Secure headers configuration

**To enable HTTPS locally:**
```bash
php -S localhost:8443 --ssl-crt=cert.pem --ssl-key=key.pem
```

## 🌍 Deployment

### GitHub Pages

Deploy automatically with GitHub Actions:

```bash
npm run deploy
```

Or manually:

1. Build the project: `npm run build`
2. Push to `gh-pages` branch: `git push origin gh-pages`
3. Enable GitHub Pages in repository settings

### Traditional Server

1. Upload files via FTP/SFTP to your server
2. Ensure PHP is enabled
3. Create `.env` file with proper configuration
4. Set appropriate file permissions

## ♿ Accessibility (a11y)

This site is designed to be accessible:

- ✅ Semantic HTML5 structure
- ✅ ARIA labels and landmarks
- ✅ Keyboard navigation support
- ✅ Color contrast compliance (WCAG AA)
- ✅ Alt text on all images
- ✅ Screen reader friendly

**Testing accessibility:**
- Use [axe DevTools](https://www.deque.com/axe/devtools/)
- Test with keyboard navigation (Tab key)
- Use screen readers (NVDA, JAWS)

## 📊 SEO

The site includes SEO optimizations:

- Semantic HTML structure
- Descriptive meta tags
- Open Graph tags for social sharing
- Structured data (JSON-LD)
- Mobile-friendly design
- Fast loading times

## 🐛 Known Issues & TODO

- [ ] Replace remaining jQuery dependencies with Vanilla JS
- [ ] Add CI/CD pipeline with GitHub Actions
- [ ] Implement Progressive Web App (PWA)
- [ ] Add multi-language support (ES/EN)
- [ ] Create admin panel for managing content
- [ ] Add booking system integration
- [ ] Implement newsletter subscription

## 📸 Screenshots

### Desktop View
![Desktop Screenshot](docs/screenshot-desktop.png)

### Mobile View
*(Add mobile screenshot here)*

## 📄 License

This project is licensed under the **Creative Commons Attribution-NonCommercial 4.0 License** (CC BY-NC 4.0).

This means you can:
- ✅ View, download, and use the code for educational purposes
- ✅ Modify and adapt the code
- ✅ Share the code with attribution

You cannot:
- ❌ Use this code for commercial purposes
- ❌ Remove attribution

> **Note:** Logos, brand names, and photographs belong to Hotel Aventura Suite and are shown here for portfolio purposes only.

For more details, see [LICENSE](LICENSE) or visit [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).

## 👨‍💻 Author

**Carlos Sionchez**
- GitHub: [@sionchezcarlos](https://github.com/sionchezcarlos)
- Portfolio: [sionchezcarlos.github.io](https://sionchezcarlos.github.io)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please ensure your code follows the project's linting rules:
```bash
npm run lint
npm run lint:css
```

## 📞 Support

For issues, questions, or suggestions:

1. Open an [Issue](https://github.com/sionchezcarlos/Hotel-Aventura-Suite/issues)
2. Contact: mercadeo.laaventura@gmail.com
3. Check the [Wiki](https://github.com/sionchezcarlos/Hotel-Aventura-Suite/wiki)

## 🎯 Roadmap

- [x] Initial project setup
- [x] Security hardening
- [ ] Modernize JavaScript (jQuery → Vanilla JS)
- [ ] Implement PWA
- [ ] Add booking system
- [ ] Multi-language support
- [ ] Admin dashboard
- [ ] SEO enhancements
- [ ] Performance optimizations
- [ ] Mobile app (React Native)

## 📚 Resources & Documentation

- [HTML5 Best Practices](https://www.w3.org/TR/html5/)
- [CSS3 Guide](https://www.w3schools.com/css/)
- [JavaScript Standards](https://tc39.es/)
- [Web Accessibility (WCAG)](https://www.w3.org/WAI/)
- [PHP Security](https://www.php.net/manual/en/security.php)

## 📈 Version History

**v2.0.0** (Current)
- Security hardening
- Modernized build system
- Improved documentation
- Code cleanup and optimization

**v1.0.0** (2017)
- Initial release by Bits&Pixels

---

<div align="center">

**Made with ❤️ for Hotel Aventura Suite**

[⬆ Back to Top](#hotel-aventura-suite--website)

</div>

