const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 12);
}, { passive: true });

menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
revealItems.forEach(el => revealObserver.observe(el));

const counters = document.querySelectorAll('[data-count]');
const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count || 0);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 18));
    const timer = setInterval(() => {
      current = Math.min(target, current + step);
      el.textContent = current;
      if (current >= target) clearInterval(timer);
    }, 55);
    observer.unobserve(el);
  });
}, { threshold: 0.8 });
counters.forEach(el => counterObserver.observe(el));

const tabs = document.querySelectorAll('.plan-tab');
const panels = document.querySelectorAll('.plan-panel');

function activatePlan(targetId) {
  tabs.forEach(tab => {
    const active = tab.dataset.target === targetId;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  panels.forEach(panel => {
    const active = panel.id === targetId;
    panel.classList.toggle('active', active);
    panel.hidden = !active;
    if (active) {
      panel.querySelectorAll('.reveal').forEach((el, i) => {
        setTimeout(() => el.classList.add('is-visible'), i * 60);
      });
    }
  });
}

tabs.forEach(tab => tab.addEventListener('click', () => activatePlan(tab.dataset.target)));

document.querySelectorAll('[data-plan-link]').forEach(link => {
  link.addEventListener('click', () => {
    activatePlan(link.dataset.planLink === 'dedicated' ? 'dedicated-plans' : 'home-plans');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();
