tailwind.config = { theme: { extend: { fontFamily: { sans: ['Inter', 'sans-serif'], mono: ['JetBrains Mono', 'monospace'], serif: ['Playfair Display', 'serif'] } } } };


    // Initialize Lucide Icons
    lucide.createIcons();

    // 1. Subtle Cursor Glow Follower
    const cursorGlow = document.getElementById('cursor-glow');
    window.addEventListener('mousemove', (e) => {
      if (cursorGlow) {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
      }
    });

    // 2. Mobile Navigation Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });

    // 3. Active Section Scroll-Spy for Floating Navbar Pill
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveNav() {
      const scrollY = window.scrollY + 220;
      let currentSectionId = 'hero';

      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollY >= top && scrollY < top + height) {
          currentSectionId = section.getAttribute('id');
        }
      });

      navLinks.forEach((link) => {
        const pill = link.querySelector('.nav-pill');
        if (link.dataset.nav === currentSectionId) {
          link.classList.remove('text-zinc-400', 'hover:text-zinc-200');
          link.classList.add('text-white');
          if (pill) pill.classList.remove('hidden');
        } else {
          link.classList.remove('text-white');
          link.classList.add('text-zinc-400', 'hover:text-zinc-200');
          if (pill) pill.classList.add('hidden');
        }
      });
    }

    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav();

    // 4. Copy Discord Username to Clipboard (iFrame-safe fallback)
    const copyBtn = document.getElementById('copy-discord-btn');
    const copyText = document.getElementById('copy-text');

    copyBtn.addEventListener('click', () => {
      const textToCopy = 'astrozex';
      const tempInput = document.createElement('textarea');
      tempInput.value = textToCopy;
      document.body.appendChild(tempInput);
      tempInput.select();
      try {
        document.execCommand('copy');
        copyText.textContent = 'Copied: astrozex';
        copyBtn.classList.add('text-red-400');
        setTimeout(() => {
          copyText.textContent = 'Discord: astrozex';
          copyBtn.classList.remove('text-red-400');
        }, 2000);
      } catch (err) {
        copyText.textContent = 'Discord: astrozex';
      }
      document.body.removeChild(tempInput);
    });

    // 5. About Me 4-Slide Interactive Carousel
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-dot');
    let currentSlide = 0;

    function goToSlide(index) {
      currentSlide = index;
      slides.forEach((slide, i) => {
        if (i === index) {
          slide.classList.remove('opacity-0', 'scale-105', 'pointer-events-none');
          slide.classList.add('opacity-100', 'scale-100');
        } else {
          slide.classList.remove('opacity-100', 'scale-100');
          slide.classList.add('opacity-0', 'scale-105', 'pointer-events-none');
        }
      });

      dots.forEach((dot, i) => {
        if (i === index) {
          dot.classList.remove('bg-white/40', 'hover:bg-white/60', 'w-2');
          dot.classList.add('bg-white', 'w-6');
        } else {
          dot.classList.remove('bg-white', 'w-6');
          dot.classList.add('bg-white/40', 'hover:bg-white/60', 'w-2');
        }
      });
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        goToSlide(Number(dot.dataset.slide));
      });
    });

    setInterval(() => {
      goToSlide((currentSlide + 1) % slides.length);
    }, 4500);

    // 6. Scroll Reveal Observer
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    // 7. Certificate Lightbox Modal Controls
    const certModal = document.getElementById('cert-modal');
    const modalCertTitle = document.getElementById('modal-cert-title');
    const modalCertIssuer = document.getElementById('modal-cert-issuer');
    const modalCertYear = document.getElementById('modal-cert-year');

    function openCertModal(title, issuer, year) {
      modalCertTitle.textContent = title;
      modalCertIssuer.textContent = issuer;
      modalCertYear.textContent = year;
      certModal.classList.remove('hidden');
      certModal.classList.add('flex');
    }

    function closeCertModal() {
      certModal.classList.add('hidden');
      certModal.classList.remove('flex');
    }

    certModal.addEventListener('click', (e) => {
      if (e.target === certModal) {
        closeCertModal();
      }
    });
  

// Contact form submits to the serverless endpoint; the webhook URL is kept server-side.
const contactForm = document.getElementById('contact-form');
const contactStatus = document.getElementById('contact-status');
const contactSubmit = document.getElementById('contact-submit');
if (contactForm) contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(contactForm).entries());
  contactSubmit.disabled = true;
  contactSubmit.textContent = 'Sending…';
  contactStatus.textContent = '';
  try {
    const response = await fetch('/api/contact', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(values) });
    if (!response.ok) { const details = await response.json().catch(() => ({})); throw new Error(details.error || `Request failed (${response.status})`); }
    contactStatus.textContent = 'Message sent successfully. Thank you!';
    contactForm.reset();
  } catch (error) {
    contactStatus.textContent = `Could not send your message (${error.message || 'server error'}). Please contact me on Discord.`;
  } finally {
    contactSubmit.disabled = false;
    contactSubmit.textContent = 'Send message';
  }
});

// Welcome slideshow popup: cycles through the two images in sequence.
const welcomePopup = document.getElementById('welcome-popup');
const welcomeImages = document.querySelectorAll('.welcome-image');
const welcomeClose = document.getElementById('welcome-close');
let welcomeIndex = 0;
let welcomeTimer;
function showWelcomeSlide(index) {
  welcomeImages.forEach((img, i) => img.classList.toggle('active', i === index));
}
function closeWelcomePopup() {
  welcomePopup.classList.add('hidden');
  if (welcomeTimer) clearInterval(welcomeTimer);
}
if (welcomePopup && welcomeImages.length) {
  window.setTimeout(() => {
    welcomePopup.classList.remove('hidden');
    welcomeTimer = setInterval(() => { welcomeIndex = (welcomeIndex + 1) % welcomeImages.length; showWelcomeSlide(welcomeIndex); }, 3500);
  }, 650);
  welcomeClose.addEventListener('click', closeWelcomePopup);
  welcomePopup.addEventListener('click', e => { if (e.target === welcomePopup) closeWelcomePopup(); });
}
