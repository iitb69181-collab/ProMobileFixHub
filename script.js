// ============================================================================
// MOBILE ADDA - JAVASCRIPT
// Modern, Interactive, Responsive Website
// ============================================================================

// ============================================================================
// PRELOADER
// ============================================================================
document.addEventListener('DOMContentLoaded', function() {
    // Remove preloader after page loads
    setTimeout(() => {
        const preloader = document.querySelector('.preloader');
        if (preloader) {
            preloader.classList.add('hidden');
        }
    }, 1000);
});

// ============================================================================
// MOBILE MENU TOGGLE
// ============================================================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    updateHamburgerIcon();
});

// Close menu when link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        updateHamburgerIcon();
    });
});

// Update hamburger icon
function updateHamburgerIcon() {
    const spans = hamburger.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(8px, 8px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
        navMenu.classList.remove('active');
        updateHamburgerIcon();
    }
});

// ============================================================================
// SMOOTH SCROLLING
// ============================================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// ============================================================================
// SCROLL TO TOP BUTTON
// ============================================================================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================================================
// ANIMATED COUNTERS
// ============================================================================
const counters = document.querySelectorAll('.stat-number');
let counterStarted = false;

function startCounters() {
    counters.forEach(counter => {
        const target = parseInt(counter.dataset.target);
        const increment = target / 100;
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                setTimeout(updateCounter, 30);
            } else {
                counter.textContent = target + (counter.dataset.target > 100 ? '' : '');
            }
        };

        updateCounter();
    });
}

// Start counters when section is in view
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !counterStarted) {
            counterStarted = true;
            startCounters();
        }
    });
}, observerOptions);

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    observer.observe(heroStats);
}

// ============================================================================
// FAQ ACCORDION
// ============================================================================
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', function() {
        const faqItem = this.parentElement;
        const isActive = faqItem.classList.contains('active');

        // Close all other items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });

        // Toggle current item
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// ============================================================================
// BOOKING FORM SUBMISSION
// ============================================================================
const bookingForm = document.getElementById('bookingForm');

// Device models by brand
const deviceModels = {
    'iPhone': [
        'iPhone 12', 'iPhone 12 Pro', 'iPhone 12 Pro Max', 'iPhone 12 mini',
        'iPhone 13', 'iPhone 13 Pro', 'iPhone 13 Pro Max', 'iPhone 13 mini',
        'iPhone 14', 'iPhone 14 Pro', 'iPhone 14 Pro Max', 'iPhone 14 Plus',
        'iPhone 15', 'iPhone 15 Pro', 'iPhone 15 Pro Max', 'iPhone 15 Plus',
        'iPhone SE (2nd gen)', 'iPhone SE (3rd gen)', 'iPhone 11', 'iPhone 11 Pro', 'iPhone 11 Pro Max',
        'iPhone XR', 'iPhone XS', 'iPhone XS Max', 'iPhone X', 'iPhone 8', 'iPhone 8 Plus'
    ],
    'Samsung': [
        'Galaxy S23', 'Galaxy S23+', 'Galaxy S23 Ultra',
        'Galaxy S22', 'Galaxy S22+', 'Galaxy S22 Ultra',
        'Galaxy S21', 'Galaxy S21+', 'Galaxy S21 Ultra',
        'Galaxy S20', 'Galaxy S20+', 'Galaxy S20 Ultra',
        'Galaxy A54', 'Galaxy A34', 'Galaxy A14',
        'Galaxy M34', 'Galaxy M14', 'Galaxy F54',
        'Galaxy Note 20', 'Galaxy Note 20 Ultra',
        'Galaxy Z Fold 5', 'Galaxy Z Flip 5'
    ],
    'OnePlus': [
        'OnePlus 11', 'OnePlus 11R',
        'OnePlus 10 Pro', 'OnePlus 10T',
        'OnePlus 9', 'OnePlus 9 Pro',
        'OnePlus 8', 'OnePlus 8 Pro', 'OnePlus 8T',
        'OnePlus Nord CE 3', 'OnePlus Nord 3', 'OnePlus Nord N30'
    ],
    'Redmi': [
        'Redmi Note 12', 'Redmi Note 12 Pro', 'Redmi Note 12 Pro+',
        'Redmi Note 11', 'Redmi Note 11 Pro', 'Redmi Note 11 Pro+',
        'Redmi 12', 'Redmi 12C',
        'Redmi A2', 'Redmi A2+', 'Redmi 10', 'Redmi 10A'
    ],
    'Realme': [
        'Realme 11 Pro', 'Realme 11 Pro+', 'Realme 11',
        'Realme 10', 'Realme 10 Pro', 'Realme 10 Pro+',
        'Realme 9', 'Realme 9 Pro', 'Realme 9 Pro+',
        'Realme Narzo 60', 'Realme Narzo 50', 'Realme Narzo 50A'
    ],
    'Oppo': [
        'Oppo Reno 10', 'Oppo Reno 10 Pro', 'Oppo Reno 10 Pro+',
        'Oppo A98', 'Oppo A78', 'Oppo A58',
        'Oppo F23', 'Oppo F21 Pro', 'Oppo Find X6 Pro'
    ],
    'Vivo': [
        'Vivo V29', 'Vivo V29 Pro', 'Vivo V27',
        'Vivo Y100', 'Vivo Y78', 'Vivo Y36',
        'Vivo S17', 'Vivo S17 Pro', 'Vivo X90'
    ],
    'Google Pixel': [
        'Pixel 8', 'Pixel 8 Pro',
        'Pixel 7', 'Pixel 7 Pro', 'Pixel 7a',
        'Pixel 6', 'Pixel 6 Pro', 'Pixel 6a',
        'Pixel 5', 'Pixel 5a', 'Pixel 4a'
    ],
    'Other': ['Other']
};

