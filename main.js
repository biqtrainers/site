/* ============================================
   BIQ TRAINING & LEARNING — MAIN.JS
   ============================================ */

(function () {
  'use strict';

  /* ── Navbar scroll effect ── */
  const navbar = document.querySelector('.navbar');

  function onScroll() {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  /* ── Mobile nav toggle ── */
  const toggle = document.querySelector('.navbar__toggle');
  const navMenu = document.querySelector('.navbar__nav');

  if (toggle && navMenu) {
    toggle.addEventListener('click', function () {
      this.classList.toggle('open');
      navMenu.classList.toggle('open');
      document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close on link click
    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.classList.remove('open');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!navbar.contains(e.target) && navMenu.classList.contains('open')) {
        toggle.classList.remove('open');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ── Active nav link ── */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.navbar__nav a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── Scroll reveal ── */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ── Smooth stagger reveal ── */
  function applyStagger() {
    document.querySelectorAll('[data-stagger]').forEach(function (container) {
      const children = container.querySelectorAll('.reveal');
      children.forEach(function (child, i) {
        child.style.transitionDelay = (i * 0.1) + 's';
      });
    });
  }

  applyStagger();

  /* ── Contact form handler ── */
  const contactForm = document.querySelector('#contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const btn = contactForm.querySelector('button[type="submit"]');
      const original = btn.textContent;

      btn.textContent = 'Sending…';
      btn.disabled = true;

      // Simulate submission
      setTimeout(function () {
        btn.textContent = '✓ Message Sent';
        btn.style.background = '#2d7a4f';
        btn.style.borderColor = '#2d7a4f';

        setTimeout(function () {
          btn.textContent = original;
          btn.style.background = '';
          btn.style.borderColor = '';
          btn.disabled = false;
          contactForm.reset();
        }, 3000);
      }, 1200);
    });
  }

  /* ── Counter animation ── */
  function animateCounter(el, target, suffix) {
    const duration = 1800;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);

      el.textContent = current.toLocaleString() + suffix;

      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  const statNumbers = document.querySelectorAll('.stat-item__number');
  let countersStarted = false;

  if (statNumbers.length > 0) {
    const statsSection = statNumbers[0].closest('.stats-bar');

    if (statsSection && 'IntersectionObserver' in window) {
      const statsObserver = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting && !countersStarted) {
          countersStarted = true;

          statNumbers.forEach(function (el) {
            const raw = el.dataset.value || el.textContent.replace(/[^0-9]/g, '');
            const suffix = el.dataset.suffix || el.textContent.replace(/[0-9,]/g, '');
            animateCounter(el, parseInt(raw, 10), suffix);
          });
        }
      }, { threshold: 0.5 });

      statsObserver.observe(statsSection);
    }
  }

})();
