const header = document.querySelector('.topbar');
const animatedItems = document.querySelectorAll('.animate-fade, .animate-slide');
const hero = document.querySelector('.hero');

const onScroll = () => {
  const offset = window.scrollY;
  if (offset > 20) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
  if (hero) hero.style.backgroundPositionY = `${50 - offset * 0.05}%`;
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

animatedItems.forEach((item) => observer.observe(item));
window.addEventListener('scroll', onScroll);
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
  onScroll();
});

const mobileToggle = document.querySelector('.mobile-nav-toggle');
const mobileNav = document.querySelector('.mobile-nav');

if (mobileToggle && mobileNav) {
  const closeMobileNav = () => {
    mobileNav.classList.remove('open');
    mobileToggle.classList.remove('open');
    mobileNav.setAttribute('aria-hidden', 'true');
  };

  mobileToggle.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    mobileToggle.classList.toggle('open', open);
    mobileNav.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.classList.toggle('mobile-open', open);
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileNav);
  });

  mobileNav.addEventListener('click', (event) => {
    if (event.target === mobileNav) {
      closeMobileNav();
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileNav.classList.contains('open')) {
      closeMobileNav();
    }
  });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const targetId = link.getAttribute('href').slice(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

document.querySelectorAll('a[href]:not([target="_blank"])').forEach((link) => {
  const href = link.getAttribute('href');
  if (href && !href.startsWith('#') && !href.startsWith('mailto:') && !href.startsWith('tel:') && !href.startsWith('https://') && !href.startsWith('http://')) {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      document.body.style.opacity = 0;
      setTimeout(() => {
        window.location.href = href;
      }, 220);
    });
  }
});

const paintFall = document.querySelector('.paint-fall');
if (paintFall) {
  for (let i = 0; i < 8; i += 1) {
    const drop = document.createElement('span');
    drop.className = 'paint-drop';
    const size = 18 + Math.random() * 24;
    drop.style.width = `${size}px`;
    drop.style.height = `${size}px`;
    drop.style.left = `${10 + Math.random() * 80}%`;
    drop.style.animationDelay = `${Math.random() * 1.5}s`;
    paintFall.appendChild(drop);
  }
}
