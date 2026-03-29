const sections = Array.from(document.querySelectorAll('.gt'));
const navItems = Array.from(document.querySelectorAll('.dot-nav__item'));

const sectionById = new Map(sections.map((section) => [section.id, section]));

const setActiveNav = (id) => {
  navItems.forEach((item) => {
    const isActive = item.dataset.target === id;
    item.classList.toggle('is-active', isActive);
  });
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-inview');
        setActiveNav(entry.target.id);
      }
    });
  },
  { threshold: 0.55 }
);

sections.forEach((section) => observer.observe(section));

const revealTargets = Array.from(
  document.querySelectorAll(
    '.erec-intro__left, .erec-intro__right, .pill-card, .gt-explore__container, .gt-explore__chip, .institution-strip, .card, .footer'
  )
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
    rootMargin: '0px 0px -8% 0px',
  }
);

revealTargets.forEach((target, index) => {
  target.classList.add('js-reveal');
  target.style.setProperty('--reveal-delay', `${(index % 6) * 70}ms`);
  revealObserver.observe(target);
});

navItems.forEach((item) => {
  item.addEventListener('click', (event) => {
    event.preventDefault();
    const targetId = item.dataset.target;
    const target = sectionById.get(targetId);

    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveNav(targetId);
    }
  });
});
