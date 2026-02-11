/**
 * EcoFlux Landing Page v2.0
 * Award-Worthy Animations Edition
 */

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize page loader first
    initPageLoader();
});

/**
 * Page Loader with Progress Animation
 */
function initPageLoader() {
    const loader = document.getElementById('pageLoader');
    const progress = document.querySelector('.loader-progress');
    const percentage = document.querySelector('.loader-percentage');

    let currentProgress = 0;
    const targetProgress = 100;
    const duration = 2000;
    const startTime = performance.now();

    function updateProgress(currentTime) {
        const elapsed = currentTime - startTime;
        const progressPercent = Math.min((elapsed / duration) * 100, targetProgress);

        currentProgress = progressPercent;
        progress.style.width = `${progressPercent}%`;
        percentage.textContent = `${Math.floor(progressPercent)}%`;

        if (progressPercent < targetProgress) {
            requestAnimationFrame(updateProgress);
        } else {
            // Hide loader and initialize everything
            setTimeout(() => {
                loader.classList.add('hidden');
                document.body.classList.remove('loading');
                initAllFeatures();
            }, 300);
        }
    }

    requestAnimationFrame(updateProgress);
}

/**
 * Initialize All Features After Loading
 */
function initAllFeatures() {
    initCustomCursor();
    initCursorText();
    initMagneticElements();
    initParticleCanvas();
    initScrollAnimations();
    initAdvancedScrollAnimations();
    initNavigation();
    initHeroVideoCard();
    initTimelineProgress();
    initCounterAnimations();
    initCarousel();
    initSplitTextAnimations();
    initTiltCards();
    initParallax();
    initTextScramble();
    initRippleEffects();
    initImageReveal();
    initSmoothScroll();
    initSkewScroll();
}

/**
 * Custom Cursor with Hover Effects
 */
function initCustomCursor() {
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursorFollower');

    if (!cursor || !follower || window.innerWidth < 768) return;

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animate() {
        // Smooth cursor follow
        cursorX += (mouseX - cursorX) * 0.2;
        cursorY += (mouseY - cursorY) * 0.2;
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;

        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;
        follower.style.left = `${followerX}px`;
        follower.style.top = `${followerY}px`;

        requestAnimationFrame(animate);
    }
    animate();

    // Hover effects
    const hoverElements = document.querySelectorAll('a, button, .magnetic, .solution-card, .metric-card-small, .carousel-btn');

    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            follower.classList.add('hover');
        });

        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            follower.classList.remove('hover');
        });
    });
}

/**
 * Magnetic Elements Effect
 */
function initMagneticElements() {
    const magnetics = document.querySelectorAll('.magnetic');

    if (window.innerWidth < 768) return;

    magnetics.forEach(el => {
        const strength = parseInt(el.dataset.strength) || 25;

        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            el.style.transform = `translate(${x / strength * 2}px, ${y / strength * 2}px)`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = '';
        });
    });
}

/**
 * Particle Canvas Animation
 */
function initParticleCanvas() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.1;
            this.fadeSpeed = Math.random() * 0.01 + 0.005;
            this.growing = Math.random() > 0.5;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.growing) {
                this.opacity += this.fadeSpeed;
                if (this.opacity >= 0.6) this.growing = false;
            } else {
                this.opacity -= this.fadeSpeed;
                if (this.opacity <= 0.1) this.growing = true;
            }

            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                this.reset();
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 212, 170, ${this.opacity})`;
            ctx.fill();
        }
    }

    // Create particles
    for (let i = 0; i < 80; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        // Draw connection lines
        particles.forEach((p1, i) => {
            particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(0, 212, 170, ${0.1 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            });
        });

        animationId = requestAnimationFrame(animate);
    }

    animate();

    // Pause when not in viewport
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (!animationId) animate();
            } else {
                cancelAnimationFrame(animationId);
                animationId = null;
            }
        });
    });

    observer.observe(canvas);
}

/**
 * Scroll-Based Animations
 */
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1
    };

    // Reveal animations
    const revealElements = document.querySelectorAll('.slide-up, .text-reveal, .stagger-reveal, .split-words');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // Solution cards stagger
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                cardObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.solution-card').forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px)';
        card.style.transition = `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.1}s`;
        cardObserver.observe(card);
    });
}

/**
 * Navigation Effects
 */
function initNavigation() {
    const nav = document.querySelector('.nav');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                const navHeight = nav.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Hero Video Card Scroll Effect
 */
function initHeroVideoCard() {
    const videoCard = document.getElementById('heroVideoCard');
    const hero = document.getElementById('hero');

    if (!videoCard || !hero) return;

    let ticking = false;

    function updateCard() {
        const scrollY = window.scrollY;
        const heroHeight = hero.offsetHeight;
        const scrollProgress = Math.min(scrollY / (heroHeight * 0.6), 1);

        // Scale and move video card
        const scale = 1 + (scrollProgress * 0.3);
        const translateY = scrollProgress * -80;
        const opacity = 1 - (scrollProgress * 0.5);
        const blur = scrollProgress * 5;

        videoCard.style.transform = `translate(-50%, -50%) scale(${scale}) translateY(${translateY}px)`;
        videoCard.style.opacity = opacity;
        videoCard.style.filter = `blur(${blur}px)`;

        // Parallax for hero content
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrollProgress * 100}px)`;
            heroContent.style.opacity = 1 - (scrollProgress * 1.2);
        }

        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateCard);
            ticking = true;
        }
    }, { passive: true });
}

