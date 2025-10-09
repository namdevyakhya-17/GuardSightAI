// ========== MOBILE NAVIGATION TOGGLE ==========
(function initMobileNav() {
    const toggle = document.querySelector('.frosted-nav-toggle');
    const links = document.querySelector('.frosted-navbar-links');
    
    if (!toggle || !links) return;

    function setOpen(open) {
        toggle.setAttribute('aria-expanded', String(open));
        links.classList.toggle('open', open);
        document.body.style.overflow = open ? 'hidden' : '';
    }

    // Toggle on button click
    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = toggle.getAttribute('aria-expanded') === 'true';
        setOpen(!isOpen);
    });

    // Close when clicking a nav link
    links.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setOpen(false));
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
        if (!links.contains(e.target) && !toggle.contains(e.target) && links.classList.contains('open')) {
            setOpen(false);
        }
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && links.classList.contains('open')) {
            setOpen(false);
            toggle.focus();
        }
    });
})();


// ========== IMPROVED FAQ ACCORDION (Only One Open at a Time) ==========
(function initFAQ() {
    const faqCards = document.querySelectorAll('.faq-card');
    
    if (!faqCards.length) return;

    faqCards.forEach(card => {
        const button = card.querySelector('.faq-question');
        const answer = card.querySelector('.faq-answer');
        
        if (!button || !answer) return;

        button.addEventListener('click', () => {
            const isOpen = card.classList.contains('open');
            
            // Close all other FAQ cards
            faqCards.forEach(otherCard => {
                if (otherCard !== card && otherCard.classList.contains('open')) {
                    closeCard(otherCard);
                }
            });
            
            // Toggle current card
            if (isOpen) {
                closeCard(card);
            } else {
                openCard(card);
            }
        });

        // Keyboard accessibility
        button.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                button.click();
            }
        });
    });

    function openCard(card) {
        const answer = card.querySelector('.faq-answer');
        const button = card.querySelector('.faq-question');
        
        card.classList.add('open');
        button.setAttribute('aria-expanded', 'true');
        
        // Set max-height to scrollHeight for smooth animation
        answer.style.maxHeight = answer.scrollHeight + 'px';
    }

    function closeCard(card) {
        const answer = card.querySelector('.faq-answer');
        const button = card.querySelector('.faq-question');
        
        card.classList.remove('open');
        button.setAttribute('aria-expanded', 'false');
        
        // Reset max-height for smooth animation
        answer.style.maxHeight = '0';
    }
})();


// ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
(function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                // Get navbar height for offset
                const navbar = document.querySelector('.frosted-navbar');
                const navbarHeight = navbar ? navbar.offsetHeight : 0;
                
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
})();


// ========== SCROLL ANIMATIONS FOR CAPABILITIES SECTION ==========
(function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                // Optionally unobserve after animation
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all capability rows
    document.querySelectorAll('.cameras-feature-row[data-animate]').forEach(row => {
        observer.observe(row);
    });
})();


// ========== NAVBAR BACKGROUND ON SCROLL ==========
(function initNavbarScroll() {
    const navbar = document.querySelector('.frosted-navbar-container');
    
    if (!navbar) return;

    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Add/remove class based on scroll position
        if (currentScroll > 100) {
            navbar.style.background = 'linear-gradient(180deg, rgba(10, 16, 31, 0.95), rgba(8, 14, 28, 0.95))';
            navbar.style.boxShadow = '0 12px 40px rgba(6,14,28,0.65)';
        } else {
            navbar.style.background = 'linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))';
            navbar.style.boxShadow = '0 8px 28px rgba(6,14,28,0.45)';
        }
        
        lastScroll = currentScroll;
    });
})();


// ========== HERO FORM SUBMISSION ==========
(function initHeroForm() {
    const form = document.querySelector('.hero-form');
    
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const input = form.querySelector('.hero-input');
        const button = form.querySelector('.hero-button');
        const email = input.value.trim();
        
        if (!email) {
            input.focus();
            return;
        }

        // Simple email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            input.focus();
            return;
        }

        // Simulate form submission
        const originalButtonText = button.textContent;
        button.textContent = 'Sending...';
        button.disabled = true;

        setTimeout(() => {
            button.textContent = '✓ Sent!';
            button.style.background = '#18c07e';
            
            setTimeout(() => {
                button.textContent = originalButtonText;
                button.disabled = false;
                button.style.background = '';
                input.value = '';
            }, 2000);
        }, 1500);
    });
})();


// ========== PARALLAX EFFECT FOR HERO GRID ==========
(function initParallax() {
    const heroGrid = document.querySelector('.hero-grid');
    
    if (!heroGrid) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const rate = scrolled * 0.3;
                
                heroGrid.style.transform = `translateY(${rate}px)`;
                
                ticking = false;
            });

            ticking = true;
        }
    });
})();


// ========== TYPEWRITER EFFECT FOR FEATURE CODEBOX ==========
(function initTypewriter() {
    const codeLines = document.querySelectorAll('.code-line');
    
    if (!codeLines.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'none';
                void entry.target.offsetWidth; // Trigger reflow
                entry.target.style.animation = null;
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    codeLines.forEach(line => observer.observe(line));
})();


// ========== FEATURE BUTTON HOVER EFFECT ==========
(function initFeatureButtons() {
    const buttons = document.querySelectorAll('.hero-button');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
})();


// ========== INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS ==========
(function initFadeInAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements that need fade-in effect
    const elementsToAnimate = document.querySelectorAll(
        '.feature-sec, .cameras-sec, .faq-sec'
    );
    
    elementsToAnimate.forEach(el => {
        if (el && !el.style.opacity) {
            observer.observe(el);
        }
    });
})();


