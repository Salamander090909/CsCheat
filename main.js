/* ── Checkout modal ── */
const backdrop   = document.getElementById('modalBackdrop');
const modalClose = document.getElementById('modalClose');
const modalTag   = document.getElementById('modalPlanTag');
const modalTitle = document.getElementById('modalTitle');
const modalPrice = document.getElementById('modalPrice');
const paypalBtn  = document.getElementById('paypalBtn');
const modalNote  = document.getElementById('modalNote');

// TODO: replace these with your actual PayPal and Vipps payment links
const PAYMENT_LINKS = {
  Trial: {
    paypal: 'https://paypal.me/SanderBry/1.90',
    vipps:  'https://vipps.me/90207973',
  },
  Pro: {
    paypal: 'https://paypal.me/SanderBry/10',
    vipps:  'https://vipps.me/90207973',
  },
};

function openModal(plan, price, period) {
  modalTag.textContent   = plan;
  modalTitle.textContent = 'Complete Your Purchase';
  modalPrice.innerHTML   = `${period} &mdash; <strong>${price}</strong>`;
  paypalBtn.href = PAYMENT_LINKS[plan]?.paypal || '#';
  modalNote.innerHTML = `Send exactly <strong style="color:#fff;">${price}</strong> via PayPal or bank transfer, then message us on <a href="https://discord.gg/7D8bUETB" target="_blank" rel="noopener" style="color:var(--accent);text-decoration:none;">Discord</a> with proof of payment to receive your download link.`;
  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
  modalClose.focus();
}

function closeModal() {
  backdrop.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-plan]').forEach(btn => {
  btn.addEventListener('click', () => {
    openModal(btn.dataset.plan, btn.dataset.price, btn.dataset.period);
  });
});

modalClose.addEventListener('click', closeModal);

backdrop.addEventListener('click', e => {
  if (e.target === backdrop) closeModal();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && backdrop.classList.contains('open')) closeModal();
});

/* ── Mobile nav toggle ── */
const toggle = document.getElementById('navToggle');
const navList = document.getElementById('navList');

toggle.addEventListener('click', () => {
  const open = navList.classList.toggle('open');
  toggle.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
});

// Close mobile nav when a link is clicked
navList.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navList.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', false);
  });
});

/* ── Active nav link on scroll ── */
const sections = document.querySelectorAll('section[id], div.stats');
const navLinks = document.querySelectorAll('nav ul a[href^="#"]');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id || 'top';
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

/* ── Scroll-reveal animations ── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── Staggered card reveal ── */
document.querySelectorAll('.features-grid, .steps, .specs-grid, .pricing-grid').forEach(grid => {
  grid.querySelectorAll(':scope > *').forEach((child, i) => {
    child.classList.add('reveal');
    child.style.transitionDelay = `${i * 70}ms`;
    revealObserver.observe(child);
  });
});

/* ── FAQ accordion: close others when one opens ── */
document.querySelectorAll('details').forEach(detail => {
  detail.addEventListener('toggle', () => {
    if (!detail.open) return;
    document.querySelectorAll('details[open]').forEach(other => {
      if (other !== detail) other.removeAttribute('open');
    });
  });
});

/* ── Animated stat counters ── */
function animateCounter(el) {
  const raw = el.dataset.target;
  // Only animate pure numbers
  if (!/^\d+$/.test(raw)) return;

  const target = parseInt(raw, 10);
  const duration = 1200;
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target).toLocaleString('no-NO');
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num[data-target]').forEach(el => {
  counterObserver.observe(el);
});
