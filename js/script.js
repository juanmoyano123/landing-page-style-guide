/*
 * Landing Page Style Guide - JavaScript
 * Interactive features, animations, and dark mode
 */

// ========================================
// DOM CONTENT LOADED
// ========================================

document.addEventListener('DOMContentLoaded', function() {

    // Initialize all features
    initSmoothScrolling();
    initScrollReveal();
    initBackToTop();
    initDarkMode();
    initNavbarScrollEffect();
    initPricingToggle();
    initFormValidation();
    initTooltips();

    console.log('Style Guide loaded successfully! 🎨');
});

// ========================================
// SMOOTH SCROLLING
// ========================================

function initSmoothScrolling() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Ignore toggle buttons and other # links
            if (href === '#' || !href.startsWith('#')) return;

            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                e.preventDefault();

                // Calculate offset for sticky navbar
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// SCROLL REVEAL ANIMATIONS
// ========================================

function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');

    if (revealElements.length === 0) return;

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Optionally unobserve after revealing
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(element => {
        observer.observe(element);
    });
}

// ========================================
// BACK TO TOP BUTTON
// ========================================

function initBackToTop() {
    const backToTopButton = document.getElementById('backToTop');

    if (!backToTopButton) return;

    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopButton.style.display = 'block';
            setTimeout(() => {
                backToTopButton.style.opacity = '1';
            }, 10);
        } else {
            backToTopButton.style.opacity = '0';
            setTimeout(() => {
                backToTopButton.style.display = 'none';
            }, 300);
        }
    });

    // Scroll to top on click
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Add transition style
    backToTopButton.style.transition = 'opacity 0.3s ease';
}

// ========================================
// DARK MODE TOGGLE
// ========================================

function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');

    if (!darkModeToggle) return;

    // Check for saved preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    // Set initial theme
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        enableDarkMode();
    }

    // Toggle dark mode
    darkModeToggle.addEventListener('click', function() {
        if (document.documentElement.getAttribute('data-bs-theme') === 'dark') {
            disableDarkMode();
        } else {
            enableDarkMode();
        }
    });

    function enableDarkMode() {
        document.documentElement.setAttribute('data-bs-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        updateDarkModeButton(true);
    }

    function disableDarkMode() {
        document.documentElement.setAttribute('data-bs-theme', 'light');
        localStorage.setItem('theme', 'light');
        updateDarkModeButton(false);
    }

    function updateDarkModeButton(isDark) {
        const icon = darkModeToggle.querySelector('i');
        if (icon) {
            icon.className = isDark ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
        }
    }
}

// ========================================
// NAVBAR SCROLL EFFECT
// ========================================

function initNavbarScrollEffect() {
    const navbar = document.querySelector('.navbar');

    if (!navbar) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });
}

// ========================================
// PRICING TOGGLE (Monthly/Yearly)
// ========================================

function initPricingToggle() {
    const monthlyToggle = document.getElementById('monthly');
    const yearlyToggle = document.getElementById('yearly');

    if (!monthlyToggle || !yearlyToggle) return;

    const pricing = {
        starter: { monthly: 29, yearly: 23 },
        professional: { monthly: 79, yearly: 63 }
    };

    function updatePricing(isYearly) {
        // Find pricing elements and update them
        const priceElements = document.querySelectorAll('[data-price]');

        priceElements.forEach(element => {
            const plan = element.getAttribute('data-price');
            if (pricing[plan]) {
                const price = isYearly ? pricing[plan].yearly : pricing[plan].monthly;
                element.textContent = '$' + price;
            }
        });

        // Add visual feedback
        const cards = document.querySelectorAll('.pricing-card');
        cards.forEach(card => {
            card.style.transform = 'scale(0.98)';
            setTimeout(() => {
                card.style.transform = 'scale(1)';
            }, 150);
        });
    }

    monthlyToggle.addEventListener('change', function() {
        if (this.checked) updatePricing(false);
    });

    yearlyToggle.addEventListener('change', function() {
        if (this.checked) updatePricing(true);
    });
}

// ========================================
// FORM VALIDATION
// ========================================

function initFormValidation() {
    // Get all forms with validation
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            event.preventDefault();

            // Check if form is valid
            if (!form.checkValidity()) {
                event.stopPropagation();
                form.classList.add('was-validated');
                return false;
            }

            // Form is valid - show success message
            showSuccessMessage(form);

            // Reset form after short delay
            setTimeout(() => {
                form.reset();
                form.classList.remove('was-validated');
            }, 2000);
        });

        // Real-time validation feedback
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                if (this.value.trim() !== '') {
                    if (this.checkValidity()) {
                        this.classList.remove('is-invalid');
                        this.classList.add('is-valid');
                    } else {
                        this.classList.remove('is-valid');
                        this.classList.add('is-invalid');
                    }
                }
            });

            // Remove validation classes on input
            input.addEventListener('input', function() {
                this.classList.remove('is-valid', 'is-invalid');
            });
        });
    });
}

