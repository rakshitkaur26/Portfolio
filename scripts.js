// ============================================================
// CASE STUDY EXPAND / COLLAPSE
// ============================================================
document.querySelectorAll('.case-card__trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const card = trigger.closest('.case-card');
    const detail = document.getElementById(trigger.getAttribute('aria-controls'));
    const isOpen = card.classList.contains('is-open');

    // Close all open cards first
    document.querySelectorAll('.case-card.is-open').forEach((openCard) => {
      openCard.classList.remove('is-open');
      openCard.querySelector('.case-card__trigger').setAttribute('aria-expanded', 'false');
      openCard.querySelector('.case-card__detail').hidden = true;
    });

    // If this card was not already open, open it
    if (!isOpen) {
      card.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      detail.hidden = false;
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
});

// ============================================================
// SCROLL SPY — highlight active nav link
// ============================================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link[data-section]');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.remove('is-active'));
        const activeLink = document.querySelector(
          `.nav__link[data-section="${entry.target.id}"]`
        );
        if (activeLink) activeLink.classList.add('is-active');
      }
    });
  },
  {
    rootMargin: '-40% 0px -55% 0px',
    threshold: 0,
  }
);

sections.forEach((section) => observer.observe(section));
