/* ============================================================
   ARBOR PLACE — JAVASCRIPT
   Handles: Navigation, Scroll effects, Menu tabs,
            FAQ accordion, Form validation, Animations
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ===================== NAVBAR ===================== */
  const navbar   = document.getElementById('navbar');
  const toggle   = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const allNavLinks = document.querySelectorAll('.nav-link, .nav-cta');

  // Scroll: add .scrolled class
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    toggleBackToTop();
  }, { passive: true });

  // Hamburger toggle
  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close nav on link click (mobile)
  allNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close nav on outside click
  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('open') &&
        !navLinks.contains(e.target) &&
        !toggle.contains(e.target)) {
      navLinks.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  /* ===================== ACTIVE NAV LINK ===================== */
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const id     = section.getAttribute('id');
      const link   = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) {
        link.classList.toggle('active-link', scrollY >= top && scrollY < top + height);
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  /* ===================== SCROLL REVEAL ===================== */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Staggered delay for sibling reveals
        const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal:not(.visible)'));
        const delay = siblings.indexOf(entry.target) * 80;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, Math.min(delay, 400));
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ===================== MENU TABS ===================== */
  const tabs       = document.querySelectorAll('.menu-tab');
  const categories = document.querySelectorAll('.menu-category');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.category;

      // Update tabs
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      // Update panels
      categories.forEach(cat => {
        cat.classList.remove('active');
      });
      const targetCat = document.querySelector(`.menu-category[data-category="${target}"]`);
      if (targetCat) {
        targetCat.classList.add('active');
        // Re-trigger reveal for items in this category
        const items = targetCat.querySelectorAll('.reveal:not(.visible)');
        items.forEach((item, i) => {
          setTimeout(() => item.classList.add('visible'), i * 40);
        });
      }
    });
  });

  /* ===================== FAQ ACCORDION ===================== */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer   = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isOpen = question.getAttribute('aria-expanded') === 'true';

      // Close all others
      faqItems.forEach(other => {
        if (other !== item) {
          other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
          other.querySelector('.faq-answer').classList.remove('open');
        }
      });

      // Toggle current
      question.setAttribute('aria-expanded', !isOpen);
      answer.classList.toggle('open', !isOpen);
    });
  });

  /* ===================== RESERVATION FORM ===================== */
  const form        = document.getElementById('reservationForm');
  const successMsg  = document.getElementById('formSuccess');

  // Set minimum date to today
  const dateInput = document.getElementById('res-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Simple validation
      const required = form.querySelectorAll('[required]');
      let valid = true;

      required.forEach(field => {
        field.style.borderColor = '';
        if (!field.value.trim()) {
          field.style.borderColor = '#c1714f';
          valid = false;
        }
      });

      if (!valid) {
        // Scroll to first invalid field
        const firstInvalid = form.querySelector('[required]:invalid, [style*="c1714f"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Simulate submission success
      const submitBtn = form.querySelector('[type="submit"]');
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      setTimeout(() => {
        form.reset();
        successMsg.style.display = 'block';
        submitBtn.textContent = 'Confirm Reservation';
        submitBtn.disabled = false;
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        setTimeout(() => {
          successMsg.style.display = 'none';
        }, 8000);
      }, 1200);
    });
  }

  /* ===================== GLOVO BUTTON ===================== */
  // Placeholder — replace href with actual Glovo store URL when available
  const glovoBtns = document.querySelectorAll('#glovo-btn, #glovo-footer-btn');
  glovoBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // If no real URL yet, show a message
      const glovoUrl = btn.getAttribute('data-glovo-url');
      if (!glovoUrl) {
        e.preventDefault();
        alert('Online ordering via Glovo coming soon! In the meantime, please call us on 0729 400291 to order.');
      }
    });
  });

  /* ===================== GALLERY LIGHTBOX HINT ===================== */
  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryItems.forEach(item => {
    // Keyboard accessibility
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        item.click();
      }
    });
  });

  /* ===================== BACK TO TOP ===================== */
  const backToTopBtn = document.getElementById('backToTop');

  function toggleBackToTop() {
    backToTopBtn.classList.toggle('visible', window.scrollY > 500);
  }

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ===================== SMOOTH SCROLL FOR ALL ANCHORS ===================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    });
  });

  /* ===================== MENU ITEM HOVER EFFECT ===================== */
  // Add subtle stagger to menu grid items on category switch
  function staggerMenuItems(category) {
    const items = category.querySelectorAll('.menu-item');
    items.forEach((item, i) => {
      item.style.transitionDelay = `${i * 30}ms`;
    });
  }

  categories.forEach(cat => staggerMenuItems(cat));

  /* ===================== PARALLAX SUBTLE ===================== */
  // Subtle parallax on hero background for depth
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg && window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      const rate = scrolled * 0.25;
      heroBg.style.transform = `scale(1) translateY(${rate}px)`;
    }, { passive: true });
  }

  /* ===================== ACTIVE LINK STYLE ===================== */
  // Add CSS for active nav link
  const style = document.createElement('style');
  style.textContent = `.active-link { color: var(--cream) !important; }
  .active-link::after { width: 100% !important; }`;
  document.head.appendChild(style);

  /* ===================== INIT ===================== */
  updateActiveNav();
  toggleBackToTop();

  console.log('🌿 Arbor Place website loaded successfully.');
});
