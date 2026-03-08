/* ═══════════════════════════════════════════════════
   FARANG BAR PATTAYA — Script
   ═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    /* ─── Hero Slideshow ─── */
    const heroSlideshow = document.getElementById('heroSlideshow');
    const heroImages = [
        'images/Chats_hd_034.jpg',
        'images/Chats_hd_042.jpg',
        'images/Chats_hd_043.jpg',
        'images/Chats_hd_038.jpg',
        'images/Chats_hd_050.jpg',
        'images/Chats_hd_046.jpg',
        'images/Chats_hd_035.jpg',
    ];
    heroImages.forEach((src, i) => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = 'Farang Bar Pattaya vibes';
        if (i === 0) img.classList.add('active');
        heroSlideshow.appendChild(img);
    });
    let currentSlide = 0;
    const slides = heroSlideshow.querySelectorAll('img');
    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 4500);

    /* ─── Navbar scroll effect ─── */
    const navbar = document.getElementById('navbar');
    const stickyActions = document.getElementById('stickyActions');
    const onScroll = () => {
        const scrolled = window.scrollY > 80;
        navbar.classList.toggle('scrolled', scrolled);
        stickyActions.classList.toggle('visible', window.scrollY > 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ─── Mobile nav toggle ─── */
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    /* ─── Scroll reveal ─── */
    const revealEls = document.querySelectorAll(
        '.section-header, .about-image, .about-text, .menu-card, .gallery-item, .contact-map, .contact-details, .info-item, .parallax-content, .reviews-summary, .review-card, .reviews-bottom-cta'
    );
    revealEls.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => observer.observe(el));

    /* ─── Counter animation ─── */
    const counters = document.querySelectorAll('.stat-number');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = +el.dataset.target;
                const duration = 1500;
                const step = target / (duration / 16);
                let current = 0;
                const tick = () => {
                    current += step;
                    if (current >= target) {
                        el.textContent = target;
                    } else {
                        el.textContent = Math.floor(current);
                        requestAnimationFrame(tick);
                    }
                };
                tick();
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(c => counterObserver.observe(c));

    /* ─── Gallery filter ─── */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    /* ─── Lightbox ─── */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    let lightboxIndex = 0;
    let visibleItems = [];

    const updateVisibleItems = () => {
        visibleItems = Array.from(galleryItems).filter(
            item => !item.classList.contains('hidden')
        );
    };

    const openLightbox = (index) => {
        updateVisibleItems();
        lightboxIndex = index;
        const img = visibleItems[lightboxIndex]?.querySelector('img');
        if (img) {
            lightboxImg.src = img.src;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    galleryItems.forEach((item, i) => {
        item.addEventListener('click', () => {
            updateVisibleItems();
            const idx = visibleItems.indexOf(item);
            if (idx !== -1) openLightbox(idx);
        });
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        lightboxIndex = (lightboxIndex - 1 + visibleItems.length) % visibleItems.length;
        const img = visibleItems[lightboxIndex]?.querySelector('img');
        if (img) lightboxImg.src = img.src;
    });

    lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        lightboxIndex = (lightboxIndex + 1) % visibleItems.length;
        const img = visibleItems[lightboxIndex]?.querySelector('img');
        if (img) lightboxImg.src = img.src;
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') lightboxPrev.click();
        if (e.key === 'ArrowRight') lightboxNext.click();
    });

    /* ─── Load More gallery button ─── */
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const extraImages = [
        { src: 'images/Chats_hd_026.jpg', cat: 'vibes' },
        { src: 'images/Chats_hd_027.jpg', cat: 'crowd' },
        { src: 'images/Chats_hd_028.jpg', cat: 'drinks' },
        { src: 'images/Chats_hd_029.jpg', cat: 'vibes' },
        { src: 'images/Chats_hd_030.jpg', cat: 'crowd' },
        { src: 'images/Chats_hd_037.jpg', cat: 'vibes' },
        { src: 'images/Chats_hd_044.jpg', cat: 'drinks' },
        { src: 'images/Chats_hd_047.jpg', cat: 'crowd' },
        { src: 'images/Chats_hd_048.jpg', cat: 'vibes' },
        { src: 'images/Chats_hd_049.jpg', cat: 'drinks' },
        { src: 'images/Chats_hd_019.jpg', cat: 'crowd' },
        { src: 'images/Chats_hd_020.jpg', cat: 'vibes' },
    ];
    let loaded = false;
    loadMoreBtn.addEventListener('click', () => {
        if (loaded) return;
        loaded = true;
        const grid = document.getElementById('galleryGrid');
        const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
        extraImages.forEach(({ src, cat }) => {
            const div = document.createElement('div');
            div.className = 'gallery-item reveal visible';
            div.dataset.category = cat;
            if (activeFilter !== 'all' && cat !== activeFilter) {
                div.classList.add('hidden');
            }
            const img = document.createElement('img');
            img.src = src;
            img.alt = 'Farang Bar ' + cat;
            img.loading = 'lazy';
            div.appendChild(img);
            div.addEventListener('click', () => {
                updateVisibleItems();
                const idx = visibleItems.indexOf(div);
                if (idx !== -1) openLightbox(idx);
            });
            grid.appendChild(div);
        });
        loadMoreBtn.textContent = 'All Photos Loaded';
        loadMoreBtn.disabled = true;
        loadMoreBtn.style.opacity = 0.4;
        loadMoreBtn.style.cursor = 'default';
    });

    /* ─── Smooth parallax on scroll ─── */
    const parallaxDivider = document.querySelector('.parallax-divider');
    if (parallaxDivider && window.innerWidth > 768) {
        window.addEventListener('scroll', () => {
            const rect = parallaxDivider.getBoundingClientRect();
            const speed = 0.35;
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const offset = (window.innerHeight - rect.top) * speed;
                parallaxDivider.style.backgroundPositionY = -offset + 'px';
            }
        }, { passive: true });
    }

    /* ─── Smooth scroll for anchor links ─── */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
    /* ─── Reviews carousel ─── */
    const reviewsCarousel = document.getElementById('reviewsCarousel');
    const reviewsPrev = document.getElementById('reviewsPrev');
    const reviewsNext = document.getElementById('reviewsNext');
    if (reviewsCarousel && reviewsPrev && reviewsNext) {
        const getScrollAmount = () => {
            const card = reviewsCarousel.querySelector('.review-card');
            return card ? card.offsetWidth + 24 : 340;
        };
        reviewsPrev.addEventListener('click', () => {
            reviewsCarousel.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
        });
        reviewsNext.addEventListener('click', () => {
            reviewsCarousel.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
        });
        // Auto-scroll
        let autoScroll = setInterval(() => {
            const maxScroll = reviewsCarousel.scrollWidth - reviewsCarousel.clientWidth;
            if (reviewsCarousel.scrollLeft >= maxScroll - 10) {
                reviewsCarousel.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                reviewsCarousel.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
            }
        }, 5000);
        reviewsCarousel.addEventListener('mouseenter', () => clearInterval(autoScroll));
        reviewsCarousel.addEventListener('mouseleave', () => {
            autoScroll = setInterval(() => {
                const maxScroll = reviewsCarousel.scrollWidth - reviewsCarousel.clientWidth;
                if (reviewsCarousel.scrollLeft >= maxScroll - 10) {
                    reviewsCarousel.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    reviewsCarousel.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
                }
            }, 5000);
        });
    }

});
