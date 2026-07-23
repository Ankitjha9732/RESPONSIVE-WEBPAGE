// === Navbar scroll effect ===
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// === Scroll progress bar ===
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const percent = (window.scrollY / (h.scrollHeight - h.clientHeight)) * 100;
    progressBar.style.width = percent + '%';
});

// === Mobile menu ===
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const overlay = document.querySelector('.mobile-overlay');
const closeBtn = document.querySelector('.close-btn');

function openMenu() {
    hamburger.classList.add('active');
    mobileMenu.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeMenu() {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
}

hamburger.addEventListener('click', openMenu);
closeBtn.addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu);

document.querySelectorAll('.mobile-menu ul a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

// === Active nav link highlighting ===
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const top = section.offsetTop - 150;
        if (window.scrollY >= top) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// === Smooth scrolling ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// === Typing effect ===
const typingEl = document.getElementById('typing');
const phrases = ['We Design Bold Identities', 'We Build Digital Experiences', 'We Tell Your Story'];
let phraseIndex = 0, charIndex = 0, isDeleting = false;

function typeEffect() {
    const current = phrases[phraseIndex];
    if (isDeleting) {
        typingEl.textContent = current.substring(0, charIndex--);
        if (charIndex < 0) { isDeleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; }
    } else {
        typingEl.textContent = current.substring(0, charIndex++);
        if (charIndex > current.length) { isDeleting = true; }
    }
    const speed = isDeleting ? 40 : 80;
    setTimeout(typeEffect, speed);
}
typeEffect();

// === Scroll reveal (Intersection Observer) ===
const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// === Stagger skill badges ===
const skillBadges = document.querySelectorAll('.skill-badge');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const badge = entry.target;
            const delay = parseInt(badge.dataset.delay) || 0;
            setTimeout(() => {
                badge.style.opacity = '1';
                badge.style.transform = 'translateY(0) scale(1)';
            }, delay);
            skillObserver.unobserve(badge);
        }
    });
}, { threshold: 0.2 });

skillBadges.forEach(badge => {
    badge.style.opacity = '0';
    badge.style.transform = 'translateY(20px) scale(0.9)';
    badge.style.transition = 'opacity 0.5s, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
    skillObserver.observe(badge);
});

// === Counter animation ===
const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.dataset.target);
            const increment = Math.ceil(target / 40);
            let current = 0;

            function updateCounter() {
                current += increment;
                if (current >= target) {
                    el.textContent = target;
                    return;
                }
                el.textContent = current;
                requestAnimationFrame(() => setTimeout(updateCounter, 30));
            }
            updateCounter();
            counterObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });

counters.forEach(c => counterObserver.observe(c));

// === Back to top button ===
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 400);
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// === Ripple effect on buttons ===
document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255,255,255,0.35);
            width: 60px;
            height: 60px;
            left: ${e.clientX - rect.left - 30}px;
            top: ${e.clientY - rect.top - 30}px;
            pointer-events: none;
            transform: scale(0);
            animation: rippleAnim 0.6s ease-out forwards;
        `;
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 700);
    });
});

// === Parallax in hero ===
window.addEventListener('scroll', () => {
    const hero = document.getElementById('hero');
    if (!hero) return;
    const offset = window.scrollY * 0.3;
    hero.style.backgroundPositionY = -offset + 'px';
});

// === Floating shape movement ===
document.addEventListener('mousemove', (e) => {
    const shapes = document.querySelectorAll('.floating-shape');
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    shapes.forEach((shape, i) => {
        shape.style.transform = `translate(${x * (i+1)}px, ${y * (i+1)}px)`;
    });
});