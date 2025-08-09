// Ícones
window.addEventListener('DOMContentLoaded', () => {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
});

// Ano no footer
document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  const printDate = document.getElementById('printDate');
  if (printDate) {
    const d = new Date();
    const formatted = d.toLocaleString('pt-BR', { dateStyle: 'medium', timeStyle: 'short' });
    printDate.textContent = formatted;
  }
});

// Navbar shadow ao scroll
const navbar = document.getElementById('navbar');
const onScroll = () => {
  if (!navbar) return;
  const scrolled = window.scrollY > 6;
  navbar.style.boxShadow = scrolled ? '0 10px 30px rgba(0,0,0,.25)' : 'none';
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu toggle
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
if (navToggle && mobileMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = document.body.classList.toggle('mobile-open');
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  });
  mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    document.body.classList.remove('mobile-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
  }));
}

// Reveal on view
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      const delay = entry.target.getAttribute('data-delay') || '0';
      entry.target.style.transitionDelay = `${Number(delay)}ms`;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }
}, { threshold: 0.08, rootMargin: '0px 0px -10% 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Fallback: se algo impedir o observer, revela após um tempo
setTimeout(() => {
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => el.classList.add('visible'));
}, 1200);

// Metrics counter
const counters = document.querySelectorAll('.metric .value');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.getAttribute('data-count') || '0');
    if (!target) return;
    let current = 0;
    const duration = 1200;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      current = Math.floor(target * (0.1 + 0.9 * progress));
      el.textContent = current.toLocaleString('pt-BR');
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.4 });
counters.forEach(el => counterObserver.observe(el));

// 3D tilt parallax para mockups
const stack = document.getElementById('mockupStack');
if (stack) {
  const rect = () => stack.getBoundingClientRect();
  const onMove = (e) => {
    const r = rect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    stack.style.transform = `rotateX(${y * -4}deg) rotateY(${x * 6}deg)`;
  };
  const reset = () => { stack.style.transform = 'rotateX(0) rotateY(0)'; };
  stack.addEventListener('mousemove', onMove);
  stack.addEventListener('mouseleave', reset);
}

// Form
const form = document.getElementById('leadForm');
const note = document.getElementById('formNote');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    if (!data.nome || !data.email) {
      if (note) note.textContent = 'Preencha nome e e-mail.';
      return;
    }
    form.querySelector('button[type="submit"]').disabled = true;
    if (note) {
      note.style.color = 'var(--muted)';
      note.textContent = 'Enviando...';
    }
    try {
      // Mock de envio local
      await new Promise(r => setTimeout(r, 900));
      if (note) {
        note.style.color = 'var(--success)';
        note.textContent = 'Recebido! Entraremos em contato em breve.';
      }
      form.reset();
    } catch (err) {
      if (note) {
        note.style.color = 'var(--danger)';
        note.textContent = 'Ocorreu um erro. Tente novamente.';
      }
    } finally {
      form.querySelector('button[type="submit"]').disabled = false;
    }
  });
}


