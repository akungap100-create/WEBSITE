/* ===== CULTURAL DOCUMENTATION — INTERACTIVE SCRIPTS ===== */

document.addEventListener('DOMContentLoaded', function() {

    /* ===== HIDE PAGE LOADER ===== */
    const pageLoader = document.getElementById('page-loader');
    if (pageLoader) {
        setTimeout(() => { pageLoader.classList.add('done'); }, 1500);
    }

    /* ===== MOBILE MENU ===== */
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    const mobileMenuClose = document.getElementById('mobileMenuClose');

    if (mobileMenuBtn && mobileMenuOverlay) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    if (mobileMenuClose && mobileMenuOverlay) {
        mobileMenuClose.addEventListener('click', () => {
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    /* ===== NAVBAR SCROLL ===== */
    const mobileNavbar = document.querySelector('.mobile-navbar');
    if (mobileNavbar) {
        window.addEventListener('scroll', () => {
            mobileNavbar.style.background = window.scrollY > 100 
                ? 'rgba(5,5,5,0.98)' : 'rgba(5,5,5,0.92)';
        });
    }

    /* ===== ESCAPE KEY ===== */
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenuOverlay?.classList.contains('active')) {
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    console.log('🏛️ Cultural Documentation page loaded');
});