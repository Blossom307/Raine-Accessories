/* ==========================
   SCRIPT.JS
   INTERACTIVITY FOR LANDING PAGE
========================== */

/* ==========================
   MOBILE HAMBURGER MENU TOGGLE
========================== */
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Animate hamburger
    hamburger.classList.toggle('toggle');
});

/* Optional: Close menu when clicking a link (for mobile) */
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        if(navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('toggle');
        }
    });
});

/* ==========================
   SCROLL-TRIGGERED FADE-IN
========================== */
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver((entries, appearOnScroll) => {
    entries.forEach(entry => {
        if(!entry.isIntersecting) return;
        entry.target.style.animation = 'fadeInUp 1s forwards';
        appearOnScroll.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

/* ==========================
   GALLERY LIGHTBOX MODAL
========================== */
const galleryItems = document.querySelectorAll('.gallery-item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox .close');

// Open lightbox
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        lightbox.style.display = 'flex';
        lightboxImg.src = item.src;
        lightboxImg.alt = item.alt;
        lightbox.setAttribute('aria-hidden', 'false');
    });
});

// Close lightbox
lightboxClose.addEventListener('click', () => {
    lightbox.style.display = 'none';
    lightbox.setAttribute('aria-hidden', 'true');
});

// Close lightbox when clicking outside the image
lightbox.addEventListener('click', (e) => {
    if(e.target === lightbox) {
        lightbox.style.display = 'none';
        lightbox.setAttribute('aria-hidden', 'true');
    }
});

// Keyboard accessibility for lightbox
document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && lightbox.style.display === 'flex') {
        lightbox.style.display = 'none';
        lightbox.setAttribute('aria-hidden', 'true');
    }
});

/* ==========================
   FORM ENHANCEMENTS
========================== */
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');

formInputs.forEach(input => {
    // Add/remove active class for floating label
    input.addEventListener('focus', () => {
        input.parentNode.classList.add('active');
    });
    input.addEventListener('blur', () => {
        if(input.value === '') {
            input.parentNode.classList.remove('active');
        }
    });
});

/* ==========================
   OPTIONAL: SMOOTH SCROLL FOR NAV LINKS
========================== */
const navAnchors = document.querySelectorAll('.nav-links a');

navAnchors.forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetID = this.getAttribute('href').slice(1);
        const targetSection = document.getElementById(targetID);
        targetSection.scrollIntoView({ behavior: 'smooth' });
    });
});

/* ==========================
   ADDITIONAL ACCESSIBILITY
========================== */
// Set ARIA roles for lightbox
lightbox.setAttribute('role', 'dialog');
lightbox.setAttribute('aria-hidden', 'true');
lightbox.setAttribute('aria-label', 'Gallery Image Modal');

// Ensure hamburger is accessible
hamburger.setAttribute('aria-label', 'Toggle navigation menu');
hamburger.setAttribute('aria-expanded', 'false');

hamburger.addEventListener('click', () => {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true' || false;
    hamburger.setAttribute('aria-expanded', !expanded);
});



// Animate hero immediately on page load
window.addEventListener('load', () => {
    const hero = document.querySelector('.hero-section.fade-slide');
    if(hero) hero.classList.add('show');
});

// Scroll-triggered fade-slide for sections
const fadeElements = document.querySelectorAll('.fade-slide');

const fadeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('show'); // Trigger CSS
            observer.unobserve(entry.target);   // Only animate once
        }
    });
}, {
    threshold: 0.15,         // Trigger earlier for faster feel
    rootMargin: "0px 0px -30px 0px" // Slight offset for smooth appearance
});

fadeElements.forEach(el => fadeObserver.observe(el));

