(() => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const nav = document.querySelector('.navbar');
  const menuBtn = document.querySelector('.menu-toggle');
  menuBtn?.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('menu-open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });
  document.querySelectorAll('.mobile-links a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('menu-open');
    menuBtn?.setAttribute('aria-expanded', 'false');
  }));

  const modal = document.querySelector('.cert-modal');
  const modalImg = document.querySelector('.modal-image');
  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    modalImg.src = '';
    document.body.style.overflow = '';
  };
  document.querySelectorAll('.cert-card').forEach(card => card.addEventListener('click', () => {
    modalImg.src = card.dataset.cert;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }));
  document.querySelector('.modal-close')?.addEventListener('click', closeModal);
  document.querySelector('.modal-backdrop')?.addEventListener('click', closeModal);
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
      });
    }, {rootMargin: '-35% 0px -55% 0px', threshold: 0});
    sections.forEach(section => observer.observe(section));
  }
})();
