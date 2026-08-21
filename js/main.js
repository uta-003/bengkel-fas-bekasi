/* ===== Modern JavaScript for Bengkel Fas Bekasi ===== */

document.addEventListener('DOMContentLoaded', function() {
    // ===== Loading Animation =====
    const body = document.body;
    body.classList.add('loaded');

    // ===== Navbar Scroll Effect =====
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 20) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // ===== Scroll-to-Top Button =====
    const scrollTopBtn = document.querySelector('.scroll-top');
    if (scrollTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 400) {
                scrollTopBtn.classList.add('show');
            } else {
                scrollTopBtn.classList.remove('show');
            }
        });

        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ===== Mobile Menu Toggle =====
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
            // Prevent body scroll when menu is open
            body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                body.style.overflow = '';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                body.style.overflow = '';
            }
        });
    }

    // ===== Smooth Scrolling for Anchor Links =====
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ===== Entrance Animation (Intersection Observer) =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
    };

    const observer = new IntersectionObserver(function(entries, obs) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with animate-on-scroll class
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach(el => {
        observer.observe(el);
    });

    // ===== Staggered Animation for Grid Items =====
    const staggerContainers = document.querySelectorAll('.services-grid, .about-stats, .footer-content');
    staggerContainers.forEach(container => {
        const items = container.querySelectorAll('.animate-on-scroll');
        items.forEach((item, index) => {
            item.style.transitionDelay = (index * 0.1) + 's';
        });
    });

    // ===== Form Validation =====
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Gather form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);

            // Simple validation
            const required = ['name', 'email', 'phone', 'message'];
            let isValid = true;
            let messages = [];

            required.forEach(field => {
                const value = data[field] || '';
                if (!value.trim()) {
                    isValid = false;
                    const fieldName = field.charAt(0).toUpperCase() + field.slice(1);
                    messages.push(fieldName + ' wajib diisi!');
                }
            });

            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (data.email && !emailRegex.test(data.email)) {
                isValid = false;
                messages.push('Format email tidak valid!');
            }

            // Validate phone (Indonesian format)
            const phoneRegex = /^[\d\s\-+\(\)]{7,}$/;
            if (data.phone && !phoneRegex.test(data.phone)) {
                isValid = false;
                messages.push('Nomor telepon tidak valid!');
            }

            if (!isValid) {
                alert('Peringatan:\n' + messages.join('\n'));
                return;
            }

            // Show success message (frontend only)
            alert('Terima kasih! Pesan Anda telah terkirim. Kami akan menghubungi Anda segera.');
            this.reset();
        });
    }

    // ===== Current Year in Footer =====
    const yearSpan = document.querySelector('#current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
