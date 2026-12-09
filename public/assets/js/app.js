/**
 * Hotel Aventura Suite - Modern JavaScript Module v2.0.0
 * Replaces jQuery with Vanilla JavaScript ES6+
 */

class HotelApp {
  constructor() {
    this.mobileMenuOpen = false;
    this.isDesktop = window.innerWidth >= 768;
    this.init();
  }

  /**
   * Initialize the application
   */
  init() {
    this.setupEventListeners();
    this.setupNavigation();
    this.setupScroll();
    this.setupResponsive();
    this.setupAnimations();
    this.setupContactForm();
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    // Handle window resize
    window.addEventListener('resize', () => this.handleResize());

    // Handle keyboard navigation
    document.addEventListener('keydown', (e) => this.handleKeyboard(e));

    // Prevent zoom on double tap (mobile)
    let lastTouchEnd = 0;
    document.addEventListener(
      'touchend',
      (e) => {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
          e.preventDefault();
        }
        lastTouchEnd = now;
      },
      false
    );
  }

  /**
   * Setup navigation menu
   */
  setupNavigation() {
    const menuToggle = document.getElementById('trigger-overlay');
    const overlay = document.querySelector('.overlay');
    const overlayClose = document.querySelector('.overlay-close');
    const navLinks = document.querySelectorAll('.overlay a');

    if (menuToggle) {
      menuToggle.addEventListener('click', () => this.toggleMenu(overlay));
    }

    if (overlayClose) {
      overlayClose.addEventListener('click', () => this.closeMenu(overlay));
    }

    navLinks.forEach((link) => {
      link.addEventListener('click', () => this.closeMenu(overlay));
    });
  }

  /**
   * Toggle mobile menu
   */
  toggleMenu(overlay) {
    this.mobileMenuOpen ? this.closeMenu(overlay) : this.openMenu(overlay);
  }

  /**
   * Open mobile menu
   */
  openMenu(overlay) {
    this.mobileMenuOpen = true;
    overlay.classList.add('menu-open');
    document.body.style.overflow = 'hidden';
  }

  /**
   * Close mobile menu
   */
  closeMenu(overlay) {
    this.mobileMenuOpen = false;
    overlay.classList.remove('menu-open');
    document.body.style.overflow = '';
  }

  /**
   * Setup smooth scrolling
   */
  setupScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const target = document.getElementById(targetId);

        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });

          // Close menu if open
          const overlay = document.querySelector('.overlay');
          if (overlay && this.mobileMenuOpen) {
            this.closeMenu(overlay);
          }
        }
      });
    });
  }

  /**
   * Setup responsive behavior
   */
  setupResponsive() {
    this.isDesktop = window.innerWidth >= 768;
    this.updateResponsiveElements();
  }

  /**
   * Update elements based on viewport
   */
  updateResponsiveElements() {
    const sections = document.querySelectorAll('.cd-section');

    sections.forEach((section) => {
      if (this.isDesktop) {
        // Desktop: enable animations
        section.classList.add('animations-enabled');
      } else {
        // Mobile: disable complex animations
        section.classList.remove('animations-enabled');
      }
    });
  }

  /**
   * Setup scroll animations
   */
  setupAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('[data-animate]').forEach((el) => {
      observer.observe(el);
    });
  }

  /**
   * Setup contact form
   */
  setupContactForm() {
    const forms = document.querySelectorAll('form');
    forms.forEach((form) => {
      form.addEventListener('submit', (e) => this.handleFormSubmit(e));
    });
  }

  /**
   * Handle form submission
   */
  handleFormSubmit(e) {
    e.preventDefault();
    const form = e.target;

    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';

    // Get form data
    const formData = new FormData(form);

    // Send request
    fetch(form.getAttribute('action') || 'enviar_email.php', {
      method: 'POST',
      body: formData
    })
      .then((response) => response.json())
      .then((data) => {
        this.handleFormResponse(form, data, submitBtn, originalText);
      })
      .catch((error) => {
        this.showFormError(
          form,
          'Error al enviar. Por favor intenta de nuevo.',
          submitBtn,
          originalText
        );
        console.error('Form error:', error);
      });
  }

  /**
   * Handle form response
   */
  handleFormResponse(form, data, submitBtn, originalText) {
    if (data.status === 'success') {
      this.showFormSuccess(form, data.message, submitBtn, originalText);
      form.reset();
    } else {
      this.showFormError(form, data.message, submitBtn, originalText);
    }
  }

  /**
   * Show form success message
   */
  showFormSuccess(form, message, submitBtn, originalText) {
    this.showFormAlert(
      form,
      message || '¡Mensaje enviado correctamente!',
      'alert-success',
      submitBtn,
      originalText
    );
  }

  /**
   * Show form error message
   */
  showFormError(form, message, submitBtn, originalText) {
    this.showFormAlert(
      form,
      message || 'Error al enviar el mensaje.',
      'alert-error',
      submitBtn,
      originalText
    );
  }

  /**
   * Display form alert
   */
  showFormAlert(form, message, alertType, submitBtn, originalText) {
    // Remove existing alert
    const existing = form.querySelector('.form-alert');
    if (existing) {
      existing.remove();
    }

    // Create alert element
    const alert = document.createElement('div');
    alert.className = `alert form-alert ${alertType}`;
    alert.setAttribute('role', 'alert');
    alert.textContent = message;

    // Insert at top of form
    form.insertBefore(alert, form.firstChild);

    // Reset button
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;

    // Auto-remove alert after 5 seconds
    setTimeout(() => {
      alert.style.opacity = '0';
      alert.style.transition = 'opacity 0.3s ease-out';
      setTimeout(() => alert.remove(), 300);
    }, 5000);
  }

  /**
   * Handle keyboard events
   */
  handleKeyboard(e) {
    // ESC key to close menu
    if (e.key === 'Escape') {
      const overlay = document.querySelector('.overlay');
      if (overlay && this.mobileMenuOpen) {
        this.closeMenu(overlay);
      }
    }

    // Arrow keys for navigation
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      this.scrollToPrevious();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      this.scrollToNext();
    }
  }

  /**
   * Scroll to previous section
   */
  scrollToPrevious() {
    const sections = Array.from(document.querySelectorAll('.cd-section'));
    const current = sections.find((s) =>
      s.classList.contains('is-visible')
    );

    if (current && current.previousElementSibling) {
      current.previousElementSibling.scrollIntoView({
        behavior: 'smooth'
      });
    }
  }

  /**
   * Scroll to next section
   */
  scrollToNext() {
    const sections = Array.from(document.querySelectorAll('.cd-section'));
    const current = sections.find((s) =>
      s.classList.contains('is-visible')
    );

    if (current && current.nextElementSibling) {
      current.nextElementSibling.scrollIntoView({
        behavior: 'smooth'
      });
    }
  }

  /**
   * Handle window resize
   */
  handleResize() {
    const wasDesktop = this.isDesktop;
    this.isDesktop = window.innerWidth >= 768;

    if (wasDesktop !== this.isDesktop) {
      this.updateResponsiveElements();
    }
  }

  /**
   * Lazy load images
   */
  setupLazyLoading() {
    if (!('IntersectionObserver' in window)) {
      // Fallback: load all images immediately
      document.querySelectorAll('img[data-src]').forEach((img) => {
        img.src = img.dataset.src;
      });
      return;
    }

    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.add('loaded');
          imageObserver.unobserve(img);
        }
      });
    });

    document.querySelectorAll('img[data-src]').forEach((img) => {
      imageObserver.observe(img);
    });
  }

  /**
   * Throttle helper
   */
  static throttle(func, wait) {
    let timeout = null;
    return function executedFunction(...args) {
      const later = () => {
        timeout = null;
        func(...args);
      };
      if (!timeout) {
        timeout = setTimeout(later, wait);
      }
    };
  }

  /**
   * Debounce helper
   */
  static debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  }
}

/**
 * Initialize app when DOM is ready
 */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.hotelApp = new HotelApp();
  });
} else {
  window.hotelApp = new HotelApp();
}

/**
 * Export for modules
 */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = HotelApp;
}
