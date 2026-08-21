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

    // ===== Booking Form -> WhatsApp =====
    const bookingForm = document.querySelector('#bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(this);
            const data = Object.fromEntries(formData);

            // Validation
            const required = ['nama', 'telepon', 'layanan', 'tanggal', 'jam'];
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

            // Basic phone validation
            const phoneDigits = (data.telepon || '').replace(/\D/g, '');
            if (phoneDigits.length < 9) {
                isValid = false;
                messages.push('Nomor WhatsApp tidak valid (min. 9 digit).');
            }

            if (!isValid) {
                alert('Peringatan:\n' + messages.join('\n'));
                return;
            }

            // Build WhatsApp message
            const nama = data.nama || '-';
            const telepon = data.telepon || '-';
            const layanan = data.layanan || '-';
            const kendaraan = data.kendaraan || '-';
            const tanggal = data.tanggal || '-';
            const jam = data.jam || '-';
            const pesan = data.pesan || '-';

            const text = 'Halo Bengkel Fas Bekasi,\nsaya ingin booking servis mobil.\n\n'
                + '• Nama: ' + nama + '\n'
                + '• No. WhatsApp: ' + telepon + '\n'
                + '• Layanan: ' + layanan + '\n'
                + '• Kendaraan: ' + kendaraan + '\n'
                + '• Tanggal: ' + tanggal + '\n'
                + '• Jam: ' + jam + '\n'
                + '• Catatan: ' + pesan;

            // Open WhatsApp with prefilled message
            const waNumber = '6281234567890';
            const url = 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(text);
            window.open(url, '_blank');

            // Show confirmation status
            const statusEl = document.querySelector('#booking-status');
            if (statusEl) {
                statusEl.style.display = 'block';
                statusEl.style.borderColor = 'rgba(16, 185, 129, 0.5)';
                statusEl.style.color = 'var(--accent)';
                statusEl.innerHTML = '✅ Permintaan booking Anda sudah disiapkan di WhatsApp. ' +
                    'Kirim pesan tersebut untuk konfirmasi jadwal Anda. Terima kasih!';
            }
        });
    }

    // ===== FAQ Accordion =====
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const q = item.querySelector('.faq-q');
        const a = item.querySelector('.faq-a');
        if (q && a) {
            q.addEventListener('click', function() {
                const isOpen = item.classList.contains('open');
                // Close all
                faqItems.forEach(other => {
                    other.classList.remove('open');
                    const oa = other.querySelector('.faq-a');
                    if (oa) oa.style.maxHeight = null;
                });
                // Open clicked if it wasn't open
                if (!isOpen) {
                    item.classList.add('open');
                    a.style.maxHeight = a.scrollHeight + 'px';
                }
            });
        }
    });

        // ===== Price Estimator Calculator =====
    const calcService = document.getElementById('calc-service');
    const calcCar = document.getElementById('calc-car');
    const calcAmount = document.getElementById('calc-amount');
    const calcNote = document.getElementById('calc-note');

    const serviceLabels = {
        oil: 'Ganti Oli + Filter',
        light: 'Servis Ringan',
        ac: 'Servis AC Mobil',
        electric: 'Servis Elektrikal',
        engine: 'Reparasi Mesin',
        body: 'Body Repair'
    };
    const carLabels = {
        compact: 'Compact (A/HB)',
        sedan: 'Sedan (D/E)',
        suv: 'SUV / Crossover',
        pickup: 'Pick-up'
    };
    const priceMatrix = {
        oil:      { compact: 280000, sedan: 350000, suv: 400000, pickup: 380000 },
        light:    { compact: 220000, sedan: 250000, suv: 290000, pickup: 270000 },
        ac:       { compact: 180000, sedan: 200000, suv: 240000, pickup: 220000 },
        electric: { compact: 130000, sedan: 150000, suv: 180000, pickup: 170000 },
        engine:   { compact: 420000, sedan: 500000, suv: 580000, pickup: 550000 },
        body:     { compact: 340000, sedan: 400000, suv: 480000, pickup: 450000 }
    };

    function formatRupiah(n) {
        return 'Rp ' + n.toLocaleString('id-ID');
    }
    function updateCalc() {
        if (!calcService || !calcCar) return;
        const s = calcService.value;
        const c = calcCar.value;
        const amount = priceMatrix[s][c];
        calcAmount.textContent = formatRupiah(amount);
        calcNote.textContent = 'Estimasi untuk ' + serviceLabels[s] + ' (' + carLabels[c] + ') — termasuk jasa, komponen ditambah terpisah.';
    }
    if (calcService && calcCar) {
        calcService.addEventListener('change', updateCalc);
        calcCar.addEventListener('change', updateCalc);
        updateCalc();
    }

    // ===== Current Year in Footer =====
    const yearSpan = document.querySelector('#current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
