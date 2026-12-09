/**
 * CSRF Token Manager
 * Handles CSRF token generation and validation for secure forms
 */

const CSRFToken = {
  tokenName: 'csrf_token',
  tokenCookieName: 'csrf_token',

  /**
   * Initialize CSRF token and inject into forms
   */
  init() {
    this.injectTokenIntoForms();
    this.setupAjaxHeaders();
  },

  /**
   * Inject CSRF token into all forms
   */
  injectTokenIntoForms() {
    const forms = document.querySelectorAll('form');
    const token = this.getToken();

    forms.forEach((form) => {
      const tokenInput = document.createElement('input');
      tokenInput.type = 'hidden';
      tokenInput.name = this.tokenName;
      tokenInput.value = token;
      form.insertBefore(tokenInput, form.firstChild);
    });
  },

  /**
   * Get CSRF token from cookie or meta tag
   */
  getToken() {
    return this.getCookie(this.tokenCookieName) || this.getMetaTag('csrf-token');
  },

  /**
   * Get cookie by name
   */
  getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) {
      return parts.pop().split(';').shift();
    }
    return null;
  },

  /**
   * Get meta tag content by name
   */
  getMetaTag(name) {
    const tag = document.querySelector(`meta[name="${name}"]`);
    return tag ? tag.getAttribute('content') : null;
  },

  /**
   * Setup CSRF token for AJAX requests
   */
  setupAjaxHeaders() {
    const token = this.getToken();
    if (window.jQuery) {
      jQuery.ajaxSetup({
        beforeSend: (xhr) => {
          xhr.setRequestHeader('X-CSRF-Token', token);
        }
      });
    }
  }
};

/**
 * Form Utilities
 * Handle form submission and validation
 */

const FormUtils = {
  /**
   * Submit form via AJAX
   */
  submitFormAjax(formSelector, options = {}) {
    const form = document.querySelector(formSelector);
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = new FormData(form);
      const url = form.getAttribute('action') || form.dataset.url;

      if (!url) {
        console.error('Form action URL not specified');
        return;
      }

      this.showLoading(form);

      fetch(url, {
        method: 'POST',
        body: formData,
        headers: {
          'X-CSRF-Token': CSRFToken.getToken()
        }
      })
        .then((response) => response.json())
        .then((data) => {
          this.hideLoading(form);

          if (data.status === 'success') {
            if (options.onSuccess) {
              options.onSuccess(data);
            }
            this.showSuccess(form, data.message);
            form.reset();
          } else {
            if (options.onError) {
              options.onError(data);
            }
            this.showError(form, data.message);
          }
        })
        .catch((error) => {
          this.hideLoading(form);
          this.showError(form, 'An error occurred. Please try again.');
          console.error('Form submission error:', error);
        });
    });
  },

  /**
   * Show loading state
   */
  showLoading(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.dataset.originalText = submitBtn.textContent;
      submitBtn.textContent = 'Enviando...';
    }
  },

  /**
   * Hide loading state
   */
  hideLoading(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = submitBtn.dataset.originalText || 'Enviar';
    }
  },

  /**
   * Show success message
   */
  showSuccess(form, message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'form-alert alert alert-success';
    alertDiv.setAttribute('role', 'alert');
    alertDiv.textContent = message || 'Mensaje enviado correctamente!';

    this.showAlert(form, alertDiv);
  },

  /**
   * Show error message
   */
  showError(form, message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'form-alert alert alert-error';
    alertDiv.setAttribute('role', 'alert');
    alertDiv.textContent = message || 'Error al enviar el mensaje.';

    this.showAlert(form, alertDiv);
  },

  /**
   * Display alert message
   */
  showAlert(form, alertDiv) {
    const existingAlert = form.querySelector('.form-alert');
    if (existingAlert) {
      existingAlert.remove();
    }

    form.insertBefore(alertDiv, form.firstChild);

    setTimeout(() => {
      alertDiv.style.opacity = '0';
      setTimeout(() => alertDiv.remove(), 300);
    }, 5000);
  }
};

/**
 * DOM Utilities
 * Helper functions for DOM manipulation
 */

const DOMUtils = {
  /**
   * Add CSS class to element
   */
  addClass(element, className) {
    if (element) {
      element.classList.add(className);
    }
  },

  /**
   * Remove CSS class from element
   */
  removeClass(element, className) {
    if (element) {
      element.classList.remove(className);
    }
  },

  /**
   * Toggle CSS class on element
   */
  toggleClass(element, className) {
    if (element) {
      element.classList.toggle(className);
    }
  },

  /**
   * Check if element has CSS class
   */
  hasClass(element, className) {
    return element ? element.classList.contains(className) : false;
  },

  /**
   * Get all elements matching selector
   */
  queryAll(selector, parent = document) {
    return Array.from(parent.querySelectorAll(selector));
  }
};

/**
 * Event Utilities
 * Helper functions for event handling
 */

const EventUtils = {
  /**
   * Delegate event listener
   */
  delegate(parent, event, selector, handler) {
    parent.addEventListener(event, (e) => {
      if (e.target.closest(selector)) {
        handler.call(e.target.closest(selector), e);
      }
    });
  },

  /**
   * Throttle function execution
   */
  throttle(func, wait) {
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
  },

  /**
   * Debounce function execution
   */
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  }
};

// Initialize CSRF protection when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => CSRFToken.init());
} else {
  CSRFToken.init();
}

export { CSRFToken, FormUtils, DOMUtils, EventUtils };
