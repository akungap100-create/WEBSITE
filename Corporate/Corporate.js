/* ===== BIRTHDAY SHOOTS — INTERACTIVE SCRIPTS ===== */

document.addEventListener('DOMContentLoaded', function() {

    /* ============================================ */
    /* ===== IMMEDIATE VISIBILITY FIX ===== */
    /* ============================================ */
    document.querySelectorAll('.whats-included, .category-cta, .client-gallery-section, .client-card').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
        el.classList.add('active');
    });


    /* ============================================ */
    /* ===== IMMEDIATE VISIBILITY FIX ===== */
    /* ============================================ */
    // Force CTA section to be visible immediately, then animate
    const ctaSection = document.querySelector('.category-cta');
    if (ctaSection) {
        ctaSection.style.opacity = '1';
        ctaSection.style.transform = 'translateY(0)';
        ctaSection.classList.add('active');
    }

    // Also force other sections to be visible
    const allSections = document.querySelectorAll('.whats-included, .client-gallery-section');
    allSections.forEach(section => {
        section.style.opacity = '1';
        section.style.transform = 'translateY(0)';
        section.classList.add('active');
    });

    /* ============================================ */
    /* ===== MOBILE MENU TOGGLE ===== */
    /* ============================================ */
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    const mobileMenuClose = document.getElementById('mobileMenuClose');

    if (mobileMenuBtn && mobileMenuOverlay) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenuOverlay.classList.add('active');
            mobileMenuBtn.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    if (mobileMenuClose && mobileMenuOverlay) {
        mobileMenuClose.addEventListener('click', function() {
            mobileMenuOverlay.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Close menu when clicking on nav links
    const mobileNavLinks = document.querySelectorAll('.mobile-menu-overlay .nav-item');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenuOverlay.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    /* ============================================ */
    /* ===== FILTER PILLS FUNCTIONALITY ===== */
    /* ============================================ */
    const filterPills = document.querySelectorAll('.filter-pill');
    const clientCards = document.querySelectorAll('.client-card');

    filterPills.forEach(pill => {
        pill.addEventListener('click', function() {
            filterPills.forEach(p => p.classList.remove('active'));
            this.classList.add('active');

            const filter = this.getAttribute('data-filter');

            clientCards.forEach((card, index) => {
                const category = card.getAttribute('data-category');

                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    card.style.display = 'block';
                    card.style.animation = 'none';
                    card.offsetHeight;
                    card.style.animation = `galleryItemIn 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.05}s forwards`;
                } else {
                    card.classList.add('hidden');
                    card.style.display = 'none';
                }
            });
        });
    });

    /* ============================================ */
    /* ===== SMOOTH SCROLL FOR ANCHOR LINKS ===== */
    /* ============================================ */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    /* ============================================ */
    /* ===== SIDEBAR ACTIVE NAV HIGHLIGHT ===== */
    /* ============================================ */
    const currentPage = window.location.pathname.split('/').pop() || 'birthday-shoots.html';
    const sidebarNavItems = document.querySelectorAll('.sidebar-float .nav-item');

    sidebarNavItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href && href.includes(currentPage)) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    /* ============================================ */
    /* ===== PARALLAX HERO EFFECT ===== */
    /* ============================================ */
    const heroImage = document.querySelector('.category-hero-image img');
    const heroSection = document.querySelector('.category-hero');

    if (heroImage && heroSection && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        let ticking = false;

        window.addEventListener('scroll', function() {
            if (!ticking) {
                window.requestAnimationFrame(function() {
                    const scrollY = window.scrollY;
                    const heroHeight = heroSection.offsetHeight;

                    if (scrollY < heroHeight) {
                        const parallaxValue = scrollY * 0.4;
                        heroImage.style.transform = `translateY(${parallaxValue}px) scale(1.1)`;
                    }

                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    /* ============================================ */
    /* ===== TOUCH DEVICE OPTIMIZATIONS ===== */
    /* ============================================ */
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

    if (isTouchDevice) {
        clientCards.forEach(card => {
            card.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.98)';
            });
            card.addEventListener('touchend', function() {
                this.style.transform = '';
            });
        });
    }

    /* ============================================ */
    /* ===== NAVBAR SCROLL EFFECT ===== */
    /* ============================================ */
    const mobileNavbar = document.querySelector('.mobile-navbar');

    if (mobileNavbar) {
        window.addEventListener('scroll', function() {
            const currentScrollY = window.scrollY;

            if (currentScrollY > 100) {
                mobileNavbar.style.background = 'rgba(5,5,5,0.98)';
                mobileNavbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.3)';
            } else {
                mobileNavbar.style.background = 'rgba(5,5,5,0.92)';
                mobileNavbar.style.boxShadow = 'none';
            }
        });
    }

    /* ============================================ */
    /* ===== KEYBOARD NAVIGATION ===== */
    /* ============================================ */
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileMenuOverlay && mobileMenuOverlay.classList.contains('active')) {
            mobileMenuOverlay.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    console.log('🎂 Birthday Shoots page loaded — all sections visible!');
});
// ===== PAGE LOADER =====
(function() {
    const loader = document.getElementById('page-loader');
    
    function hideLoader() {
        loader.classList.add('done');
        // Remove from DOM after transition
        setTimeout(() => {
            if (loader.parentNode) {
                loader.parentNode.removeChild(loader);
            }
        }, 800);
    }
    
    // Wait for page to fully load
    if (document.readyState === 'complete') {
        setTimeout(hideLoader, 1800);
    } else {
        window.addEventListener('load', function() {
            setTimeout(hideLoader, 1800); // minimum display time 1.8s
        });
    }
})();
// ===== PAGE LOADER =====
(function() {
    const loader = document.getElementById('page-loader');
    
    function hideLoader() {
        loader.classList.add('done');
        // Remove from DOM after transition
        setTimeout(() => {
            if (loader.parentNode) {
                loader.parentNode.removeChild(loader);
            }
        }, 800);
    }
    
    // Wait for page to fully load
    if (document.readyState === 'complete') {
        setTimeout(hideLoader, 1800);
    } else {
        window.addEventListener('load', function() {
            setTimeout(hideLoader, 1800); // minimum display time 1.8s
        });
    }
})();