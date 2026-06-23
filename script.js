/* ReadyToBuild.io — JS */

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile nav on link click
navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Billing toggle
const billingToggle = document.getElementById('billingToggle');
const monthlyLabel = document.getElementById('monthlyLabel');
const annualLabel = document.getElementById('annualLabel');

let isAnnual = false;

billingToggle?.addEventListener('click', () => {
  isAnnual = !isAnnual;
  billingToggle.setAttribute('aria-checked', isAnnual.toString());
  monthlyLabel.classList.toggle('active', !isAnnual);
  annualLabel.classList.toggle('active', isAnnual);

  document.querySelectorAll('.price-amount').forEach(el => {
    const target = isAnnual ? el.dataset.annual : el.dataset.monthly;
    animatePrice(el, parseInt(el.textContent), parseInt(target));
  });
});

function animatePrice(el, from, to) {
  const duration = 300;
  const start = performance.now();
  const diff = to - from;

  function step(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    el.textContent = Math.round(from + diff * eased);
    if (t < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll(
  '.feature-card, .step, .testimonial-card, .pricing-card, .section-header, .newsletter-card'
).forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Form handling
function handleFormSubmit(form, successMsg) {
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const btn = form.querySelector('button[type="submit"]');
    const email = input.value;

    btn.textContent = 'Joining...';
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = successMsg;
      btn.style.background = 'linear-gradient(135deg, #00c851, #007e33)';
      input.value = '';
      setTimeout(() => {
        btn.textContent = form.dataset.cta || 'Get Started';
        btn.disabled = false;
        btn.style.background = '';
      }, 3000);
    }, 800);
  });
}

const heroForm = document.getElementById('heroForm');
if (heroForm) {
  heroForm.dataset.cta = 'Start Free Trial';
  handleFormSubmit(heroForm, '✓ Check your inbox!');
}

const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.dataset.cta = 'Subscribe Free';
  handleFormSubmit(newsletterForm, '✓ You\'re subscribed!');
}

// Sticky nav background on scroll
const navWrapper = document.querySelector('.nav-wrapper');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navWrapper?.classList.add('scrolled');
  } else {
    navWrapper?.classList.remove('scrolled');
  }
}, { passive: true });
