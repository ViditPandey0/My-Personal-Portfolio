document.addEventListener('DOMContentLoaded', () => {
  const hireButton = document.getElementById('hireBtn');
  const moreButton = document.querySelector('.more-btn');
  const extraInfo = document.getElementById('extraInfo');
  const form = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');
  const scrollTopButton = document.getElementById('scrollTop');

  if (hireButton) {
    hireButton.addEventListener('click', () => {
      alert('Thanks for your interest! I would love to work with you.');
    });
  }

  if (moreButton && extraInfo) {
    moreButton.addEventListener('click', () => {
      const isHidden = extraInfo.hidden;
      extraInfo.hidden = !isHidden;
      moreButton.textContent = isHidden ? 'Hide Details' : 'More About Me';
    });
  }

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        formMessage.textContent = 'Please fill in all required fields.';
        return;
      }

      if (!email.includes('@')) {
        formMessage.textContent = 'Please enter a valid email address.';
        return;
      }

      formMessage.textContent = 'Thank you for reaching out! I will get back to you soon.';
      form.reset();
    });
  }

  if (scrollTopButton) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        scrollTopButton.classList.remove('hidden');
      } else {
        scrollTopButton.classList.add('hidden');
      }
    });

    scrollTopButton.addEventListener('click', (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  document.querySelectorAll('.site-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      document.querySelector('.site-nav').classList.remove('active');
    });
  });
});
