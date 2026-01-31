(() => {
  const ready = (fn) => {
    if (document.readyState !== 'loading') {
      fn();
    } else {
      document.addEventListener('DOMContentLoaded', fn);
    }
  };

  const setActiveNav = () => {
    const links = document.querySelectorAll('.nav a');
    const current = window.location.pathname.split('/').pop() || 'index.html';
    links.forEach((link) => {
      const href = link.getAttribute('href');
      if (!href) return;
      const target = href.split('#')[0];
      if (target === current) {
        link.classList.add('active');
      }
    });
  };

  const initReveal = () => {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    items.forEach((item) => observer.observe(item));
  };

  const initBackToTop = () => {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;

    const toggle = () => {
      if (window.scrollY > 400) {
        btn.classList.add('show');
      } else {
        btn.classList.remove('show');
      }
    };

    window.addEventListener('scroll', toggle);
    toggle();

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const initMobileNav = () => {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('[data-nav]');
    const overlay = document.querySelector('[data-nav-overlay]');
    if (!toggle || !nav) return;

    const openClass = 'nav-open';

    const openMenu = () => {
      document.body.classList.add(openClass);
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
    };

    const closeMenu = () => {
      document.body.classList.remove(openClass);
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    };

    const toggleMenu = () => {
      if (document.body.classList.contains(openClass)) {
        closeMenu();
      } else {
        openMenu();
      }
    };

    toggle.addEventListener('click', toggleMenu);

    if (overlay) {
      overlay.addEventListener('click', closeMenu);
    }

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        closeMenu();
      }
    });
  };

  const initContactForm = () => {
    const form = document.querySelector('[data-contact-form]');
    if (!form) return;

    const nameField = form.querySelector('#name');
    const phoneField = form.querySelector('#phone');
    const messageField = form.querySelector('#message');
    const toast = document.getElementById('toast');

    const setError = (field, message) => {
      const error = field.parentElement.querySelector('.error');
      if (error) {
        error.textContent = message;
      }
    };

    const clearError = (field) => {
      const error = field.parentElement.querySelector('.error');
      if (error) {
        error.textContent = '';
      }
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let valid = true;

      const name = nameField.value.trim();
      const phone = phoneField.value.trim();
      const message = messageField.value.trim();

      if (name.length < 2) {
        valid = false;
        setError(nameField, 'Please enter your name.');
      } else {
        clearError(nameField);
      }

      if (!/^[\d+\s-]{7,}$/.test(phone)) {
        valid = false;
        setError(phoneField, 'Enter a valid phone or WhatsApp number.');
      } else {
        clearError(phoneField);
      }

      if (message.length < 6) {
        valid = false;
        setError(messageField, 'Tell us what you need.');
      } else {
        clearError(messageField);
      }

      if (!valid) return;

      form.reset();
      if (toast) {
        toast.classList.add('show');
        toast.setAttribute('aria-hidden', 'false');
        setTimeout(() => {
          toast.classList.remove('show');
          toast.setAttribute('aria-hidden', 'true');
        }, 2600);
      }
    });
  };

  ready(() => {
    setActiveNav();
    initReveal();
    initBackToTop();
    initMobileNav();
    initContactForm();
  });
})();
