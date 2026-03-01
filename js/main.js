/* ============================================================
   THE MUSLIM MARRIAGE GUIDE — JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------
     FAQ ACCORDION
     ---------------------------------------------------------- */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      faqItems.forEach(i => i.classList.remove('open'));

      // Open this one (if it wasn't already open)
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ----------------------------------------------------------
     MOBILE NAV HAMBURGER
     ---------------------------------------------------------- */
  const hamburger = document.getElementById('nav-hamburger');
  const mobileNav = document.getElementById('nav-mobile');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Close on link click
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mobileNav.classList.remove('open'));
    });
  }

  /* ----------------------------------------------------------
     SMOOTH SCROLL for anchor links
     ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76;
        const top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ----------------------------------------------------------
     VIDEO THUMBNAIL: open YouTube in overlay
     ---------------------------------------------------------- */
  const modal      = document.getElementById('video-modal');
  const modalIframe = document.getElementById('modal-iframe');
  const modalClose = document.getElementById('modal-close');

  function openVideo(videoId) {
    if (!modal || !modalIframe) return;
    modalIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function closeVideo() {
    if (!modal || !modalIframe) return;
    modal.style.display = 'none';
    modalIframe.src = '';
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeVideo);
  if (modal) modal.addEventListener('click', e => { if (e.target === modal) closeVideo(); });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeVideo(); });

  // Intro video opens in modal; video-thumb cards navigate to the video page
  document.querySelectorAll('[data-video-id]').forEach(el => {
    if (el.classList.contains('intro-video-wrap')) {
      el.addEventListener('click', () => openVideo(el.dataset.videoId));
    } else {
      el.style.cursor = 'pointer';
      el.addEventListener('click', () => { window.location.href = 'video.html'; });
    }
  });

  // Instructor cards navigate to the instructor page
  document.querySelectorAll('.instructor-card').forEach(card => {
    card.addEventListener('click', () => { window.location.href = 'instructor.html'; });
  });

  /* ----------------------------------------------------------
     GALLERY STRIP: duplicate for seamless loop
     ---------------------------------------------------------- */
  const track = document.querySelector('.gallery-track');
  if (track) {
    const clone = track.innerHTML;
    track.innerHTML += clone; // duplicate for infinite loop
  }

  /* ----------------------------------------------------------
     NEWSLETTER FORM: simple submit handler
     ---------------------------------------------------------- */
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', e => {
      e.preventDefault();
      const input = newsletterForm.querySelector('.newsletter-input');
      if (input && input.value) {
        const btn = newsletterForm.querySelector('.btn-primary');
        if (btn) {
          btn.textContent = 'Subscribed! ✓';
          btn.style.background = '#22c55e';
        }
        input.value = '';
        input.disabled = true;
      }
    });
  }

  /* ----------------------------------------------------------
     STICKY NAV: add shadow on scroll
     ---------------------------------------------------------- */
  const nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 10) {
        nav.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)';
      } else {
        nav.style.boxShadow = 'none';
      }
    });
  }

});
