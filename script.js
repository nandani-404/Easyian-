// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeInteractions();
    initializeParallax();
    initializeFAQ();
    initializeNavigation();
});

// Animation Initialization
function initializeAnimations() {
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    document.querySelectorAll('.glass-card, .clay-card, .service-card, .course-card, .testimonial-card, .blog-card').forEach(el => {
        observer.observe(el);
    });

    // Floating icons animation
    animateFloatingIcons();
    
    // Process timeline animation
    animateProcessTimeline();
}

// Floating Icons Animation
function animateFloatingIcons() {
    const icons = document.querySelectorAll('.floating-icon');
    
    icons.forEach((icon, index) => {
        // Add staggered animation delay
        icon.style.animationDelay = `${index * 0.5}s`;
        
        // Add hover rotation effect
        icon.addEventListener('mouseenter', () => {
            const iconElement = icon.querySelector('.icon-3d');
            iconElement.style.transform = 'rotateY(180deg) scale(1.1)';
        });
        
        icon.addEventListener('mouseleave', () => {
            const iconElement = icon.querySelector('.icon-3d');
            iconElement.style.transform = 'rotateY(0deg) scale(1)';
        });
    });
}

// Process Timeline Animation
function animateProcessTimeline() {
    const processSteps = document.querySelectorAll('.process-step');
    
    const processObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.3 });

    processSteps.forEach(step => {
        processObserver.observe(step);
    });
}

// Interactive Elements
function initializeInteractions() {
    // Button click effects
    document.querySelectorAll('.glass-button, .glass-button-large').forEach(button => {
        button.addEventListener('click', (e) => {
            createRippleEffect(e);
        });
    });

    // Card tilt effects
    document.querySelectorAll('.course-card, .service-card').forEach(card => {
        card.addEventListener('mousemove', handleCardTilt);
        card.addEventListener('mouseleave', resetCardTilt);
    });

    // Holographic logo interaction
    const logo = document.querySelector('.holographic-logo');
    if (logo) {
        logo.addEventListener('click', () => {
            logo.style.animation = 'none';
            setTimeout(() => {
                logo.style.animation = 'holographic 1s ease';
            }, 100);
        });
    }
}

// Ripple Effect for Buttons
function createRippleEffect(e) {
    const button = e.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    `;
    
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Card Tilt Effect
function handleCardTilt(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
}

function resetCardTilt(e) {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
}

// Parallax Scrolling
function initializeParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax-layer');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });

        // Aurora background parallax
        const auroraBackground = document.querySelector('.aurora-bg');
        if (auroraBackground) {
            const offset = scrolled * 0.1;
            auroraBackground.style.transform = `translateY(${offset}px)`;
        }
    });
}

// FAQ Functionality
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
            } else {
                item.classList.add('active');
                
                // Smooth scroll to question if needed
                setTimeout(() => {
                    question.scrollIntoView({
                        behavior: 'smooth',
                        block: 'nearest'
                    });
                }, 300);
            }
        });
    });
}

// Navigation
function initializeNavigation() {
    // Smooth scrolling for navigation links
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

    // Navigation background on scroll
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.glass-nav');
        if (window.scrollY > 100) {
            nav.style.background = 'rgba(0, 0, 0, 0.3)';
        } else {
            nav.style.background = 'rgba(255, 255, 255, 0.05)';
        }
    });
}

// Newsletter Form
document.addEventListener('DOMContentLoaded', function() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const input = this.querySelector('.newsletter-input');
            const button = this.querySelector('.newsletter-button');
            
            // Simulate subscription process
            button.textContent = 'Subscribing...';
            button.disabled = true;
            
            setTimeout(() => {
                button.textContent = 'Subscribed!';
                button.style.background = 'rgba(34, 197, 94, 0.3)';
                input.value = '';
                
                setTimeout(() => {
                    button.textContent = 'Subscribe';
                    button.style.background = '';
                    button.disabled = false;
                }, 2000);
            }, 1500);
        });
    }
});

// Scroll-based animations for stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat-card .text-4xl');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.textContent);
                const increment = target / 50;
                let current = 0;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = target + '+';
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current) + '+';
                    }
                }, 40);
                
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Initialize counter animations
document.addEventListener('DOMContentLoaded', animateCounters);

// Mobile Menu Toggle (if needed)
function initializeMobileMenu() {
    const mobileMenuButton = document.querySelector('.md\\:hidden button');
    const navigation = document.querySelector('.hidden.md\\:flex');
    
    if (mobileMenuButton && navigation) {
        mobileMenuButton.addEventListener('click', () => {
            navigation.classList.toggle('hidden');
            navigation.classList.toggle('flex');
            navigation.classList.toggle('flex-col');
            navigation.classList.toggle('absolute');
            navigation.classList.toggle('top-full');
            navigation.classList.toggle('left-0');
            navigation.classList.toggle('w-full');
            navigation.classList.toggle('bg-black');
            navigation.classList.toggle('bg-opacity-90');
            navigation.classList.toggle('p-4');
        });
    }
}

// Initialize mobile menu on load
document.addEventListener('DOMContentLoaded', initializeMobileMenu);

// Cursor trail effect
function initializeCursorTrail() {
    const trail = [];
    const trailLength = 5;
    
    document.addEventListener('mousemove', (e) => {
        trail.push({ x: e.clientX, y: e.clientY });
        
        if (trail.length > trailLength) {
            trail.shift();
        }
        
        // Clean up old trail elements
        document.querySelectorAll('.cursor-trail').forEach(el => el.remove());
        
        // Create new trail elements
        trail.forEach((point, index) => {
            const trailElement = document.createElement('div');
            trailElement.className = 'cursor-trail';
            trailElement.style.cssText = `
                position: fixed;
                left: ${point.x}px;
                top: ${point.y}px;
                width: ${(index + 1) * 2}px;
                height: ${(index + 1) * 2}px;
                background: rgba(59, 130, 246, ${(index + 1) / trailLength * 0.5});
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                transform: translate(-50%, -50%);
                transition: all 0.1s ease;
            `;
            document.body.appendChild(trailElement);
            
            // Remove after animation
            setTimeout(() => {
                if (trailElement.parentNode) {
                    trailElement.remove();
                }
            }, 100);
        });
    });
}

// Initialize cursor trail (optional - can be enabled/disabled)
// document.addEventListener('DOMContentLoaded', initializeCursorTrail);

// Performance optimization
function optimizePerformance() {
    // Debounce scroll events
    let scrollTimeout;
    const originalScrollHandler = window.onscroll;
    
    window.onscroll = function() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        
        scrollTimeout = setTimeout(() => {
            if (originalScrollHandler) {
                originalScrollHandler();
            }
        }, 16); // ~60fps
    };
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', optimizePerformance);