/**
 * Timeline Progress Animation
 */
function initTimelineProgress() {
    const timeline = document.querySelector('.process-timeline');
    const fill = document.getElementById('timelineFill');

    if (!timeline || !fill) return;

    const steps = document.querySelectorAll('.process-step');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const rect = timeline.getBoundingClientRect();
                const scrollProgress = Math.max(0, Math.min(1,
                    (window.innerHeight - rect.top) / (rect.height + window.innerHeight * 0.5)
                ));

                fill.style.height = `${scrollProgress * 100}%`;

                // Animate steps
                steps.forEach((step, i) => {
                    const stepProgress = (scrollProgress * steps.length) - i;
                    if (stepProgress > 0) {
                        step.classList.add('active');
                        step.querySelector('.step-content').classList.add('visible');
                    }
                });
            }
        });
    }, { threshold: Array.from({ length: 100 }, (_, i) => i / 100) });

    observer.observe(timeline);

    // Also update on scroll
    window.addEventListener('scroll', () => {
        const rect = timeline.getBoundingClientRect();
        const scrollProgress = Math.max(0, Math.min(1,
            (window.innerHeight - rect.top) / (rect.height + window.innerHeight * 0.3)
        ));

        fill.style.height = `${scrollProgress * 100}%`;
    }, { passive: true });
}

/**
 * Counter Animations
 */
function initCounterAnimations() {
    const counters = document.querySelectorAll('.counter');
    const metricCards = document.querySelectorAll('.metric-card-small');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                animateCounter(counter);
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));

    // Mini bars animation
    const barObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const card = entry.target;
                const bar = card.querySelector('.metric-mini-bar');
                if (bar) {
                    const width = bar.dataset.width || 50;
                    card.classList.add('animated');
                    bar.style.setProperty('--bar-width', width);
                }
                barObserver.unobserve(card);
            }
        });
    }, { threshold: 0.5 });

    metricCards.forEach(card => barObserver.observe(card));

    // Circle progress animation
    const circleProgress = document.querySelector('.circle-progress');
    if (circleProgress) {
        const circleObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const percent = circleProgress.dataset.percent || 85;
                    const circumference = 2 * Math.PI * 90;
                    const offset = circumference - (percent / 100) * circumference;
                    circleProgress.style.strokeDashoffset = offset;
                    circleObserver.unobserve(circleProgress);
                }
            });
        }, { threshold: 0.5 });

        circleObserver.observe(circleProgress);
    }
}

function animateCounter(counter) {
    const target = parseFloat(counter.dataset.target);
    const decimals = parseInt(counter.dataset.decimals) || 0;
    const duration = 2500;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        const current = target * easeProgress;

        counter.textContent = current.toFixed(decimals);

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            counter.textContent = target.toFixed(decimals);
        }
    }

    requestAnimationFrame(update);
}

/**
 * Use Cases Carousel
 */
