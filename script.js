/* ============================================
   もしもしライフライン LP - Script
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initFadeIn();
  initFAQ();
  initFloatingCTA();
  initSmoothScroll();
});

/* --- Fade In on Scroll (Intersection Observer) --- */
function initFadeIn() {
  const targets = document.querySelectorAll('.fade-in');
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  targets.forEach((target) => observer.observe(target));
}

/* --- FAQ Accordion --- */
function initFAQ() {
  const items = document.querySelectorAll('.faq__item');

  items.forEach((item) => {
    const button = item.querySelector('.faq__question');
    const answer = item.querySelector('.faq__answer');

    button.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      // Close all other items
      items.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove('is-open');
          const otherAnswer = otherItem.querySelector('.faq__answer');
          const otherButton = otherItem.querySelector('.faq__question');
          otherAnswer.hidden = true;
          otherButton.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current item
      if (isOpen) {
        item.classList.remove('is-open');
        answer.hidden = true;
        button.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('is-open');
        answer.hidden = false;
        button.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* --- Floating CTA show/hide --- */
function initFloatingCTA() {
  const floatingCta = document.getElementById('floating-cta');
  const hero = document.getElementById('hero');
  if (!floatingCta || !hero) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          floatingCta.classList.remove('is-visible');
        } else {
          floatingCta.classList.add('is-visible');
        }
      });
    },
    {
      threshold: 0.1,
    }
  );

  observer.observe(hero);
}

/* --- Smooth Scroll for anchor links --- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const headerHeight = document.querySelector('.header').offsetHeight;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth',
      });
    });
  });
}