function showSuccessMessage(form) {
    // Create success alert
    const alert = document.createElement('div');
    alert.className = 'alert alert-success alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3';
    alert.style.zIndex = '9999';
    alert.innerHTML = `
        <i class="bi bi-check-circle-fill me-2"></i>
        <strong>¡Éxito!</strong> El formulario se ha enviado correctamente.
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(alert);

    // Auto remove after 3 seconds
    setTimeout(() => {
        alert.remove();
    }, 3000);
}

// ========================================
// INITIALIZE BOOTSTRAP TOOLTIPS
// ========================================

function initTooltips() {
    // Initialize all tooltips
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

// ========================================
// NAVBAR ACTIVE STATE
// ========================================

// Update active nav link based on scroll position
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= (sectionTop - 100)) {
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

// ========================================
// ANIMATE ON SCROLL (Custom Implementation)
// ========================================

class AnimateOnScroll {
    constructor(selector, options = {}) {
        this.elements = document.querySelectorAll(selector);
        this.options = {
            threshold: options.threshold || 0.1,
            rootMargin: options.rootMargin || '0px 0px -50px 0px',
            animationClass: options.animationClass || 'animate-fadeInUp',
            once: options.once !== undefined ? options.once : true
        };

        this.init();
    }

    init() {
        const observer = new IntersectionObserver(
            this.handleIntersection.bind(this),
            {
                threshold: this.options.threshold,
                rootMargin: this.options.rootMargin
            }
        );

        this.elements.forEach(element => {
            observer.observe(element);
        });
    }

    handleIntersection(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add(this.options.animationClass);

                if (this.options.once) {
                    observer.unobserve(entry.target);
                }
            } else if (!this.options.once) {
                entry.target.classList.remove(this.options.animationClass);
            }
        });
    }
}

// Apply animations to specific elements
setTimeout(() => {
    new AnimateOnScroll('.component-showcase', {
        animationClass: 'animate-fadeInUp',
        once: true
    });
}, 100);

// ========================================
// COPY CODE FUNCTIONALITY (Future Enhancement)
// ========================================

function initCopyCode() {
    const codeBlocks = document.querySelectorAll('pre code');

    codeBlocks.forEach(block => {
        const button = document.createElement('button');
        button.className = 'btn btn-sm btn-outline-secondary position-absolute top-0 end-0 m-2';
        button.innerHTML = '<i class="bi bi-clipboard"></i> Copy';

        button.addEventListener('click', function() {
            const code = block.textContent;
            navigator.clipboard.writeText(code).then(() => {
                button.innerHTML = '<i class="bi bi-check"></i> Copied!';
                button.classList.add('btn-success');
                button.classList.remove('btn-outline-secondary');

                setTimeout(() => {
                    button.innerHTML = '<i class="bi bi-clipboard"></i> Copy';
                    button.classList.remove('btn-success');
                    button.classList.add('btn-outline-secondary');
                }, 2000);
            });
        });

        if (block.parentElement.style.position !== 'relative') {
            block.parentElement.style.position = 'relative';
        }
        block.parentElement.appendChild(button);
    });
}

// ========================================
// PERFORMANCE: LAZY LOADING IMAGES
// ========================================

function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ========================================
// KEYBOARD NAVIGATION ENHANCEMENTS
// ========================================

// ESC key to close modals, menus, etc.
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // Close any open Bootstrap modals
        const modals = document.querySelectorAll('.modal.show');
        modals.forEach(modal => {
            const bsModal = bootstrap.Modal.getInstance(modal);
            if (bsModal) bsModal.hide();
        });

        // Close any open dropdowns
        const dropdowns = document.querySelectorAll('.dropdown-menu.show');
        dropdowns.forEach(dropdown => {
            dropdown.classList.remove('show');
        });
    }
});

// ========================================
// CONSOLE EASTER EGG
// ========================================

console.log('%c🎨 Landing Page Style Guide', 'font-size: 20px; font-weight: bold; color: #667eea;');
console.log('%cBuilt with Bootstrap 5.3.8 & ❤️', 'font-size: 12px; color: #764ba2;');
console.log('%cInspired by modern design systems', 'font-size: 10px; color: #666;');
console.log('');
console.log('Want to explore the code? Check out the repository! 🚀');
