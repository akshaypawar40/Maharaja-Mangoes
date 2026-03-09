/* =============================================
   SCRIPT.JS – Alphonso Mango Business Website
   Interactions: Navbar, Hamburger, Scroll FX,
   WhatsApp Form Submission
   ============================================= */

'use strict';

/* ---- Navbar scroll effect ---- */
const navbar = document.getElementById('navbar');

function handleScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll(); // Run on load

/* ---- Mobile Hamburger ---- */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close nav on scroll
window.addEventListener('scroll', () => {
  if (navLinks.classList.contains('open')) {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  }
}, { passive: true });

function closeNav() {
  hamburger.classList.remove('active');
  navLinks.classList.remove('open');
}

/* ---- Smooth Scroll for anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navbarH = navbar.offsetHeight;
      const top = target.getBoundingClientRect().top + window.pageYOffset - navbarH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ---- Scroll Animations (Intersection Observer) ---- */
const animateEls = document.querySelectorAll('[data-animate]');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      // Stagger animations inside same parent
      const siblings = Array.from(entry.target.parentElement.querySelectorAll('[data-animate]'));
      const delay    = siblings.indexOf(entry.target) * 100;
      setTimeout(() => {
        entry.target.classList.add('animated');
      }, delay);
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

animateEls.forEach(el => observer.observe(el));

/* ---- WhatsApp Inquiry Form Submission ---- */
const inquiryForm = document.getElementById('inquiryForm');

inquiryForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const phone   = document.getElementById('phone').value.trim();
  const address = document.getElementById('address').value.trim();
  const product = document.getElementById('product').value;
  const message = document.getElementById('message').value.trim();

  if (!name || !phone || !address || !message) {
    showToast('⚠️ Please fill in all required fields.', 'warning');
    return;
  }

  // Build WhatsApp message
  let waText = `Hello Akshay! 👋\n\n`;
  waText += `*Name:* ${name}\n`;
  waText += `*Phone:* ${phone}\n`;
  waText += `*Delivery Address:* ${address}\n`;
  if (product) waText += `*Interested In:* ${product}\n`;
  waText += `\n*Message:*\n${message}`;

  const encoded = encodeURIComponent(waText);
  const waUrl   = `https://wa.me/919768146931?text=${encoded}`;

  // Open WhatsApp
  window.open(waUrl, '_blank', 'noopener,noreferrer');

  showToast('✅ Opening WhatsApp with your message!', 'success');
  inquiryForm.reset();
});

/* ---- Toast Notification ---- */
function showToast(msg, type = 'success') {
  // Remove existing toasts
  document.querySelectorAll('.toast-notif').forEach(t => t.remove());

  const toast = document.createElement('div');
  toast.className = 'toast-notif';
  toast.textContent = msg;

  Object.assign(toast.style, {
    position:       'fixed',
    bottom:         '5rem',
    left:           '50%',
    transform:      'translateX(-50%) translateY(20px)',
    background:     type === 'success' ? '#25D366' : '#F5A623',
    color:          '#fff',
    padding:        '0.75rem 1.5rem',
    borderRadius:   '50px',
    fontFamily:     "'Outfit', sans-serif",
    fontWeight:     '600',
    fontSize:       '0.95rem',
    zIndex:         '9999',
    boxShadow:      '0 6px 24px rgba(0,0,0,0.2)',
    opacity:        '0',
    transition:     'opacity 0.3s ease, transform 0.3s ease',
    pointerEvents:  'none',
    whiteSpace:     'nowrap',
    maxWidth:       '90vw',
    textAlign:      'center',
  });

  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity  = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity   = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

/* ---- Floating WhatsApp button – hide when footer is visible ---- */
const floatingWa = document.querySelector('.floating-wa');
const footer     = document.querySelector('.footer');

if (floatingWa && footer) {
  const footerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      floatingWa.style.opacity    = entry.isIntersecting ? '0' : '1';
      floatingWa.style.pointerEvents = entry.isIntersecting ? 'none' : 'all';
    });
  }, { threshold: 0.1 });

  footerObserver.observe(footer);
}

/* ---- Product card image error fallback ---- */
document.querySelectorAll('.product-img-wrap img').forEach(img => {
  img.addEventListener('error', function () {
    this.style.objectFit = 'contain';
    this.style.background = '#FFF8E1';
    this.style.padding = '2rem';
    this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='80'%3E🥭%3C/text%3E%3C/svg%3E";
  });
});

console.log('%c🥭 Maharaja Alphonso – Premium Alphonso Mangoes Website', 'color:#F5A623;font-size:14px;font-weight:bold;');
