// ============================================================
// Siraat Academy — interactions
// ============================================================

// Mobile nav toggle
const navWrap = document.querySelector('.nav-wrap');
const navToggle = document.getElementById('navToggle');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = navWrap.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close menu after clicking a link (mobile)
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navWrap.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Scroll-reveal animation
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window && revealEls.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));
} else {
  // Fallback: just show everything
  revealEls.forEach(el => el.classList.add('is-visible'));
}

// Contact form (front-end only — connect to your backend / email service)
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();

    if (!contactForm.checkValidity()) {
      formNote.textContent = 'Please fill in your name and email so we can reach you.';
      formNote.style.color = '#D98C7A';
      return;
    }

    // TODO: replace this with a real submission
    // e.g. fetch('/api/enroll', { method: 'POST', body: new FormData(contactForm) })
    formNote.style.color = '';
    formNote.textContent = `Thanks${name ? ', ' + name : ''}! We'll be in touch shortly to schedule your free trial class.`;
    contactForm.reset();
  });
}
