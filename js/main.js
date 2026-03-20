// Sticky navbar on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbar.classList.add('nav-scrolled');
  } else {
    navbar.classList.remove('nav-scrolled');
  }
});

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// Initiative card accordion
document.querySelectorAll('.initiative-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-target');
    const target = document.getElementById(targetId);
    const chevron = btn.querySelector('svg');

    // Close other open panels
    document.querySelectorAll('.initiative-toggle').forEach(otherBtn => {
      if (otherBtn !== btn) {
        const otherId = otherBtn.getAttribute('data-target');
        const otherTarget = document.getElementById(otherId);
        const otherChevron = otherBtn.querySelector('svg');
        if (otherTarget && !otherTarget.classList.contains('hidden')) {
          otherTarget.classList.add('hidden');
          otherChevron.style.transform = '';
        }
      }
    });

    // Toggle current panel
    target.classList.toggle('hidden');
    chevron.style.transform = target.classList.contains('hidden') ? '' : 'rotate(180deg)';
  });
});

// Scroll-triggered fade-in animations
const fadeElements = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

fadeElements.forEach(el => observer.observe(el));

// Smooth scroll offset for fixed nav
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const offset = navbar.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
