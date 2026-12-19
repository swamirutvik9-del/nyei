// NYEI — Main JavaScript

document.addEventListener('DOMContentLoaded', () => {

  // --- Preloader ---
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => preloader.classList.add('hidden'), 300);
    });
    // Fallback
    setTimeout(() => preloader && preloader.classList.add('hidden'), 1500);
  }

  // --- Active nav link ---
  // the host serves /about for about.html, so compare without the extension
  const slug = p => p.split('/').pop().replace(/\.html$/, '') || 'index';
  const currentPage = slug(window.location.pathname);
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (slug(href) === currentPage) {
      link.classList.add('active');
    }
  });

  // --- Mobile nav toggle ---
  const toggle = document.querySelector('.nav-mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      navLinks.classList.toggle('open');
      toggle.setAttribute('aria-expanded', navLinks.classList.contains('open'));
    });
    // Close on link click
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  // --- Accordion ---
  document.querySelectorAll('.accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      // Close all
      document.querySelectorAll('.accordion-trigger').forEach(t => {
        t.setAttribute('aria-expanded', 'false');
        const body = document.getElementById(t.getAttribute('aria-controls'));
        if (body) body.classList.remove('open');
      });
      // Toggle current
      if (!expanded) {
        trigger.setAttribute('aria-expanded', 'true');
        const body = document.getElementById(trigger.getAttribute('aria-controls'));
        if (body) body.classList.add('open');
      }
    });
  });

  // --- Subtle scroll-based fade for nav ---
  const nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        nav.style.boxShadow = '0 1px 10px rgba(0,0,0,0.06)';
      } else {
        nav.style.boxShadow = 'none';
      }
    }, { passive: true });
  }

  // --- Forms (Formspree) ---
  document.querySelectorAll('form[data-ajax]').forEach(form => {
    const status = form.querySelector('.form-status');
    const btn = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const label = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Submitting…';
      status.textContent = '';
      try {
        const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error('Form submission failed');
        status.textContent = form.dataset.success;
        status.classList.remove('error');
        form.reset();
      } catch (err) {
        status.textContent = 'Something went wrong. Please email us at contact@nyeiofficial.in';
        status.classList.add('error');
      }
      btn.disabled = false;
      btn.textContent = label;
    });
  });

});
