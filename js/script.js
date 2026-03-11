// ===== DOM Elements =====
const navbar = document.getElementById('navbar');
const themeToggle = document.getElementById('themeToggle');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const carouselDots = document.getElementById('carouselDots');
const typedTextElement = document.getElementById('typed-text');
const typingCursor = document.getElementById('typing-cursor');

// ===== Theme Toggle (Dark / Light Mode) =====
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
}

if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
}

document.addEventListener('DOMContentLoaded', initTheme);

// ===== Typing Animation =====
function typeText(options) {
    const {
        text,
        speed = 70,
        element,
        cursor,
        onComplete
    } = options;

    if (!element || !text) return;

    let index = 0;
    element.textContent = '';

    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        } else {
            if (typeof onComplete === 'function') onComplete();
        }
    }

    type();
}

// Start typing animation when hero is visible
document.addEventListener('DOMContentLoaded', () => {
    const heroText = "Hi, I'm Menna, a Full Stack Developer. I build seamless web experiences from frontend to backend.";
    
    if (typedTextElement && typingCursor) {
        setTimeout(() => {
            typeText({
                text: heroText,
                speed: 70,
                element: typedTextElement,
                cursor: typingCursor
            });
        }, 1200);
    }
});

// ===== Smooth Scroll =====
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        if (targetId === '#') return;

        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
});

// ===== Navbar Scroll Effect =====
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.pageYOffset > 50);
});

// ===== Mobile Menu Toggle =====
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
}

document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') &&
        !navMenu.contains(e.target) &&
        !navToggle.contains(e.target)) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ===== Scroll Reveal Animation =====
const revealElements = document.querySelectorAll(
    '.section-title, .about-content, .education-card, .experience-card, ' +
    '.skill-card, .project-card, .certificate-card, .service-card, .contact-info, .contact-form, .footer'
);

function revealOnScroll() {
    const windowHeight = window.innerHeight;
    const revealPoint = 120;

    revealElements.forEach((el) => {
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - revealPoint) {
            el.classList.add('revealed');
        }
    });
}

window.addEventListener('load', revealOnScroll);
window.addEventListener('scroll', revealOnScroll);

// ===== Feedback Carousel =====
const feedbackCards = document.querySelectorAll('.feedback-card');
let currentSlide = 0;
const totalSlides = feedbackCards.length;

if (carouselDots && totalSlides > 0) {
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('button');
        dot.classList.add('carousel-dot');
        dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
        dot.addEventListener('click', () => goToSlide(i));
        carouselDots.appendChild(dot);
    }
}

const dots = document.querySelectorAll('.carousel-dot');

function updateCarousel() {
    const slides = document.querySelector('.feedback-slides');
    if (slides) {
        slides.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    feedbackCards.forEach((card, i) => {
        card.classList.toggle('active', i === currentSlide);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}

function goToSlide(index) {
    currentSlide = (index + totalSlides) % totalSlides;
    updateCarousel();
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateCarousel();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateCarousel();
}

if (prevBtn) prevBtn.addEventListener('click', prevSlide);
if (nextBtn) nextBtn.addEventListener('click', nextSlide);

let carouselInterval = setInterval(nextSlide, 5000);

const feedbackSection = document.querySelector('.feedback-carousel');
if (feedbackSection) {
    feedbackSection.addEventListener('mouseenter', () => clearInterval(carouselInterval));
    feedbackSection.addEventListener('mouseleave', () => {
        carouselInterval = setInterval(nextSlide, 5000);
    });
}

updateCarousel();

// ===== Contact Form =====
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        if (!name.trim() || !email.trim() || !message.trim()) {
            alert('Please fill in all fields.');
            return;
        }

        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });
}

// ===== Active Nav Link on Scroll =====
const sections = document.querySelectorAll('section[id]');

function highlightNavOnScroll() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.style.color = '';
                link.style.background = '';
                link.style.borderBottom = '';
            });
            navLink.style.color = 'var(--text-primary)';
            navLink.style.background = 'var(--bg-card-hover)';
        }
    });
}

window.addEventListener('scroll', highlightNavOnScroll);
