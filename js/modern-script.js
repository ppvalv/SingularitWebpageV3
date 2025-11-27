/* =====================================================
   SingularIT Modern Website - JavaScript
   ===================================================== */

// Smooth scrolling and navigation active state
document.querySelectorAll('.navbar-link').forEach(link => {
    link.addEventListener('click', function() {
        document.querySelectorAll('.navbar-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        
        // Close mobile menu if open
        const mobileMenu = document.getElementById('navbar-menu');
        if (mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
        }
    });
});

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobile-menu');
const navbarMenu = document.getElementById('navbar-menu');

if (mobileMenuBtn && navbarMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        navbarMenu.classList.toggle('active');
        
        // Animate bars
        const bars = mobileMenuBtn.querySelectorAll('.bar');
        bars.forEach((bar, index) => {
            if (navbarMenu.classList.contains('active')) {
                if (index === 0) {
                    bar.style.transform = 'rotate(45deg) translate(10px, 10px)';
                } else if (index === 1) {
                    bar.style.opacity = '0';
                } else {
                    bar.style.transform = 'rotate(-45deg) translate(8px, -8px)';
                }
            } else {
                bar.style.transform = '';
                bar.style.opacity = '1';
            }
        });
    });
}

// Set active link based on scroll position
window.addEventListener('scroll', () => {
    let current = '';
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.navbar-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });

    // Navbar animation on scroll
    const navbar = document.querySelector('.navbar');
    if (window.pageYOffset > 100) {
        navbar.style.boxShadow = '0 0 30px rgba(0, 255, 65, 0.3)';
    } else {
        navbar.style.boxShadow = '0 0 20px rgba(0, 255, 65, 0.2)';
    }
});

// Contact form handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        // Validate form
        if (!name || !email || !message) {
            alert('Por favor completa todos los campos');
            return;
        }
        
        // Show success message
        const button = this.querySelector('button');
        const originalText = button.textContent;
        button.textContent = '✓ Message Sent!';
        button.style.background = 'var(--accent-cyan)';
        
        // Reset form
        this.reset();
        
        // Reset button after 3 seconds
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
        }, 3000);
    });
}

// Add intersection observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all service cards and feature boxes
document.querySelectorAll('.service-card, .feature-box').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Parallax effect for background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const particles = document.querySelector('.bg-particles');
    if (particles) {
        particles.style.transform = `translate(${scrolled * 0.05}px, ${scrolled * 0.05}px)`;
    }
});

// Terminal typing effect
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Initialize typing effect on page load
window.addEventListener('load', () => {
    const terminalLines = document.querySelectorAll('.terminal-line');
    terminalLines.forEach((line, index) => {
        const text = line.textContent;
        line.textContent = '';
        setTimeout(() => {
            typeWriter(line, text, 30);
        }, index * 300);
    });
});

// Prevent form double submission
if (contactForm) {
    contactForm.addEventListener('submit', function() {
        const button = this.querySelector('button');
        button.disabled = true;
        setTimeout(() => {
            button.disabled = false;
        }, 3000);
    });
}

// Add visual feedback to links
document.querySelectorAll('a:not(.navbar-link)').forEach(link => {
    if (!link.classList.contains('threema-button')) {
        link.addEventListener('mouseenter', function() {
            this.style.textDecoration = 'underline';
        });
        link.addEventListener('mouseleave', function() {
            this.style.textDecoration = 'none';
        });
    }
});

// Enhance button interactions
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

// Check for reduced motion preference
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (prefersReducedMotion) {
    document.body.style.setProperty('--animation-duration', '0s');
}

// Console Easter Egg
console.log('%cSingularIT Security Services', 'font-size: 20px; color: #00ff41; font-weight: bold; text-shadow: 0 0 10px #00ff41;');
console.log('%cAdvanced Cybersecurity & Digital Forensics', 'color: #00d4ff; font-size: 14px;');
console.log('%cProtecting your digital identity with next-generation security solutions', 'color: #999; font-size: 12px;');
