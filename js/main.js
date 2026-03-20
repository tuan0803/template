// =====================================================================
// ScriptStore — Main JavaScript
// Scroll Animations, Navbar, FAQ Accordion, Template Filter
// =====================================================================

(function () {
  'use strict';

  // ─── Navbar ──────────────────────────────────────────────────────────
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  // Sticky + glassmorphism khi scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // Mobile menu toggle
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      navLinks.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    // Đóng menu khi click link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  // Smooth scroll with offset for fixed navbar
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = 90;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // ─── Scroll Reveal Animations ─────────────────────────────────────────
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealEls.forEach(el => revealObserver.observe(el));

  // ─── FAQ Accordion ────────────────────────────────────────────────────
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Đóng tất cả items khác
      faqItems.forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          const otherQ = other.querySelector('.faq-question');
          if (otherQ) otherQ.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle item hiện tại
      item.classList.toggle('open', !isOpen);
      question.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  // ─── Template Filter ──────────────────────────────────────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const templateCards = document.querySelectorAll('.template-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      // Cập nhật active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Filter cards với animation
      templateCards.forEach(card => {
        const category = card.getAttribute('data-category');
        const shouldShow = filter === 'all' || category === filter;

        if (shouldShow) {
          card.style.display = '';
          // Re-trigger animation
          card.style.opacity = '0';
          card.style.transform = 'translateY(16px)';
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            });
          });
        } else {
          card.style.transition = 'opacity 0.2s ease';
          card.style.opacity = '0';
          setTimeout(() => { card.style.display = 'none'; }, 200);
        }
      });
    });
  });

  // ─── Floating Cards Parallax ──────────────────────────────────────────
  const floatCards = document.querySelectorAll('.hero-float-card');

  if (floatCards.length > 0) {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 12;
      const y = (e.clientY / window.innerHeight - 0.5) * 8;

      floatCards.forEach((card, i) => {
        const factor = i === 0 ? 1 : -0.8;
        card.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
        card.style.transition = 'transform 0.4s ease-out';
      });
    });
  }

  // ─── Animated Counter ─────────────────────────────────────────────────
  function animateCount(el, target, duration = 1500) {
    const raw = target.replace(/[^0-9]/g, '');
    const suffix = target.replace(/[0-9]/g, '');
    const num = parseInt(raw, 10);
    if (isNaN(num)) return;

    let start = null;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.floor(eased * num);
      el.textContent = current.toLocaleString('vi-VN') + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // Observe stat values và animate khi visible
  const statValues = document.querySelectorAll('.stat-value');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const original = el.textContent.trim();
        animateCount(el, original);
        statObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statValues.forEach(el => {
    statObserver.observe(el);
  });

  // ─── Orb animation randomization ─────────────────────────────────────
  document.querySelectorAll('.orb').forEach((orb, i) => {
    const duration = 7 + i * 2.5;
    const delay = i * -2.3;
    orb.style.animationDuration = `${duration}s`;
    orb.style.animationDelay = `${delay}s`;
  });

  console.log('%c ScriptStore ', 'color:#00E5A0;font-weight:800;font-size:18px;background:#0A0E1A;padding:8px 16px;border-radius:6px;');
})();
