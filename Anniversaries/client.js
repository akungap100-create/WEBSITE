/**
 * Prince Photography — Client Anniversary Gallery
 * Premium Apple-level interactions & lightbox
 */

document.addEventListener('DOMContentLoaded', function() {

    // ============================================
    // ===== MOBILE MENU =====
    // ============================================
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenuClose = document.getElementById('mobileMenuClose');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');

    if (mobileMenuBtn && mobileMenuOverlay) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuOverlay.classList.add('active');
            mobileMenuBtn.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    if (mobileMenuClose && mobileMenuOverlay) {
        mobileMenuClose.addEventListener('click', closeMobileMenu);
        mobileMenuOverlay.addEventListener('click', (e) => {
            if (e.target === mobileMenuOverlay) closeMobileMenu();
        });
    }

    function closeMobileMenu() {
        mobileMenuOverlay.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
        document.body.style.overflow = '';
    }

    // ============================================
    // ===== SCROLL REVEAL =====
    // ============================================
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    // ============================================
    // ===== GALLERY LIGHTBOX =====
    // ============================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const lightboxZoom = document.getElementById('lightboxZoom');
    const lightboxLoading = document.getElementById('lightboxLoading');

    let currentIndex = 0;
    let isZoomed = false;
    const totalItems = galleryItems.length;

    // Build gallery data array
    const galleryData = Array.from(galleryItems).map(item => ({
        src: item.querySelector('img').src,
        alt: item.querySelector('img').alt,
        caption: item.dataset.caption || item.querySelector('img').alt
    }));

    // Open lightbox
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => openLightbox(index));

        // Subtle hover sound effect (optional - can be enabled)
        item.addEventListener('mouseenter', () => {
            item.style.transitionDelay = '0s';
        });
    });

    function openLightbox(index) {
        currentIndex = index;
        isZoomed = false;
        lightboxImg.classList.remove('zoomed');
        updateLightboxImage();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        isZoomed = false;
        lightboxImg.classList.remove('zoomed');
    }

    function updateLightboxImage() {
        const data = galleryData[currentIndex];

        // Show loading spinner
        lightboxLoading.classList.add('active');
        lightboxImg.style.opacity = '0';

        const img = new Image();
        img.onload = () => {
            lightboxImg.src = data.src;
            lightboxImg.alt = data.alt;
            lightboxCaption.textContent = data.caption;
            lightboxCounter.textContent = `${currentIndex + 1} / ${totalItems}`;
            lightboxLoading.classList.remove('active');

            // Small delay for smooth transition
            setTimeout(() => {
                lightboxImg.style.opacity = '1';
            }, 50);
        };
        img.src = data.src;
    }

    function nextImage() {
        currentIndex = (currentIndex + 1) % totalItems;
        isZoomed = false;
        lightboxImg.classList.remove('zoomed');
        updateLightboxImage();
    }

    function prevImage() {
        currentIndex = (currentIndex - 1 + totalItems) % totalItems;
        isZoomed = false;
        lightboxImg.classList.remove('zoomed');
        updateLightboxImage();
    }

    function toggleZoom() {
        isZoomed = !isZoomed;
        lightboxImg.classList.toggle('zoomed', isZoomed);
        lightboxZoom.textContent = isZoomed ? '🔍─' : '🔍';
    }

    // Event listeners
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); nextImage(); });
    lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); prevImage(); });
    lightboxZoom.addEventListener('click', (e) => { e.stopPropagation(); toggleZoom(); });

    // Click outside to close (but not on image)
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-stage')) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowRight':
                nextImage();
                break;
            case 'ArrowLeft':
                prevImage();
                break;
            case ' ':
                e.preventDefault();
                toggleZoom();
                break;
        }
    });

    // Touch/swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextImage(); // Swipe left → next
            } else {
                prevImage(); // Swipe right → prev
            }
        }
    }

    // Download button
    const lightboxDownload = document.getElementById('lightboxDownload');
    if (lightboxDownload) {
        lightboxDownload.addEventListener('click', (e) => {
            e.stopPropagation();
            const link = document.createElement('a');
            link.href = galleryData[currentIndex].src;
            link.download = `Prince-Photo-${currentIndex + 1}.jpg`;
            link.click();
        });
    }

    // Share button
    const lightboxShare = document.getElementById('lightboxShare');
    if (lightboxShare) {
        lightboxShare.addEventListener('click', async (e) => {
            e.stopPropagation();
            if (navigator.share) {
                try {
                    await navigator.share({
                        title: 'Prince Photography — Anniversary Gallery',
                        text: galleryData[currentIndex].caption,
                        url: window.location.href
                    });
                } catch (err) {
                    // User cancelled or share failed
                }
            } else {
                // Fallback: copy link to clipboard
                navigator.clipboard.writeText(window.location.href);
                lightboxShare.textContent = '✓';
                setTimeout(() => lightboxShare.textContent = '↗', 2000);
            }
        });
    }

    // ============================================
    // ===== PARALLAX SCROLL EFFECT =====
    // ============================================
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const parallaxElements = document.querySelectorAll('.client-info-section::after');

                // Subtle parallax on info section
                const infoSection = document.querySelector('.client-info-section');
                if (infoSection && scrolled < window.innerHeight) {
                    infoSection.style.transform = `translateY(${scrolled * 0.05}px)`;
                }

                ticking = false;
            });
            ticking = true;
        }
    });

    // ============================================
    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ============================================
    // ===== SIDEBAR FLOAT ANIMATION PAUSE ON SCROLL =====
    // ============================================
    const sidebar = document.getElementById('sidebar');
    let scrollTimeout;

    window.addEventListener('scroll', () => {
        if (sidebar) {
            sidebar.style.animationPlayState = 'paused';
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                sidebar.style.animationPlayState = 'running';
            }, 150);
        }
    });

    // ============================================
    // ===== GALLERY ITEM INTERSECTION OBSERVER =====
    // ===== (Triggers entrance animation) =====
    // ============================================
    const galleryObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, { threshold: 0.1 });

    galleryItems.forEach(item => {
        item.style.animationPlayState = 'paused';
        galleryObserver.observe(item);
    });

    // ============================================
    // ===== DETAIL CARD HOVER EFFECT =====
    // ============================================
    const detailCards = document.querySelectorAll('.detail-card');
    detailCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-6px) scale(1.02)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // ============================================
    // ===== PREFERS REDUCED MOTION =====
    // ============================================
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (prefersReducedMotion.matches) {
        galleryItems.forEach(item => {
            item.style.animation = 'none';
            item.style.opacity = '1';
        });
    }

    console.log('🎉 Prince Photography — Client Gallery Loaded');
    console.log(`📸 ${totalItems} photos ready for viewing`);
});