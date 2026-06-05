/* ============================================
   BESTIE JERSEY - STREETWEAR AESTHETIC
   Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {

    // ==========================================
    // GSAP PLUGIN REGISTRATION
    // ==========================================
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    // ==========================================
    // NAVBAR SCROLL EFFECT
    // ==========================================
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    function updateNavbar() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.classList.add("navbar-scrolled");
            navbar.style.backdropFilter = 'blur(16px)';
            navbar.style.webkitBackdropFilter = 'blur(16px)';
            navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.1)';
        } else {
            navbar.classList.remove('bg-white/90');
            navbar.style.backdropFilter = '';
            navbar.style.webkitBackdropFilter = '';
            navbar.style.boxShadow = '';
        }

        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar(); // Initial check

    // ==========================================
    // MOBILE MENU
    // ==========================================
    const menuToggle = document.getElementById('menu-toggle');
    const menuClose = document.getElementById('menu-close');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-cta');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function() {
            mobileMenu.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    }

    if (menuClose && mobileMenu) {
        menuClose.addEventListener('click', function() {
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    }

    mobileLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            if (mobileMenu) {
                mobileMenu.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    });

    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('open')) {
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        }
    });

    // ==========================================
    // FLOATING BUBBLES
    // ==========================================
    const bubblesContainer = document.getElementById('bubbles');
    const bubbleColors = [
        'rgba(139,32,57,0.1)',
        'rgba(201,169,110,0.15)',
        'rgba(255,255,255,0.2)'
    ];

    function createBubble() {
        if (!bubblesContainer) return;

        const bubble = document.createElement('div');
        bubble.className = 'bubble';

        const size = Math.random() * 60 + 20;
        bubble.style.width = size + 'px';
        bubble.style.height = size + 'px';
        bubble.style.left = Math.random() * 100 + '%';
        bubble.style.background = bubbleColors[Math.floor(Math.random() * bubbleColors.length)];
        bubble.style.animationDuration = (Math.random() * 10 + 8) + 's';
        bubble.style.animationDelay = Math.random() * 5 + 's';

        bubblesContainer.appendChild(bubble);

        // Remove bubble after animation
        setTimeout(function() {
            if (bubble.parentNode) {
                bubble.remove();
            }
        }, 20000);
    }

    // Create initial bubbles
    if (bubblesContainer) {
        for (let i = 0; i < 15; i++) {
            createBubble();
        }
        // Continue creating bubbles
        setInterval(createBubble, 2000);
    }

    // ==========================================
    // 3D PRODUCT TILT EFFECT
    // ==========================================
    const productContainers = document.querySelectorAll('.product-3d-container');

    productContainers.forEach(function(container) {
        const products = container.querySelectorAll('.product-3d');

        container.addEventListener('mousemove', function(e) {
            const rect = container.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            products.forEach(function(product) {
                product.style.transform = 'rotateY(' + (x * 20) + 'deg) rotateX(' + (-y * 20) + 'deg) translateZ(20px)';
            });
        });

        container.addEventListener('mouseleave', function() {
            products.forEach(function(product) {
                // Reset to original position based on class
                if (product.classList.contains('product-main')) {
                    product.style.transform = 'translate(-50%, -50%)';
                } else if (product.classList.contains('product-side')) {
                    product.style.transform = '';
                } else {
                    product.style.transform = '';
                }
            });
        });
    });

    // ==========================================
    // SCROLL REVEAL (Intersection Observer)
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optionally unobserve after reveal
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(function(el) {
        revealObserver.observe(el);
    });

    // ==========================================
    // GSAP SCROLL ANIMATIONS
    // ==========================================
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {

        // Hero title parallax
        const heroTitle = document.getElementById('hero-title');
        if (heroTitle) {
            gsap.to(heroTitle, {
                scrollTrigger: {
                    trigger: '#hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 1
                },
                y: 100,
                opacity: 0
            });
        }

        // Floating jersey rotation
        const floatingJersey = document.getElementById('floating-jersey');
        if (floatingJersey) {
            gsap.to(floatingJersey, {
                scrollTrigger: {
                    trigger: '#about',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1
                },
                rotation: 360,
                y: -50
            });
        }

        // Stagger text animation in about section
        const staggerTexts = document.querySelectorAll('.stagger-text');
        staggerTexts.forEach(function(text, i) {
            gsap.from(text, {
                scrollTrigger: {
                    trigger: text,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                },
                y: 60,
                opacity: 0,
                duration: 0.8,
                delay: i * 0.1
            });
        });

        // Hero title entrance animation
        const heroTitleSpans = document.querySelectorAll('#hero-title span');
        if (heroTitleSpans.length > 0) {
            gsap.from(heroTitleSpans, {
                y: 100,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: 'power3.out',
                delay: 0.3
            });
        }

        // Feature rows parallax
        const featureRows = document.querySelectorAll('.feature-row');
        featureRows.forEach(function(row, index) {
            const img = row.querySelector('.feature-img');
            const text = row.querySelector('.feature-text');

            if (img) {
                gsap.from(img, {
                    scrollTrigger: {
                        trigger: row,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    },
                    y: 80,
                    opacity: 0,
                    duration: 1,
                    ease: 'power3.out'
                });
            }

            if (text) {
                gsap.from(text, {
                    scrollTrigger: {
                        trigger: row,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    },
                    y: 60,
                    opacity: 0,
                    duration: 1,
                    delay: 0.2,
                    ease: 'power3.out'
                });
            }
        });
    }

    // ==========================================
    // CAROUSEL
    // ==========================================
    const carouselTrack = document.getElementById('carousel-track');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const dots = document.querySelectorAll('.carousel-dot');

    let currentSlide = 0;
    const totalSlides = 5;
    let autoPlayInterval;

    function updateCarousel() {
        if (carouselTrack) {
            carouselTrack.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
        }

        dots.forEach(function(dot, i) {
            if (i === currentSlide) {
                dot.classList.add('active');
                dot.style.background = '#781f36';
            } else {
                dot.classList.remove('active');
                dot.style.background = 'rgba(120, 31, 54, 0.3)';
            }
        });
    }

    function goToSlide(index) {
        currentSlide = index;
        if (currentSlide < 0) currentSlide = totalSlides - 1;
        if (currentSlide >= totalSlides) currentSlide = 0;
        updateCarousel();
        resetAutoPlay();
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    // Button events
    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }

    // Dot events
    dots.forEach(function(dot) {
        dot.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            goToSlide(index);
        });
    });

    // Touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    if (carouselTrack) {
        carouselTrack.addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        carouselTrack.addEventListener('touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;

            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
        }, { passive: true });
    }

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        const shopSection = document.getElementById('shop');
        if (!shopSection) return;

        const rect = shopSection.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

        if (isVisible) {
            if (e.key === 'ArrowLeft') {
                prevSlide();
            } else if (e.key === 'ArrowRight') {
                nextSlide();
            }
        }
    });

    // Start autoplay
    startAutoPlay();

    // Pause on hover
    const carousel = document.getElementById('carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', function() {
            clearInterval(autoPlayInterval);
        });
        carousel.addEventListener('mouseleave', startAutoPlay);
    }

    
    // ==========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);

            if (target) {
                const navbarHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==========================================
    // MARQUEE SPEED ON SCROLL
    // ==========================================
    const marqueeText = document.querySelector('.marquee-text');
    let scrollTimeout;

    if (marqueeText) {
        window.addEventListener('scroll', function() {
            const scrollSpeed = Math.abs(window.scrollY - lastScroll);
            const newDuration = Math.max(5, 20 - scrollSpeed * 0.5);
            marqueeText.style.animationDuration = newDuration + 's';

            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(function() {
                marqueeText.style.animationDuration = '20s';
            }, 150);
        }, { passive: true });
    }

    // ==========================================
    // COLOR DOT INTERACTION
    // ==========================================
    const colorDots = document.querySelectorAll('.color-dot');

    colorDots.forEach(function(dot) {
        dot.addEventListener('click', function() {
            // Add a ripple effect
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.width = '100%';
            ripple.style.height = '100%';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255,255,255,0.5)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple-effect 0.6s ease-out';
            ripple.style.pointerEvents = 'none';

            dot.style.position = 'relative';
            dot.style.overflow = 'hidden';
            dot.appendChild(ripple);

            setTimeout(function() {
                ripple.remove();
            }, 600);
        });
    });

    // Add ripple keyframes dynamically
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple-effect {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);

    // ==========================================
    // LAZY LOAD IMAGES
    // ==========================================
    const lazyImages = document.querySelectorAll('img');

    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.5s ease';

                img.onload = function() {
                    img.style.opacity = '1';
                };

                // If already loaded
                if (img.complete) {
                    img.style.opacity = '1';
                }

                imageObserver.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px'
    });

    lazyImages.forEach(function(img) {
        imageObserver.observe(img);
    });

    // ==========================================
    // REDUCED MOTION SUPPORT
    // ==========================================
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (prefersReducedMotion.matches) {
        // Disable animations
        document.querySelectorAll('.bubble').forEach(function(b) { b.style.display = 'none'; });
        document.querySelectorAll('.marquee-text').forEach(function(m) { m.style.animation = 'none'; });
        document.querySelectorAll('.rotating-badge').forEach(function(r) { r.style.animation = 'none'; });
        document.querySelectorAll('.reveal').forEach(function(r) { r.classList.add('active'); });

        if (typeof gsap !== 'undefined') {
            gsap.globalTimeline.clear();
        }
    }

    // ==========================================
    // PERFORMANCE: CLEANUP ON PAGE HIDE
    // ==========================================
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            clearInterval(autoPlayInterval);
        } else {
            startAutoPlay();
        }
    });

    // ==========================================
    // CONSOLE GREETING
    // ==========================================
    console.log('%c🏀 Bestie Jersey', 'font-size: 24px; font-weight: bold; color: #8c2039;');
    console.log('%cStreetwear Aesthetic Landing Page', 'font-size: 14px; color: #781f36;');
    console.log('%cBuilt with ❤️ for besties everywhere', 'font-size: 12px; color: #a82340;');

}); // End DOMContentLoaded
