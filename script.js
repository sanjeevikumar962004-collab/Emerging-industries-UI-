/* ==========================================================================
   Stackly Renewable Energy - Interactive JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Header Scroll Effect
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Helper to lock / unlock body scrolling for mobile menu
    let savedScrollPosition = 0;

    const preventBodyScroll = (e) => {
        if (navMenu && navMenu.contains(e.target)) {
            return; // Allow internal menu scrolling
        }
        if (e.cancelable) {
            e.preventDefault();
        }
    };

    const setMenuState = (isOpen) => {
        if (!navMenu || !mobileToggle) return;
        const isCurrentlyOpen = navMenu.classList.contains('active');
        if (isOpen === isCurrentlyOpen) return;

        if (isOpen) {
            savedScrollPosition = window.pageYOffset || document.documentElement.scrollTop;
            navMenu.classList.add('active');
            mobileToggle.classList.add('active');
            document.body.classList.add('menu-open');
            document.documentElement.classList.add('menu-open');
            document.body.style.top = `-${savedScrollPosition}px`;
            window.addEventListener('touchmove', preventBodyScroll, { passive: false });
            window.addEventListener('wheel', preventBodyScroll, { passive: false });
        } else {
            navMenu.classList.remove('active');
            mobileToggle.classList.remove('active');
            document.body.classList.remove('menu-open');
            document.documentElement.classList.remove('menu-open');
            document.body.style.top = '';
            window.scrollTo(0, savedScrollPosition);
            window.removeEventListener('touchmove', preventBodyScroll);
            window.removeEventListener('wheel', preventBodyScroll);
        }
    };

    // 2. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isActive = navMenu.classList.contains('active');
            setMenuState(!isActive);
        });

        // Close menu when clicking links or CTA inside menu
        document.querySelectorAll('.nav-link, .nav-mobile-cta a').forEach(link => {
            link.addEventListener('click', () => {
                setMenuState(false);
            });
        });

        // Close menu when pressing Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                setMenuState(false);
            }
        });

        // Close menu when resizing to desktop viewports
        window.addEventListener('resize', () => {
            if (window.innerWidth > 1024 && navMenu.classList.contains('active')) {
                setMenuState(false);
            }
        });
    }

    // 3. Search Modal Overlay Toggle
    const searchToggle = document.getElementById('searchToggle');
    const searchModal = document.getElementById('searchModal');
    const closeSearch = document.getElementById('closeSearch');
    const searchInput = document.getElementById('searchInput');

    if (searchToggle && searchModal && closeSearch) {
        searchToggle.addEventListener('click', () => {
            setMenuState(false);
            searchModal.classList.add('active');
            setTimeout(() => searchInput.focus(), 100);
        });

        closeSearch.addEventListener('click', () => {
            searchModal.classList.remove('active');
        });

        searchModal.addEventListener('click', (e) => {
            if (e.target === searchModal) {
                searchModal.classList.remove('active');
            }
        });

        if (searchInput) {
            searchInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    if (searchInput.value.trim() !== '') {
                        window.location.href = '404.html';
                    }
                }
            });
        }
    }

    // 4. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Stat Counter Animation on Scroll
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    const animateStats = () => {
        const statsSection = document.querySelector('.stats-section');
        if (!statsSection) return;

        const sectionPos = statsSection.getBoundingClientRect().top;
        const screenPos = window.innerHeight / 1.2;

        if (sectionPos < screenPos && !animated) {
            animated = true;
            statNumbers.forEach(stat => {
                const targetText = stat.innerText;
                const hasPlus = targetText.includes('+');
                const hasM = targetText.includes('M');
                const numericVal = parseFloat(targetText.replace(/[^0-9.]/g, ''));
                
                let start = 0;
                const duration = 1500;
                const stepTime = 30;
                const steps = duration / stepTime;
                const increment = numericVal / steps;

                const timer = setInterval(() => {
                    start += increment;
                    if (start >= numericVal) {
                        stat.innerText = targetText;
                        clearInterval(timer);
                    } else {
                        let formatted = start.toFixed(numericVal % 1 !== 0 ? 1 : 0);
                        stat.innerText = formatted + (hasM ? 'M' : '') + (hasPlus ? '+' : '');
                    }
                }, stepTime);
            });
        }
    };

    window.addEventListener('scroll', animateStats);
    animateStats(); // Run once on load if already in viewport

    // 6. Resources Filter Tab Switching
    const filterButtons = document.querySelectorAll('.resources-filters .filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });
});
