/**
 * AETHERFLOW - CLIENT INTERACTION LOGIC (Vanilla JS)
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. SCROLLED HEADER
    // ==========================================================================
    const header = document.getElementById('header');
    
    const handleHeaderScroll = () => {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleHeaderScroll);
    handleHeaderScroll(); // Run once in case page loads scrolled down


    // ==========================================================================
    // 2. MOBILE DRAWER NAVIGATION
    // ==========================================================================
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobile-nav');
    const overlay = document.getElementById('overlay');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');

    const toggleMobileMenu = () => {
        const isOpen = mobileNav.classList.toggle('open');
        hamburger.classList.toggle('open');
        overlay.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    const closeMobileMenu = () => {
        mobileNav.classList.remove('open');
        hamburger.classList.remove('open');
        overlay.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    };

    hamburger.addEventListener('click', toggleMobileMenu);
    overlay.addEventListener('click', closeMobileMenu);
    
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });


    // ==========================================================================
    // 3. DARK / LIGHT THEME SWITCHER
    // ==========================================================================
    const themeToggle = document.getElementById('theme-toggle');
    
    // Check local storage or system configuration for preferences
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    
    if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
        document.body.classList.add('light-theme');
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const activeTheme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
        localStorage.setItem('theme', activeTheme);
    });


    // ==========================================================================
    // 4. SCROLL REVEAL (INTERSECTION OBSERVER)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Reveal once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));


    // ==========================================================================
    // 5. ANIMATING COUNTERS (INTERSECTION OBSERVER)
    // ==========================================================================
    const counterElements = document.querySelectorAll('.about-number');
    
    const animateCounter = (el) => {
        const target = parseInt(el.getAttribute('data-target'), 10);
        const duration = 1500; // milliseconds
        const frameRate = 1000 / 60; // 60fps
        const totalFrames = Math.round(duration / frameRate);
        let currentFrame = 0;
        
        const counterInterval = setInterval(() => {
            currentFrame++;
            const progress = currentFrame / totalFrames;
            // Ease out quad formula
            const easedProgress = progress * (2 - progress);
            const value = Math.round(easedProgress * target);
            
            el.textContent = value;
            
            if (currentFrame >= totalFrames) {
                el.textContent = target; // Ensure exact final target
                clearInterval(counterInterval);
            }
        }, frameRate);
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target); // Animate once
            }
        });
    }, {
        threshold: 0.5
    });

    counterElements.forEach(counter => counterObserver.observe(counter));


    // ==========================================================================
    // 6. GALLERY / CARDS CATEGORY FILTER
    // ==========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active state from all filters and set on current
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                if (filterValue === 'all' || itemCategory === filterValue) {
                    // Transition: scale in & fade in
                    item.classList.remove('hide');
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    // Transition: scale out & fade out
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        item.classList.add('hide');
                    }, 300); // Matches transition length in style.css
                }
            });
        });
    });


    // ==========================================================================
    // 7. NAVIGATION ACTIVE LINK ACCORDING TO WINDOW POSITION
    // ==========================================================================
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-links a, .mobile-nav-links a');

    const highlightNavLink = () => {
        let scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 120;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navItems.forEach(item => {
                    if (item.getAttribute('href') === `#${sectionId}`) {
                        item.classList.add('active');
                    } else {
                        item.classList.remove('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightNavLink);


    // ==========================================================================
    // 8. CONTACT FORM VALIDATION & INTERACTIVE RESPONSE
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const inputs = contactForm.querySelectorAll('.form-input');

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // Clear error style when value updates
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            const group = input.parentElement;
            if (group.classList.contains('error')) {
                group.classList.remove('error');
            }
        });
    });

    const validateField = (input) => {
        const group = input.parentElement;
        let isValid = true;

        if (input.required && !input.value.trim()) {
            isValid = false;
        } else if (input.type === 'email' && !emailRegex.test(input.value.trim())) {
            isValid = false;
        } else if (input.id === 'message' && input.value.trim().length < 10) {
            isValid = false;
            // Provide a visual update for message min length
            const errorSpan = group.querySelector('.error-msg');
            errorSpan.textContent = 'Message must be at least 10 characters long.';
        }

        if (!isValid) {
            group.classList.add('error');
        } else {
            group.classList.remove('error');
        }

        return isValid;
    };

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isFormValid = true;

        // Run validation on all fields
        inputs.forEach(input => {
            if (!validateField(input)) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            // Success response mock interaction
            formStatus.className = 'form-status success';
            formStatus.textContent = '⚡ Connection deployed! Our engineers will contact you shortly.';
            contactForm.reset();
            
            // Remove success message after 5 seconds
            setTimeout(() => {
                formStatus.style.display = 'none';
                formStatus.className = 'form-status';
            }, 5000);
        } else {
            // Error banner response
            formStatus.className = 'form-status error';
            formStatus.textContent = '❌ Please verify inputs highlighted in red.';
            formStatus.style.display = 'block';
        }
    });

});
