/* ===== Main JavaScript for Bengkel Fas Bekasi ===== */

document.addEventListener('DOMContentLoaded', function() {
    // ===== Loading Animation =====
    const body = document.body;
    body.classList.add('loaded');

    // ===== Mobile Menu Toggle =====
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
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
                    messages.push(`${fieldName} wajib diisi!`);
                }
            });

            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (data.email && !emailRegex.test(data.email)) {
                isValid = false;
                messages.push('Format email tidak valid!');
            }

            // Validate phone (Indonesian format)
            const phoneRegex = /^[\d\s\-\+\(\)]{7,}$/;
            if (data.phone && !phoneRegex.test(data.phone)) {
                isValid = false;
                messages.push('Nomor telepon tidak valid!');
            }

            if (!isValid) {
                alert('Error:\n' + messages.join('\n'));
                return;
            }

            // Show success message (frontend only — no backend yet)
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
