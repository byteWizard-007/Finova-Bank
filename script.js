/* ==========================================================================
   FINOVA BANK - INTERACTIVE ENGINE (script.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Preloader dismissal
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            preloader.style.opacity = '0';
            setTimeout(() => preloader.style.display = 'none', 500);
        });
        // Fallback safely if window load already fired
        if (document.readyState === 'complete') {
            preloader.style.opacity = '0';
            setTimeout(() => preloader.style.display = 'none', 500);
        }
    }

    // 2. Sticky Active Navbar Logic
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Back To Top Visibility Toggle
        const backToTop = document.getElementById('backToTop');
        if (backToTop) {
            if (window.scrollY > 600) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        }
    });

    // 3. Mobile Responsive Menu
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Basic animation transformation for hamburger lines
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = navMenu.classList.contains('active') ? 'rotate(45deg) translate(6px, 6px)' : 'none';
            spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
            spans[2].style.transform = navMenu.classList.contains('active') ? 'rotate(-45deg) translate(6px, -6px)' : 'none';
        });
    }

    // 4. Scroll Reveal Engine
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            if (elementTop < windowHeight - 100) {
                el.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial activation execution

    // 5. Statistics Numeric Counter Animation
    const counters = document.querySelectorAll('.counter');
    let countersAnimated = false;

    const animateCounters = () => {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const speed = 200; // Lower numbers equal faster execution
            const increment = target / speed;

            const updateCount = () => {
                const current = parseInt(counter.innerText);
                if (current < target) {
                    counter.innerText = Math.ceil(current + increment);
                    setTimeout(updateCount, 10);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Tracking activation window for statistics
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        window.addEventListener('scroll', () => {
            const sectionPos = statsSection.getBoundingClientRect().top;
            const screenPos = window.innerHeight;
            if (sectionPos < screenPos && !countersAnimated) {
                animateCounters();
                countersAnimated = true;
            }
        });
    }

    // 6. Accordion Interactivity (FAQ Matrix)
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(i => i.classList.remove('active'));
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // 7. Auto Sliding Testimonials Carousel
    const slides = document.querySelectorAll('.testimonial-slide');
    if (slides.length > 0) {
        let currentSlide = 0;
        const nextSlide = () => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        };
        setInterval(nextSlide, 5000); // Transitions structural slider configuration every 5 seconds
    }

    // 8. Contact Form Verification Mechanics
    const contactForm = document.getElementById('finovaContactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            const message = document.getElementById('message');

            // Reset dynamic borders
            [name, email, phone, message].forEach(input => input.style.borderColor = '#E2E8F0');

            if (name.value.trim() === '') {
                name.style.borderColor = '#FC8181';
                isValid = false;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
                email.style.borderColor = '#FC8181';
                isValid = false;
            }
            if (!/^\+?[0-9\s\-]{10,15}$/.test(phone.value.trim())) {
                phone.style.borderColor = '#FC8181';
                isValid = false;
            }
            if (message.value.trim() === '') {
                message.style.borderColor = '#FC8181';
                isValid = false;
            }

            if (isValid) {
                alert('Thank you for contacting Finova Bank! Your inquiry has been safely received.');
                contactForm.reset();
            } else {
                alert('Please check the highlighted entry parameters to ensure valid formatting data.');
            }
        });
    }
});

// Dynamic utility framework linking to standard container operations
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}