function initCarousel() {
    const carousel = document.getElementById('useCasesCarousel');
    if (!carousel) return;

    const track = carousel.querySelector('.carousel-track');
    const slides = carousel.querySelectorAll('.use-case-slide');
    const prevBtn = carousel.querySelector('.carousel-btn.prev');
    const nextBtn = carousel.querySelector('.carousel-btn.next');
    const dotsContainer = carousel.querySelector('.carousel-dots');

    let currentSlide = 0;
    const totalSlides = slides.length;

    // Create dots
    slides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = `carousel-dot ${i === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.carousel-dot');

    function goToSlide(index) {
        currentSlide = index;
        track.style.transform = `translateX(-${currentSlide * 100}%)`;

        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
    }

    function nextSlide() {
        goToSlide((currentSlide + 1) % totalSlides);
    }

    function prevSlide() {
        goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
    }

    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Auto-advance
    let autoPlay = setInterval(nextSlide, 6000);

    carousel.addEventListener('mouseenter', () => clearInterval(autoPlay));
    carousel.addEventListener('mouseleave', () => {
        autoPlay = setInterval(nextSlide, 6000);
    });

    // Touch support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].clientX;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > 50) {
            if (diff > 0) nextSlide();
            else prevSlide();
        }
    }, { passive: true });
}

/**
 * Split Text Animations
 */
function initSplitTextAnimations() {
    const splitElements = document.querySelectorAll('.split-words');

    splitElements.forEach(el => {
        const text = el.textContent;
        const words = text.split(' ');

        el.innerHTML = words.map((word, i) =>
            `<span class="word"><span class="word-inner" style="transition-delay: ${i * 0.05}s">${word}</span></span>`
        ).join(' ');
    });
}

/**
 * Tilt Card Effect
 */
function initTiltCards() {
    const cards = document.querySelectorAll('.tilt-card');

    if (window.innerWidth < 768) return;

    cards.forEach(card => {
        const maxTilt = parseInt(card.dataset.tiltMax) || 10;

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const xPercent = (x / rect.width - 0.5) * 2;
            const yPercent = (y / rect.height - 0.5) * 2;

            const rotateX = -yPercent * maxTilt;
            const rotateY = xPercent * maxTilt;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

            // Shine effect position
            const shine = card.querySelector('.card-shine');
            if (shine) {
                shine.style.background = `linear-gradient(
                    ${Math.atan2(y - rect.height / 2, x - rect.width / 2) * 180 / Math.PI + 90}deg,
                    transparent 30%,
                    rgba(255, 255, 255, 0.05) 45%,
                    rgba(255, 255, 255, 0.1) 50%,
                    rgba(255, 255, 255, 0.05) 55%,
                    transparent 70%
                )`;
            }
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

/**
 * Parallax Effect for Floating Elements
 */
function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');

    if (!parallaxElements.length) return;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        parallaxElements.forEach(el => {
            const speed = parseFloat(el.dataset.parallax) || 0.1;
            const yOffset = scrollY * speed;
            el.style.transform = `translateY(${yOffset}px)`;
        });
    }, { passive: true });

    // Mouse parallax for blobs
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;

        document.querySelectorAll('.morphing-blob').forEach((blob, i) => {
            const speed = (i + 1) * 30;
            blob.style.transform = `translate(${mouseX * speed}px, ${mouseY * speed}px)`;
        });
    });
}

/**
 * Add SVG gradient definition for metric circles
 */
function addSVGDefs() {
    const svg = document.querySelector('.metric-circle');
    if (!svg) return;

    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    defs.innerHTML = `
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#00d4aa"/>
            <stop offset="50%" style="stop-color:#00b4d8"/>
            <stop offset="100%" style="stop-color:#0077b6"/>
        </linearGradient>
    `;
    svg.insertBefore(defs, svg.firstChild);
}

// Initialize SVG defs when DOM is ready
document.addEventListener('DOMContentLoaded', addSVGDefs);

/**
 * Cursor Text Effect (shows "View", "Click", etc.)
 */
function initCursorText() {
    const cursorText = document.getElementById('cursorText');
    if (!cursorText || window.innerWidth < 768) return;

    const textElements = document.querySelectorAll('[data-cursor-text]');

    textElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorText.textContent = el.dataset.cursorText;
            cursorText.classList.add('visible');
        });

        el.addEventListener('mouseleave', () => {
            cursorText.classList.remove('visible');
        });
    });

    // Update cursor text position
    document.addEventListener('mousemove', (e) => {
        cursorText.style.left = `${e.clientX}px`;
        cursorText.style.top = `${e.clientY}px`;
    });
}

/**
 * Advanced Scroll Animations (blur-in, scale-in, rotate-in, highlight-text)
 */
function initAdvancedScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.2
    };

    // Blur-in, Scale-in, Rotate-in effects
    const advancedElements = document.querySelectorAll('.blur-in, .scale-in, .rotate-in, .stagger-grid');

    const advancedObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                advancedObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    advancedElements.forEach(el => advancedObserver.observe(el));

    // Highlight text on scroll
    const highlightElements = document.querySelectorAll('.highlight-text, .underline-reveal');

    const highlightObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, 200);
                highlightObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    highlightElements.forEach(el => highlightObserver.observe(el));
}

/**
 * Text Scramble Effect on Hover
 */
function initTextScramble() {
    const scrambleElements = document.querySelectorAll('.text-scramble');
    const chars = '!<>-_\\/[]{}—=+*^?#________';

    scrambleElements.forEach(el => {
        const originalText = el.textContent;
        let isScrambling = false;

        el.addEventListener('mouseenter', () => {
            if (isScrambling) return;
            isScrambling = true;

            let iteration = 0;
            const maxIterations = originalText.length;

            const interval = setInterval(() => {
                el.textContent = originalText
                    .split('')
                    .map((char, index) => {
                        if (index < iteration) {
                            return originalText[index];
                        }
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join('');

                iteration += 1 / 3;

                if (iteration >= maxIterations) {
                    clearInterval(interval);
                    el.textContent = originalText;
                    isScrambling = false;
                }
            }, 30);
        });
    });
}

/**
 * Ripple Effect on Click
 */
function initRippleEffects() {
    const rippleContainers = document.querySelectorAll('.ripple-container, .btn');

    rippleContainers.forEach(container => {
        container.addEventListener('click', (e) => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;

            container.appendChild(ripple);

            setTimeout(() => ripple.remove(), 800);
        });
    });
}

/**
 * Image Reveal Mask Animation
 */
function initImageReveal() {
    const imageRevealElements = document.querySelectorAll('.image-reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    imageRevealElements.forEach(el => observer.observe(el));
}

/**
 * Smooth Scroll (Lenis-like implementation)
 */
function initSmoothScroll() {
    // Only enable on desktop
    if (window.innerWidth < 1024 || 'ontouchstart' in window) return;

    let currentScroll = window.scrollY;
    let targetScroll = window.scrollY;
    let ease = 0.075;
    let isScrolling = false;

    document.documentElement.classList.add('smooth-scroll');

    // Listen to wheel events
    window.addEventListener('wheel', (e) => {
        e.preventDefault();
        targetScroll += e.deltaY;
        targetScroll = Math.max(0, Math.min(targetScroll, document.body.scrollHeight - window.innerHeight));

        if (!isScrolling) {
            isScrolling = true;
            smoothScrollAnimation();
        }
    }, { passive: false });

    function smoothScrollAnimation() {
        currentScroll += (targetScroll - currentScroll) * ease;

        // Round to prevent sub-pixel rendering issues
        if (Math.abs(targetScroll - currentScroll) < 0.5) {
            currentScroll = targetScroll;
            isScrolling = false;
        }

        window.scrollTo(0, currentScroll);

        if (isScrolling) {
            requestAnimationFrame(smoothScrollAnimation);
        }
    }

    // Update target on programmatic scrolls
    window.addEventListener('scroll', () => {
        if (!isScrolling) {
            targetScroll = window.scrollY;
            currentScroll = window.scrollY;
        }
    }, { passive: true });
}

/**
 * Skew Scroll Effect
 */
function initSkewScroll() {
    const skewElements = document.querySelectorAll('.skew-scroll');
    if (!skewElements.length) return;

    let lastScrollY = window.scrollY;
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const currentScrollY = window.scrollY;
                const scrollDelta = currentScrollY - lastScrollY;

                skewElements.forEach(el => {
                    if (Math.abs(scrollDelta) > 5) {
                        if (scrollDelta > 0) {
                            el.classList.add('scrolling-down');
                            el.classList.remove('scrolling-up');
                        } else {
                            el.classList.add('scrolling-up');
                            el.classList.remove('scrolling-down');
                        }
                    } else {
                        el.classList.remove('scrolling-up', 'scrolling-down');
                    }
                });

                lastScrollY = currentScrollY;
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

/**
 * Video Optimization - Pause when offscreen
 */
function initVideoOptimization() {
    const videos = document.querySelectorAll('video');

    if (!videos.length) return;

    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const video = entry.target;
            if (entry.isIntersecting) {
                video.play().catch(() => { }); // Ignore autoplay errors
            } else {
                video.pause();
            }
        });
    }, { threshold: 0.1 });

    videos.forEach(video => videoObserver.observe(video));
}

/**
 * Hero Mouse Movement Effect
 */
function initHeroMouseEffect() {
    const hero = document.getElementById('hero');
    const heroVideo = document.querySelector('.hero-video-bg video');
    const blobs = document.querySelectorAll('.morphing-blob');
    const videoCard = document.getElementById('heroVideoCard');

    if (!hero || window.innerWidth < 1024) return;

    let mouseX = 0.5;
    let mouseY = 0.5;
    let targetX = 0.5;
    let targetY = 0.5;

    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        targetX = (e.clientX - rect.left) / rect.width;
        targetY = (e.clientY - rect.top) / rect.height;
    });

    hero.addEventListener('mouseleave', () => {
        targetX = 0.5;
        targetY = 0.5;
    });

    function animate() {
        // Smooth interpolation
        mouseX += (targetX - mouseX) * 0.05;
        mouseY += (targetY - mouseY) * 0.05;

        const moveX = (mouseX - 0.5) * 30;
        const moveY = (mouseY - 0.5) * 20;

        // Move video slightly
        if (heroVideo) {
            heroVideo.style.transform = `translate(${moveX * 0.3}px, ${moveY * 0.3}px) scale(1.05)`;
        }

        // Move blobs more
        blobs.forEach((blob, i) => {
            const factor = (i + 1) * 0.8;
            blob.style.transform = `translate(${moveX * factor}px, ${moveY * factor}px)`;
        });

        // Subtle tilt on video card
        if (videoCard) {
            const rotateX = (mouseY - 0.5) * -5;
            const rotateY = (mouseX - 0.5) * 5;
            videoCard.style.transform = `translate(-50%, -50%) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        }

        requestAnimationFrame(animate);
    }

    animate();
}

