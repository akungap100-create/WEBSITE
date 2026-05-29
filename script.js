// ===== SMOOTH PAGE TRANSITIONS =====
const pageTransition = document.getElementById('pageTransition');

function navigateToPage(url) {
    if (!pageTransition) {
        window.location.href = url;
        return;
    }

    // Show transition overlay
    pageTransition.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Wait for transition animation, then navigate
    setTimeout(() => {
        window.location.href = url;
    }, 600);
}

// Intercept all internal link clicks
function initPageTransitions() {
    // All links that point to local pages (not external, not anchors)
    const internalLinks = document.querySelectorAll('a[href]');

    internalLinks.forEach(link => {
        const href = link.getAttribute('href');

        // Skip external links, anchor-only links, and javascript links
        if (href.startsWith('http') || href.startsWith('#') || href.startsWith('javascript:') || href.startsWith('mailto:') || href.startsWith('tel:')) {
            return;
        }

        // Skip links with target="_blank"
        if (link.getAttribute('target') === '_blank') {
            return;
        }

        link.addEventListener('click', function(e) {
            // Don't intercept if user is holding modifier keys (ctrl, cmd, shift)
            if (e.ctrlKey || e.metaKey || e.shiftKey) {
                return;
            }

            e.preventDefault();
            navigateToPage(href);
        });
    });
}

// ===== Mobile Menu =====
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenuClose = document.getElementById('mobileMenuClose');
const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

function openMobileMenu() {
    if (!mobileMenuOverlay) return;
    mobileMenuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    mobileNavLinks.forEach((link, index) => {
        link.style.opacity = '0';
        link.style.transform = 'translateY(20px)';
        setTimeout(() => {
            link.style.transition = 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            link.style.opacity = '1';
            link.style.transform = 'translateY(0)';
        }, 100 + (index * 70));
    });
}

function closeMobileMenu() {
    if (!mobileMenuOverlay) return;
    mobileMenuOverlay.classList.remove('active');
    document.body.style.overflow = '';

    mobileNavLinks.forEach(link => {
        link.style.opacity = '';
        link.style.transform = '';
        link.style.transition = '';
    });
}

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openMobileMenu();
    });
}

if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeMobileMenu();
    });
}

if (mobileMenuOverlay) {
    mobileMenuOverlay.addEventListener('click', (e) => {
        if (e.target === mobileMenuOverlay) {
            closeMobileMenu();
        }
    });
}

mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileNavLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        closeMobileMenu();
    });
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenuOverlay && mobileMenuOverlay.classList.contains('active')) {
        closeMobileMenu();
    }
});

// ===== LIGHTBOX =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const lightboxZoomIn = document.getElementById('lightboxZoomIn');
const lightboxZoomOut = document.getElementById('lightboxZoomOut');
const lightboxReset = document.getElementById('lightboxReset');
const lightboxCaptionTitle = document.getElementById('lightboxCaptionTitle');
const featuredCards = document.querySelectorAll('.featured-card');

let currentLightboxIndex = 0;
let lightboxScale = 1;

function openLightbox(index) {
    currentLightboxIndex = index;
    const card = featuredCards[index];
    if (!card) return;

    const img = card.querySelector('img');
    const caption = card.dataset.caption || card.querySelector('.card-title').textContent;

    if (lightboxImg) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
    }
    if (lightboxCaptionTitle) {
        lightboxCaptionTitle.textContent = caption;
    }

    lightboxScale = 1;
    if (lightboxImg) lightboxImg.style.transform = 'scale(1)';

    if (lightbox) {
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeLightbox() {
    if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    lightboxScale = 1;
    if (lightboxImg) lightboxImg.style.transform = 'scale(1)';
}

function showPrevImage() {
    currentLightboxIndex = (currentLightboxIndex - 1 + featuredCards.length) % featuredCards.length;
    updateLightboxImage();
}

function showNextImage() {
    currentLightboxIndex = (currentLightboxIndex + 1) % featuredCards.length;
    updateLightboxImage();
}

function updateLightboxImage() {
    const card = featuredCards[currentLightboxIndex];
    if (!card) return;

    const img = card.querySelector('img');
    const caption = card.dataset.caption || card.querySelector('.card-title').textContent;

    if (lightboxImg) {
        lightboxImg.style.opacity = '0';
        setTimeout(() => {
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightboxImg.style.opacity = '1';
        }, 150);
    }
    if (lightboxCaptionTitle) {
        lightboxCaptionTitle.textContent = caption;
    }
    lightboxScale = 1;
    if (lightboxImg) lightboxImg.style.transform = 'scale(1)';
}

function zoomIn() {
    lightboxScale = Math.min(lightboxScale + 0.25, 3);
    if (lightboxImg) lightboxImg.style.transform = `scale(${lightboxScale})`;
}

function zoomOut() {
    lightboxScale = Math.max(lightboxScale - 0.25, 0.5);
    if (lightboxImg) lightboxImg.style.transform = `scale(${lightboxScale})`;
}

function resetZoom() {
    lightboxScale = 1;
    if (lightboxImg) lightboxImg.style.transform = 'scale(1)';
}

// Bind featured cards to open lightbox
featuredCards.forEach((card, index) => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openLightbox(index);
    });
});

// Lightbox controls
if (lightboxClose) lightboxClose.addEventListener('click', (e) => { e.stopPropagation(); closeLightbox(); });
if (lightboxPrev) lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); showPrevImage(); });
if (lightboxNext) lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); showNextImage(); });
if (lightboxZoomIn) lightboxZoomIn.addEventListener('click', (e) => { e.stopPropagation(); zoomIn(); });
if (lightboxZoomOut) lightboxZoomOut.addEventListener('click', (e) => { e.stopPropagation(); zoomOut(); });
if (lightboxReset) lightboxReset.addEventListener('click', (e) => { e.stopPropagation(); resetZoom(); });

// Close on overlay click
if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;

    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrevImage();
    if (e.key === 'ArrowRight') showNextImage();
    if (e.key === '+' || e.key === '=') zoomIn();
    if (e.key === '-') zoomOut();
});

// Swipe gestures for mobile
let touchStartX = 0;
let touchEndX = 0;

if (lightbox) {
    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
}

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            showNextImage();
        } else {
            showPrevImage();
        }
    }
}

// ===== Desktop Sidebar Active Link =====
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });

    if (mobileNavLinks) {
        mobileNavLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
});

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== Scroll Reveal =====
const revealElements = document.querySelectorAll('.philosophy, .featured, .footer, .portfolio-header-section, .portfolio-categories-section');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
});

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    // Start page transitions system
    initPageTransitions();

    // Fade in page content
    requestAnimationFrame(() => {
        document.body.classList.add('loaded');
    });

    console.log('Prince Photography site loaded with smooth transitions!');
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