/* ============================================
   MURTUZA HUSSAIN — PORTFOLIO JAVASCRIPT
   script.js
   ============================================ */

/* ---- 1. DARK / LIGHT THEME TOGGLE ---- */
const themeBtn  = document.getElementById('themeToggle');
const htmlEl    = document.documentElement;
let isDark      = true;

// Remember preference across page refreshes
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  isDark = false;
  htmlEl.setAttribute('data-theme', 'light');
  themeBtn.textContent = '☀️';
}

themeBtn.addEventListener('click', () => {
  isDark = !isDark;
  const theme = isDark ? 'dark' : 'light';
  htmlEl.setAttribute('data-theme', theme);
  themeBtn.textContent = isDark ? '🌙' : '☀️';
  localStorage.setItem('theme', theme);
});


/* ---- 2. HAMBURGER MOBILE MENU ---- */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

// Close menu when any nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }
});


/* ---- 3. ACTIVE NAV LINK ON SCROLL ---- */
const sections    = document.querySelectorAll('section[id]');
const navLinkEls  = document.querySelectorAll('.nav-links a');

const activeSectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinkEls.forEach(link => {
          link.classList.toggle(
            'active-link',
            link.getAttribute('href') === '#' + entry.target.id
          );
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach(sec => activeSectionObserver.observe(sec));


/* ---- 4. SKILL BAR ANIMATION ON SCROLL ---- */
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.skill-bar').forEach(bar => {
          const width = bar.dataset.width;
          bar.style.transform = `scaleX(${width})`;
        });
        // Unobserve after animating once
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

document.querySelectorAll('.skill-group').forEach(group => {
  skillObserver.observe(group);
});


/* ---- 5. PROJECT FILTER SYSTEM ---- */
const filterBtns  = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;

      if (match) {
        card.style.display   = 'block';
        card.style.animation = 'fadeUp 0.4s ease both';
      } else {
        card.style.display = 'none';
      }
    });
  });
});


/* ---- 6. CONTACT FORM HANDLER ---- */
const contactForm   = document.getElementById('contactForm');
const formSuccess   = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Show success message
  formSuccess.style.display = 'block';

  // Reset form fields
  contactForm.reset();

  // Hide success message after 4 seconds
  setTimeout(() => {
    formSuccess.style.display = 'none';
  }, 4000);
});


/* ---- 7. SCROLL FADE-IN ANIMATION ---- */
const fadeItems = document.querySelectorAll(
  '.project-card, .exp-item, .about-card, .skill-group, .contact-info-item'
);

// Add fade-item class to all target elements
fadeItems.forEach(el => el.classList.add('fade-item'));

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger the animations slightly
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 60);
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

fadeItems.forEach(el => fadeObserver.observe(el));


/* ---- 8. NAVBAR SCROLL SHADOW ---- */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.3)';
  } else {
    navbar.style.boxShadow = 'none';
  }
}, { passive: true });


/* ---- 9. SMOOTH SCROLL FOR ALL ANCHOR LINKS ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navHeight = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--nav-h')
      ) || 64;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});