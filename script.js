/* ---------- Theme toggle ---------- */
const themeToggleBtn = document.getElementById('themeToggle');
themeToggleBtn.addEventListener('click', () => {
  const root = document.documentElement;
  const current = root.getAttribute('data-theme');
  const newTheme = current === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', newTheme);
});

/* ---------- Mobile navigation ---------- */
const navToggle = document.querySelector('.nav-toggle');
const mobileNav = document.getElementById('mobileMenu');

navToggle.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', !expanded);
  mobileNav.setAttribute('aria-hidden', expanded);
});

/* ---------- Smooth anchor scrolling ---------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ---------- Counter animation ---------- */
const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseFloat(el.getAttribute('data-target'));
      let count = 0;
      const speed = 200; // ms between updates
      const increment = target > 1 ? 0.1 : 0.01;

      const timer = setInterval(() => {
        count += increment;
        if ((increment > 0 && count >= target) || (increment < 0 && count <= target)) {
          el.textContent = target;
          clearInterval(timer);
        } else {
          el.textContent = Number.isInteger(count) ? count : count.toFixed(2);
        }
      }, speed);
      observer.unobserve(el);
    }
  });
});

counters.forEach(c => counterObserver.observe(c));

/* ---------- Contact form submit (demo) ---------- */
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  alert('Thank you for reaching out! (Form submission is a demo.)');
});