// Populate model select based on brand
const brandSelect = document.getElementById('brand');
const modelSelect = document.getElementById('model');

brandSelect.addEventListener('change', function() {
    const selectedBrand = this.value;
    modelSelect.innerHTML = '<option value="">Select Model</option>';
    
    if (selectedBrand && deviceModels[selectedBrand]) {
        deviceModels[selectedBrand].forEach(model => {
            const option = document.createElement('option');
            option.value = model;
            option.textContent = model;
            modelSelect.appendChild(option);
        });
    }
});

if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            brand: document.getElementById('brand').value,
            model: document.getElementById('model').value,
            problem: document.getElementById('problem').value,
            description: document.getElementById('description').value,
            address: document.getElementById('address').value
        };

        // Validate form
        if (!validateForm(formData)) {
            showNotification('Please fill all fields correctly', 'error');
            return;
        }

        // Show loading state
        const submitBtn = bookingForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Booking...';

        // Simulate form submission
        setTimeout(() => {
            // Create WhatsApp message
            const message = `*Mobile Repair Booking Request*\n\n` +
                `Name: ${formData.name}\n` +
                `Phone: ${formData.phone}\n` +
                `Device: ${formData.brand} ${formData.model}\n` +
                `Problem: ${formData.problem}\n` +
                `Description: ${formData.description}\n` +
                `Address: ${formData.address}`;

            // Send via WhatsApp
            const whatsappUrl = `https://wa.me/+918637044071?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');

            // Reset form
            bookingForm.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;

            showNotification('Booking request sent successfully!', 'success');
        }, 1000);
    });
}

// Form validation
function validateForm(data) {
    if (!data.name.trim() || data.name.trim().length < 2) return false;
    if (!data.phone.trim() || !/^\d{10}$/.test(data.phone.trim())) return false;
    if (!data.brand) return false;
    if (!data.model) return false;
    if (!data.problem) return false;
    if (!data.description.trim()) return false;
    if (!data.address.trim()) return false;
    return true;
}

// ============================================================================
// NOTIFICATIONS
// ============================================================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#25D366' : type === 'error' ? '#FF4444' : '#2196F3'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 9999;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================================================
const animationElements = document.querySelectorAll(
    '.service-card, .feature-item, .review-card, .info-card'
);

const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            animationObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

animationElements.forEach(el => {
    animationObserver.observe(el);
});

// Add fadeInUp animation
const fadeInUpStyle = document.createElement('style');
fadeInUpStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(fadeInUpStyle);

// ============================================================================
// LAZY LOADING FOR IMAGES
// ============================================================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================================================
// NAVBAR SCROLL EFFECT
// ============================================================================
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset;

    if (scrollTop > 100) {
        navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.12)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
    }

    lastScrollTop = scrollTop;
});

// ============================================================================
// FORM INPUT EFFECTS
// ============================================================================
const inputs = document.querySelectorAll('input, select, textarea');

inputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.style.borderColor = '#FF6B35';
    });

    input.addEventListener('blur', function() {
        this.style.borderColor = '#EEEEEE';
    });
});

// ============================================================================
// PHONE NUMBER FORMATTING
// ============================================================================
const phoneInput = document.getElementById('phone');

if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 10) {
            value = value.slice(0, 10);
        }
        e.target.value = value;
    });
}

// ============================================================================
// DYNAMIC YEAR IN FOOTER
// ============================================================================
const year = new Date().getFullYear();
const yearElements = document.querySelectorAll('[data-year]');
yearElements.forEach(el => {
    el.textContent = year;
});

// ============================================================================
// ACCESSIBILITY: KEYBOARD NAVIGATION
// ============================================================================
document.addEventListener('keydown', function(e) {
    // ESC key closes mobile menu
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
        updateHamburgerIcon();
    }
});

// ============================================================================
// PERFORMANCE: DEBOUNCE FUNCTION
// ============================================================================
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

// ============================================================================
// CONTACT LINK HANDLERS
// ============================================================================
const callButtons = document.querySelectorAll('[href^="tel:"]');
const whatsappButtons = document.querySelectorAll('[href*="wa.me"]');

callButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        logEvent('call_initiated', {
            timestamp: new Date().toISOString()
        });
    });
});

whatsappButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        logEvent('whatsapp_initiated', {
            timestamp: new Date().toISOString()
        });
    });
});

// ============================================================================
// EVENT LOGGING (Analytics)
// ============================================================================
function logEvent(eventName, eventData = {}) {
    if (window.gtag) {
        gtag('event', eventName, eventData);
    }
    // Console log for development
    console.log(`Event: ${eventName}`, eventData);
}

// ============================================================================
// SERVICE CARD CLICK HANDLING
// ============================================================================
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('click', function() {
        const serviceName = this.querySelector('h3').textContent;
        logEvent('service_viewed', {
            service_name: serviceName
        });
    });
});

// ============================================================================
// SMOOTH PAGE TRANSITIONS
// ============================================================================
document.addEventListener('pageshow', function(event) {
    if (event.persisted) {
        document.querySelector('body').style.opacity = '1';
    }
});

// ============================================================================
// PRINT STYLES HANDLER
// ============================================================================
window.addEventListener('beforeprint', function() {
    document.querySelectorAll('.floating-buttons, .scroll-top').forEach(el => {
        el.style.display = 'none';
    });
});

window.addEventListener('afterprint', function() {
    document.querySelectorAll('.floating-buttons, .scroll-top').forEach(el => {
        el.style.display = '';
    });
});

// ============================================================================
// TOUCH DEVICE DETECTION
// ============================================================================
function isTouchDevice() {
    return (('ontouchstart' in window) ||
            (navigator.maxTouchPoints > 0) ||
            (navigator.msMaxTouchPoints > 0));
}

// Add touch class if device supports touch
if (isTouchDevice()) {
    document.body.classList.add('touch-device');
}

// ============================================================================
// PERFORMANCE: THROTTLE FUNCTION
// ============================================================================
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ============================================================================
// INTERSECTION OBSERVER FOR PARALLAX EFFECT
// ============================================================================
const parallaxElements = document.querySelectorAll('[data-parallax]');

if ('IntersectionObserver' in window) {
    const parallaxObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const speed = entry.target.dataset.parallax || 0.5;
                const yPos = window.scrollY * speed;
                entry.target.style.transform = `translateY(${yPos}px)`;
            }
        });
    });

    parallaxElements.forEach(el => parallaxObserver.observe(el));
}

// Throttled scroll for better performance
window.addEventListener('scroll', throttle(function() {
    parallaxElements.forEach(el => {
        const speed = el.dataset.parallax || 0.5;
        const yPos = window.scrollY * speed;
        el.style.transform = `translateY(${yPos}px)`;
    });
}, 10));

// ============================================================================
// FORM AUTO-SAVE (LOCAL STORAGE)
// ============================================================================
const formInputs = document.querySelectorAll('.booking-form input, .booking-form select, .booking-form textarea');

// Load saved form data on page load
window.addEventListener('load', function() {
    formInputs.forEach(input => {
        const savedValue = localStorage.getItem(`form_${input.id}`);
        if (savedValue) {
            input.value = savedValue;
        }
    });
});

// Save form data as user types
formInputs.forEach(input => {
    input.addEventListener('change', function() {
        localStorage.setItem(`form_${this.id}`, this.value);
    });
});

// ============================================================================
// INITIALIZATION
// ============================================================================
console.log('Mobile Adda - Website Loaded Successfully');
console.log('Version: 1.0.0');
console.log('Professional Mobile Repair & Solutions');

// Initialize tooltips or other components as needed
document.addEventListener('DOMContentLoaded', function() {
    // Any additional initialization can go here
    console.log('DOM Content Loaded');
});
