// ===== CLIENT VIEW PAGE — SHARED JAVASCRIPT =====
// Works across all birthday client pages

(function() {
    'use strict';

    // ===== PAGE LOADER =====
    const loader = document.getElementById('page-loader');

    function hideLoader() {
        if (loader) {
            loader.classList.add('done');
            // Remove from DOM after fade animation completes
            setTimeout(function() {
                if (loader && loader.parentNode) {
                    loader.parentNode.removeChild(loader);
                }
            }, 800);
        }
    }

    // Wait for everything to load
    if (document.readyState === 'complete') {
        setTimeout(hideLoader, 1500);
    } else {
        window.addEventListener('load', function() {
            setTimeout(hideLoader, 1500);
        });
    }

    // ===== MOBILE MENU =====
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenuClose = document.getElementById('mobileMenuClose');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');

    if (mobileMenuBtn && mobileMenuOverlay) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenuOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    if (mobileMenuClose && mobileMenuOverlay) {
        mobileMenuClose.addEventListener('click', function() {
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileMenuOverlay && mobileMenuOverlay.classList.contains('active')) {
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // ===== LIGHTBOX =====
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const lightboxZoom = document.getElementById('lightboxZoom');

    const galleryItems = document.querySelectorAll('.gallery-item');
    const totalItems = galleryItems.length;

    let currentIndex = 0;
    let isZoomed = false;

    if (totalItems === 0) {
        console.error('No .gallery-item elements found!');
        return;
    }

    console.log('Gallery items found:', totalItems);

    // Gallery items: click to OPEN lightbox (no zoom here)
    galleryItems.forEach(function(item, index) {
        item.style.cursor = 'pointer';
        item.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            openLightbox(index);
        });
    });

    function openLightbox(index) {
        currentIndex = index;
        const item = galleryItems[index];
        const img = item.querySelector('img');
        const caption = item.getAttribute('data-caption') || img.alt || '';

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = caption;
        lightboxCounter.textContent = (index + 1) + ' / ' + totalItems;

        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Reset zoom state
        isZoomed = false;
        lightboxImg.classList.remove('zoomed');
        lightboxImg.style.cursor = 'zoom-in';
        lightboxImg.style.transform = 'scale(1)';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        isZoomed = false;
        lightboxImg.classList.remove('zoomed');
        lightboxImg.style.transform = 'scale(1)';
    }

    function nextImage() {
        currentIndex = (currentIndex + 1) % totalItems;
        openLightbox(currentIndex);
    }

    function prevImage() {
        currentIndex = (currentIndex - 1 + totalItems) % totalItems;
        openLightbox(currentIndex);
    }

    function toggleZoom() {
        if (!lightboxImg) return;
        isZoomed = !isZoomed;

        if (isZoomed) {
            lightboxImg.classList.add('zoomed');
            lightboxImg.style.cursor = 'zoom-out';
            lightboxImg.style.transform = 'scale(1.8)';
        } else {
            lightboxImg.classList.remove('zoomed');
            lightboxImg.style.cursor = 'zoom-in';
            lightboxImg.style.transform = 'scale(1)';
        }
    }

    // Close button
    if (lightboxClose) {
        lightboxClose.addEventListener('click', function(e) {
            e.stopPropagation();
            closeLightbox();
        });
    }

    // Prev/Next buttons
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', function(e) {
            e.stopPropagation();
            prevImage();
        });
    }

    if (lightboxNext) {
        lightboxNext.addEventListener('click', function(e) {
            e.stopPropagation();
            nextImage();
        });
    }

    // Zoom button
    if (lightboxZoom) {
        lightboxZoom.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleZoom();
        });
    }

    // Click on image to zoom
    if (lightboxImg) {
        lightboxImg.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleZoom();
        });
    }

    // Click outside to close (only if not zoomed)
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox && !isZoomed) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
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
        }
    });

    // Download button
    const downloadBtn = document.getElementById('lightboxDownload');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            const link = document.createElement('a');
            link.href = lightboxImg.src;
            link.download = 'prince-photo-' + (currentIndex + 1) + '.jpg';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
    }

    // Share button
    const shareBtn = document.getElementById('lightboxShare');
    if (shareBtn) {
        shareBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            if (navigator.share) {
                navigator.share({ title: 'Prince Photography', url: window.location.href });
            } else {
                navigator.clipboard.writeText(window.location.href);
                alert('Link copied to clipboard!');
            }
        });
    }

    console.log('Prince Photography — Client View JS Loaded');
})();