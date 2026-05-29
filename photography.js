// ===== FILTER PILLS =====
const filterPills = document.querySelectorAll('.filter-pill');
const collectionCards = document.querySelectorAll('.collection-card');

function filterCollections(category) {
    collectionCards.forEach(card => {
        const cardCategory = card.dataset.category;
        
        if (category === 'all' || cardCategory === category) {
            card.classList.remove('hidden');
            // Re-trigger animation
            card.style.animation = 'none';
            card.offsetHeight; // Trigger reflow
            card.style.animation = '';
        } else {
            card.classList.add('hidden');
        }
    });
}

filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
        // Remove active from all pills
        filterPills.forEach(p => p.classList.remove('active'));
        // Add active to clicked pill
        pill.classList.add('active');
        
        const filter = pill.dataset.filter;
        filterCollections(filter);
    });
});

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

// ===== Scroll Reveal =====
const revealElements = document.querySelectorAll('.photography-header-section, .filter-section, .collections-section, .footer');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => {
    revealObserver.observe(el);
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

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    requestAnimationFrame(() => {
        document.body.classList.add('loaded');
    });

    console.log('Prince Photography — Photography Collections with Filters loaded!');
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