/**
 * Enhanced Scroll Reveal with Parallax
 */
function initEnhancedScrollReveal() {
    const revealElements = document.querySelectorAll('.section-header, .metric-card-large, .slide-content');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Add stagger to children
                const children = entry.target.querySelectorAll('h2, h3, p, ul, a');
                children.forEach((child, i) => {
                    child.style.transitionDelay = `${i * 0.1}s`;
                    child.style.opacity = '1';
                    child.style.transform = 'translateY(0)';
                });
            }
        });
    }, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => {
        // Pre-style children for animation
        const children = el.querySelectorAll('h2, h3, p, ul, a');
        children.forEach(child => {
            child.style.opacity = '0';
            child.style.transform = 'translateY(20px)';
            child.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        });

        revealObserver.observe(el);
    });
}

/**
 * Scroll Progress Indicator
 */
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress-bar';
    progressBar.innerHTML = '<div class="scroll-progress-fill"></div>';
    document.body.appendChild(progressBar);

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .scroll-progress-bar {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            height: 3px;
            background: rgba(255, 255, 255, 0.1);
            z-index: 10001;
        }
        .scroll-progress-fill {
            height: 100%;
            width: 0%;
            background: linear-gradient(90deg, #00d4aa, #00b4d8, #0077b6);
            transition: width 0.1s;
        }
    `;
    document.head.appendChild(style);

    const fill = progressBar.querySelector('.scroll-progress-fill');

    window.addEventListener('scroll', () => {
        const winHeight = window.innerHeight;
        const docHeight = document.documentElement.scrollHeight - winHeight;
        const scrolled = (window.scrollY / docHeight) * 100;
        fill.style.width = `${scrolled}%`;
    }, { passive: true });
}

/**
 * Velocity-based Scroll Animation
 */
function initVelocityScroll() {
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    let velocity = 0;

    const cards = document.querySelectorAll('.solution-card, .metric-card-small');

    function updateVelocity() {
        const currentScrollY = window.scrollY;
        const currentTime = performance.now();
        const deltaTime = currentTime - lastTime;

        if (deltaTime > 0) {
            velocity = Math.abs(currentScrollY - lastScrollY) / deltaTime * 16.67; // Normalize to 60fps
            velocity = Math.min(velocity, 50); // Cap velocity
        }

        // Apply subtle scale based on velocity
        const scale = 1 - (velocity * 0.001);

        cards.forEach(card => {
            if (velocity > 5) {
                card.style.transform = `scale(${scale})`;
            } else {
                card.style.transform = '';
            }
        });

        lastScrollY = currentScrollY;
        lastTime = currentTime;

        requestAnimationFrame(updateVelocity);
    }

    updateVelocity();
}

/**
 * Initialize Additional Features
 */
function initAdditionalFeatures() {
    initVideoOptimization();
    initHeroMouseEffect();
    initEnhancedScrollReveal();
    initScrollProgress();
    initVelocityScroll();
}

// Call additional features after main initialization
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(initAdditionalFeatures, 100);
        setTimeout(initAdvancedAnimationsV2, 200);
    });
} else {
    setTimeout(initAdditionalFeatures, 100);
    setTimeout(initAdvancedAnimationsV2, 200);
}

/**
 * Advanced Animations V2 - Award-Worthy Effects
 */
function initAdvancedAnimationsV2() {
    initSplitCharReveal();
    init3DCardDepth();
    initBreathingGlow();
    initFloatingOscillation();
    initScrollColorShift();
    initHoverDistortion();
    initTypewriterEffect();
    initCountUpOnScroll();
    initStaggeredGridReveal();
    initMorphingShapes();
    initWaveRipple();
    initHeroTitle3D();
}

/**
 * Split Character Reveal Animation
 */
function initSplitCharReveal() {
    const elements = document.querySelectorAll('.split-chars');

    elements.forEach(el => {
        const text = el.textContent;
        el.innerHTML = '';

        text.split('').forEach((char, i) => {
            const span = document.createElement('span');
            span.className = 'char';
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.cssText = `
                display: inline-block;
                opacity: 0;
                transform: translateY(50px) rotateX(-90deg);
                animation: charReveal 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.03}s forwards;
            `;
            el.appendChild(span);
        });
    });

    // Add keyframes if not exists
    if (!document.querySelector('#charRevealKeyframes')) {
        const style = document.createElement('style');
        style.id = 'charRevealKeyframes';
        style.textContent = `
            @keyframes charReveal {
                to {
                    opacity: 1;
                    transform: translateY(0) rotateX(0deg);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

/**
 * Refined 3D Card Depth Effect with Parallax
 */
function init3DCardDepth() {
    const cards = document.querySelectorAll('.solution-card, .metric-card-small, .use-case-slide');

    cards.forEach(card => {
        card.style.transformStyle = 'preserve-3d';

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10; // Max tilt 10deg
            const rotateY = ((x - centerX) / centerX) * 10;

            // Apply rotation to card
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

            // Move internal elements for parallax depth
            const innerElements = card.querySelectorAll('.card-icon, .card-title, .metric-value, .slide-image, .slide-content');
            innerElements.forEach((el, index) => {
                const depth = (index + 1) * 10; // Increasing depth for sequential elements
                const moveX = ((x - centerX) / centerX) * depth;
                const moveY = ((y - centerY) / centerY) * depth;
                el.style.transform = `translateZ(${depth * 2}px) translateX(${moveX}px) translateY(${moveY}px)`;
            });

            // Update shine effect
            const shine = card.querySelector('.card-shine');
            if (shine) {
                shine.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.15) 0%, transparent 80%)`;
                shine.style.opacity = '1';
            }
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';

            const innerElements = card.querySelectorAll('.card-icon, .card-title, .metric-value, .slide-image, .slide-content');
            innerElements.forEach(el => {
                el.style.transform = 'translateZ(0) translateX(0) translateY(0)';
            });

            const shine = card.querySelector('.card-shine');
            if (shine) {
                shine.style.opacity = '0';
            }
        });

        // Add shine element if needed
        if (!card.querySelector('.card-shine')) {
            const shine = document.createElement('div');
            shine.className = 'card-shine';
            card.appendChild(shine);
        }
    });

    // Add perspective to parent containers
    document.querySelectorAll('.solutions-grid, .metrics-grid-small, .use-cases-carousel').forEach(grid => {
        grid.style.perspective = '1000px';
    });
}

/**
 * Breathing Glow Effect
 */
function initBreathingGlow() {
    const glowElements = document.querySelectorAll('.glow-btn, .icon-glow, .video-card-glow, .badge-dot');

    glowElements.forEach((el, i) => {
        el.style.animation = `breathingGlow ${3 + (i % 3)}s ease-in-out infinite`;
        el.style.animationDelay = `${i * 0.5}s`;
    });

    if (!document.querySelector('#breathingGlowKeyframes')) {
        const style = document.createElement('style');
        style.id = 'breathingGlowKeyframes';
        style.textContent = `
            @keyframes breathingGlow {
                0%, 100% {
                    filter: brightness(1) drop-shadow(0 0 10px rgba(0, 212, 170, 0.4));
                }
                50% {
                    filter: brightness(1.2) drop-shadow(0 0 30px rgba(0, 212, 170, 0.8));
                }
            }
        `;
        document.head.appendChild(style);
    }
}

/**
 * Floating Oscillation Animation
 */
function initFloatingOscillation() {
    const floatingElements = document.querySelectorAll('.floating-orb, .floating-ring, .cta-orb');

    floatingElements.forEach((el, i) => {
        const duration = 4 + (i % 4);
        const delay = i * 0.3;
        const amplitude = 20 + (i % 3) * 10;

        let time = 0;
        const startY = parseFloat(getComputedStyle(el).top) || 0;
        const startX = parseFloat(getComputedStyle(el).left) || 0;

        function oscillate() {
            time += 0.02;
            const yOffset = Math.sin(time + delay) * amplitude;
            const xOffset = Math.cos(time * 0.7 + delay) * (amplitude * 0.5);
            const rotation = Math.sin(time * 0.5) * 5;

            el.style.transform = `translate(${xOffset}px, ${yOffset}px) rotate(${rotation}deg)`;
            requestAnimationFrame(oscillate);
        }

        oscillate();
    });
}

/**
 * Scroll-Triggered Background Color Shift
 */
function initScrollColorShift() {
    const sections = document.querySelectorAll('section');
    const colors = [
        'rgba(0, 212, 170, 0.03)',
        'rgba(0, 180, 216, 0.03)',
        'rgba(125, 216, 125, 0.03)',
        'rgba(0, 119, 182, 0.03)'
    ];

    window.addEventListener('scroll', () => {
        const scrollProgress = window.scrollY / (document.body.scrollHeight - window.innerHeight);
        const colorIndex = Math.floor(scrollProgress * colors.length);
        const nextColorIndex = Math.min(colorIndex + 1, colors.length - 1);
        const localProgress = (scrollProgress * colors.length) % 1;

        document.body.style.background = `
            linear-gradient(180deg, 
                #050807 0%,
                ${colors[colorIndex]} 30%,
                ${colors[nextColorIndex]} 70%,
                #050807 100%
            )
        `;
    }, { passive: true });
}

/**
 * Hover Distortion Effect
 */
function initHoverDistortion() {
    const distortElements = document.querySelectorAll('.slide-image, .hero-video-card');

    distortElements.forEach(el => {
        el.addEventListener('mouseenter', function () {
            this.style.transition = 'filter 0.4s ease';
            this.style.filter = 'saturate(1.2) hue-rotate(5deg)';
        });

        el.addEventListener('mouseleave', function () {
            this.style.filter = 'saturate(1) hue-rotate(0deg)';
        });

        el.addEventListener('mousemove', function (e) {
            const rect = this.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;

            const hueShift = (x - 0.5) * 10;
            const saturation = 1 + (y - 0.5) * 0.4;

            this.style.filter = `saturate(${saturation}) hue-rotate(${hueShift}deg)`;
        });
    });
}

/**
 * Typewriter Effect for Hero Description
 */
function initTypewriterEffect() {
    const typewriterElements = document.querySelectorAll('.typewriter');

    typewriterElements.forEach(el => {
        const text = el.textContent;
        el.textContent = '';
        el.style.borderRight = '2px solid var(--color-primary)';
        el.style.animation = 'cursorBlink 0.7s infinite';

        let i = 0;
        function typeChar() {
            if (i < text.length) {
                el.textContent += text.charAt(i);
                i++;
                setTimeout(typeChar, 30 + Math.random() * 50);
            } else {
                el.style.borderRight = 'none';
                el.style.animation = '';
            }
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(typeChar, 500);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(el);
    });

    if (!document.querySelector('#cursorBlinkKeyframes')) {
        const style = document.createElement('style');
        style.id = 'cursorBlinkKeyframes';
        style.textContent = `
            @keyframes cursorBlink {
                0%, 100% { border-color: transparent; }
                50% { border-color: var(--color-primary); }
            }
        `;
        document.head.appendChild(style);
    }
}

/**
 * Count Up Animation on Scroll
 */
function initCountUpOnScroll() {
    const statValues = document.querySelectorAll('.stat-value');

    statValues.forEach(el => {
        const originalText = el.textContent;
        const numMatch = originalText.match(/[\d.]+/);

        if (numMatch) {
            const num = parseFloat(numMatch[0]);
            const prefix = originalText.split(numMatch[0])[0];
            const suffix = originalText.split(numMatch[0])[1];

            el.textContent = prefix + '0' + suffix;

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateValue(el, 0, num, 2000, prefix, suffix);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            observer.observe(el);
        }
    });

    function animateValue(el, start, end, duration, prefix, suffix) {
        const startTime = performance.now();
        const isDecimal = end % 1 !== 0;

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 4);
            const current = start + (end - start) * easeProgress;

            el.textContent = prefix + (isDecimal ? current.toFixed(1) : Math.floor(current)) + suffix;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = prefix + (isDecimal ? end.toFixed(1) : end) + suffix;
            }
        }

        requestAnimationFrame(update);
    }
}

/**
 * Staggered Grid Reveal
 */
function initStaggeredGridReveal() {
    const grids = document.querySelectorAll('.solutions-grid, .metrics-grid-small');

    grids.forEach(grid => {
        const items = grid.children;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    Array.from(items).forEach((item, i) => {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(60px) scale(0.9)';
                        item.style.transition = `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.15}s`;

                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0) scale(1)';
                        }, 100);
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        observer.observe(grid);
    });
}

/**
 * Morphing Shapes Animation
 */
function initMorphingShapes() {
    const createMorphingShape = () => {
        const shape = document.createElement('div');
        shape.className = 'morphing-shape';
        shape.style.cssText = `
            position: fixed;
            width: ${100 + Math.random() * 200}px;
            height: ${100 + Math.random() * 200}px;
            border-radius: ${30 + Math.random() * 40}% ${30 + Math.random() * 40}% ${30 + Math.random() * 40}% ${30 + Math.random() * 40}%;
            background: radial-gradient(circle, rgba(0, 212, 170, 0.05) 0%, transparent 70%);
            pointer-events: none;
            z-index: -1;
            left: ${Math.random() * 100}vw;
            top: ${Math.random() * 100}vh;
            animation: shapeMorph ${15 + Math.random() * 10}s ease-in-out infinite;
        `;
        document.body.appendChild(shape);
        return shape;
    };

    // Create 3 morphing shapes
    for (let i = 0; i < 3; i++) {
        createMorphingShape();
    }

    if (!document.querySelector('#shapeMorphKeyframes')) {
        const style = document.createElement('style');
        style.id = 'shapeMorphKeyframes';
        style.textContent = `
            @keyframes shapeMorph {
                0%, 100% {
                    border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
                    transform: rotate(0deg) translate(0, 0);
                }
                25% {
                    border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%;
                    transform: rotate(90deg) translate(20px, -20px);
                }
                50% {
                    border-radius: 50% 60% 30% 60% / 30% 40% 70% 60%;
                    transform: rotate(180deg) translate(-10px, 30px);
                }
                75% {
                    border-radius: 60% 30% 60% 40% / 70% 50% 40% 50%;
                    transform: rotate(270deg) translate(15px, 10px);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

/**
 * Wave Ripple Effect on Section Enter
 */
function initWaveRipple() {
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const rippleContainer = document.createElement('div');
        rippleContainer.className = 'section-ripple-container';
        rippleContainer.style.cssText = `
            position: absolute;
            inset: 0;
            overflow: hidden;
            pointer-events: none;
            z-index: 0;
        `;

        if (section.style.position !== 'relative' && section.style.position !== 'absolute') {
            section.style.position = 'relative';
        }

        section.insertBefore(rippleContainer, section.firstChild);

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    createRipple(rippleContainer);
                }
            });
        }, { threshold: 0.3 });

        observer.observe(section);
    });

    function createRipple(container) {
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            left: 50%;
            top: 50%;
            width: 10px;
            height: 10px;
            border: 1px solid rgba(0, 212, 170, 0.3);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            animation: waveRipple 2s ease-out forwards;
        `;
        container.appendChild(ripple);

        setTimeout(() => ripple.remove(), 2000);
    }

    if (!document.querySelector('#waveRippleKeyframes')) {
        const style = document.createElement('style');
        style.id = 'waveRippleKeyframes';
        style.textContent = `
            @keyframes waveRipple {
                0% {
                    width: 10px;
                    height: 10px;
                    opacity: 1;
                }
                100% {
                    width: 200vw;
                    height: 200vw;
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}


/**
 * 3D Hero Title Animation
 */
function initHeroTitle3D() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;

    // Set initial transparency to avoid jump
    heroTitle.style.transition = 'transform 0.1s ease-out';
    heroTitle.style.transformStyle = 'preserve-3d';

    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 10; // -5 to 5 deg
        const y = (e.clientY / window.innerHeight - 0.5) * 10;

        heroTitle.style.transform = `perspective(1000px) rotateX(${-y}deg) rotateY(${x}deg)`;
    });

    // Reset on mouse leave
    document.addEventListener('mouseleave', () => {
        heroTitle.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
}