// ========== DYNAMIC YEAR IN FOOTER (if you add one) ==========
(function initDynamicYear() {
    const yearElements = document.querySelectorAll('[data-year]');
    const currentYear = new Date().getFullYear();
    
    yearElements.forEach(el => {
        el.textContent = currentYear;
    });
})();


// ========== PREVENT SCROLL BOUNCE ON iOS ==========
(function preventScrollBounce() {
    let preventBounce = false;
    
    document.body.addEventListener('touchstart', (e) => {
        if (e.target.closest('.frosted-navbar-links')) {
            preventBounce = true;
        }
    });
    
    document.body.addEventListener('touchmove', (e) => {
        if (preventBounce) {
            e.preventDefault();
        }
    }, { passive: false });
    
    document.body.addEventListener('touchend', () => {
        preventBounce = false;
    });
})();


// ========== ADD LOADING CLASS REMOVAL ==========
(function removeLoadingState() {
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
        
        // Trigger any animations that depend on page load
        const event = new CustomEvent('pageFullyLoaded');
        document.dispatchEvent(event);
    });
})();


// ========== PERFORMANCE: DEBOUNCE RESIZE EVENTS ==========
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

// Handle window resize
const handleResize = debounce(() => {
    // Close mobile menu on resize to desktop
    const toggle = document.querySelector('.frosted-nav-toggle');
    const links = document.querySelector('.frosted-navbar-links');
    
    if (window.innerWidth > 900 && links?.classList.contains('open')) {
        links.classList.remove('open');
        toggle?.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }
}, 250);

window.addEventListener('resize', handleResize);


// ========== ENHANCED FAQ INTERACTIONS ==========
(function enhanceFAQInteractions() {
    const faqCards = document.querySelectorAll('.faq-card');
    
    faqCards.forEach((card, index) => {
        const button = card.querySelector('.faq-question');
        
        if (!button) return;
        
        // Add ripple effect on click
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(73, 148, 255, 0.3);
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
                animation: ripple 0.6s ease-out;
            `;
            
            this.style.position = 'relative';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
        
        // Arrow key navigation
        button.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                const nextCard = faqCards[index + 1];
                if (nextCard) {
                    nextCard.querySelector('.faq-question')?.focus();
                }
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                const prevCard = faqCards[index - 1];
                if (prevCard) {
                    prevCard.querySelector('.faq-question')?.focus();
                }
            }
        });
    });
})();


// ========== ADD CSS FOR RIPPLE ANIMATION ==========
(function addRippleStyles() {
    if (document.querySelector('#ripple-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'ripple-styles';
    style.textContent = `
        @keyframes ripple {
            from {
                transform: scale(0);
                opacity: 1;
            }
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
})();


// ========== ACTIVE SECTION HIGHLIGHTING IN NAV ==========
(function initActiveNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.frosted-navbar-links a[href^="#"]');
    
    if (!sections.length || !navLinks.length) return;

    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-100px 0px -66%'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                // Remove active class from all links
                navLinks.forEach(link => {
                    link.style.color = '';
                    link.style.fontWeight = '';
                });
                
                // Add active class to current link
                const activeLink = document.querySelector(`.frosted-navbar-links a[href="#${id}"]`);
                if (activeLink) {
                    activeLink.style.color = '#53beff';
                    activeLink.style.fontWeight = '600';
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
})();


// ========== SMOOTH SCROLL TO TOP BUTTON (Optional Enhancement) ==========
(function initScrollToTop() {
    // Create scroll to top button dynamically
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '↑';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.setAttribute('aria-label', 'Scroll to top');
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #4994ff, #53beff);
        color: white;
        border: none;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(73, 148, 255, 0.3);
        z-index: 99;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    document.body.appendChild(scrollBtn);
    
    // Show/hide based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.visibility = 'visible';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.visibility = 'hidden';
        }
    });
    
    // Scroll to top on click
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effect
    scrollBtn.addEventListener('mouseenter', () => {
        scrollBtn.style.transform = 'translateY(-3px) scale(1.05)';
        scrollBtn.style.boxShadow = '0 6px 20px rgba(73, 148, 255, 0.5)';
    });
    
    scrollBtn.addEventListener('mouseleave', () => {
        scrollBtn.style.transform = '';
        scrollBtn.style.boxShadow = '0 4px 15px rgba(73, 148, 255, 0.3)';
    });
})();


// ========== CONSOLE EASTER EGG ==========
(function initEasterEgg() {
    console.log('%c🛡️ GuardSight AI', 'color: #4994ff; font-size: 24px; font-weight: bold;');
    console.log('%cSecuring the future with AI-powered surveillance', 'color: #53beff; font-size: 14px;');
    console.log('%cDeveloped with ❤️ for national security', 'color: #b0bfe6; font-size: 12px;');
})();


// ========== INITIALIZE ALL ==========
console.log('✅ GuardSight AI: All scripts loaded successfully');