document.addEventListener('DOMContentLoaded', function () {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    /* =========================================================================
       1. Color Theme Toggle (Dark / Light with Persistence)
       ========================================================================= */
    const themeToggle = document.getElementById('themeToggle');
    const rootEl = document.documentElement;

    function syncThemeButton(theme) {
        if (!themeToggle) return;
        const isLight = theme === 'light';
        themeToggle.setAttribute('aria-pressed', String(isLight));
        themeToggle.setAttribute(
            'aria-label',
            isLight ? 'Switch to dark theme' : 'Switch to light theme'
        );
    }

    const initialTheme = rootEl.getAttribute('data-theme') || 'dark';
    syncThemeButton(initialTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            const current = rootEl.getAttribute('data-theme') || 'dark';
            const next = current === 'dark' ? 'light' : 'dark';
            rootEl.setAttribute('data-theme', next);
            syncThemeButton(next);
            try {
                localStorage.setItem('portfolio-theme', next);
            } catch (e) {
                // Ignore storage restrictions
            }
        });
    }

    /* =========================================================================
       2. Mobile Navigation Drawer
       ========================================================================= */
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    function setMobileMenuOpen(isOpen) {
        if (!mobileMenuBtn || !mobileDrawer) return;
        mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
        mobileMenuBtn.setAttribute(
            'aria-label',
            isOpen ? 'Close navigation menu' : 'Open navigation menu'
        );
        mobileDrawer.hidden = !isOpen;
    }

    if (mobileMenuBtn && mobileDrawer) {
        mobileMenuBtn.addEventListener('click', function () {
            const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
            setMobileMenuOpen(!isExpanded);
        });

        mobileLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                setMobileMenuOpen(false);
            });
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && !mobileDrawer.hidden) {
                setMobileMenuOpen(false);
                mobileMenuBtn.focus();
            }
        });

        document.addEventListener('click', function (event) {
            if (
                !mobileDrawer.hidden &&
                !mobileDrawer.contains(event.target) &&
                !mobileMenuBtn.contains(event.target)
            ) {
                setMobileMenuOpen(false);
            }
        });
    }

    /* =========================================================================
       3. Hero Rotating Focus Text (Reduced-Motion & Hover Safe)
       ========================================================================= */
    const rotatingEl = document.getElementById('rotatingText');
    const rotatingPhrases = [
        'Mobile Apps',
        'Backend APIs',
        'AI Features',
        'Software Products'
    ];
    let phraseIndex = 0;
    let isPaused = false;

    if (rotatingEl && !prefersReducedMotion.matches) {
        const heroTitle = rotatingEl.closest('.hero-title');
        if (heroTitle) {
            heroTitle.addEventListener('mouseenter', function () { isPaused = true; });
            heroTitle.addEventListener('mouseleave', function () { isPaused = false; });
        }

        setInterval(function () {
            if (isPaused || document.hidden || prefersReducedMotion.matches) return;
            rotatingEl.classList.add('is-changing');
            setTimeout(function () {
                phraseIndex = (phraseIndex + 1) % rotatingPhrases.length;
                rotatingEl.textContent = rotatingPhrases[phraseIndex];
                rotatingEl.classList.remove('is-changing');
            }, 260);
        }, 2800);
    }

    /* =========================================================================
       4. Scroll Progress, Sticky Nav, Active Section & Back-to-Top (rAF)
       ========================================================================= */
    const scrollProgress = document.getElementById('scrollProgress');
    const siteNav = document.getElementById('siteNav');
    const backToTop = document.getElementById('backToTop');
    const sections = document.querySelectorAll('header[id], section[id]');
    const allNavLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

    let scrollTicking = false;

    function updateOnScroll() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;

        if (scrollProgress) {
            scrollProgress.style.width = progress + '%';
        }

        const isScrolled = scrollTop > 36;
        if (siteNav) siteNav.classList.toggle('scrolled', isScrolled);
        if (backToTop) backToTop.classList.toggle('visible', scrollTop > 420);

        let activeId = 'home';
        const offset = 140;
        sections.forEach(function (section) {
            const top = section.offsetTop - offset;
            if (scrollTop >= top) {
                activeId = section.getAttribute('id') || activeId;
            }
        });

        // Ensure bottom contact section highlights when scrolled to page bottom
        if (maxScroll > 0 && scrollTop >= maxScroll - 40) {
            activeId = 'contact';
        }

        allNavLinks.forEach(function (link) {
            const matches = link.getAttribute('href') === '#' + activeId;
            link.classList.toggle('active', matches);
            if (matches) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });

        scrollTicking = false;
    }

    window.addEventListener(
        'scroll',
        function () {
            if (!scrollTicking) {
                window.requestAnimationFrame(updateOnScroll);
                scrollTicking = true;
            }
        },
        { passive: true }
    );
    updateOnScroll();

    /* =========================================================================
       5. Accessible Project Category Filtering
       ========================================================================= */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('#projectsGrid .project-card');
    const filterStatus = document.getElementById('filterStatus');

    filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const filter = btn.getAttribute('data-filter') || 'all';

            filterBtns.forEach(function (b) {
                const isSelected = b === btn;
                b.classList.toggle('active', isSelected);
                b.setAttribute('aria-pressed', String(isSelected));
            });

            let visibleCount = 0;
            projectCards.forEach(function (card) {
                const category = card.getAttribute('data-category');
                const shouldShow = filter === 'all' || category === filter;
                card.classList.toggle('is-hidden', !shouldShow);
                if (shouldShow) {
                    card.classList.add('is-visible');
                    visibleCount++;
                }
            });

            if (filterStatus) {
                const label = btn.textContent.replace(/\d+/g, '').trim();
                filterStatus.textContent = 'Showing ' + visibleCount + ' ' + label.toLowerCase();
            }
        });
    });

    /* =========================================================================
       6. Non-Destructive Copy to Clipboard + Toast Feedback
       ========================================================================= */
    const copyBtns = document.querySelectorAll('.copy-btn[data-copy]');
    const toastEl = document.getElementById('toast');
    let toastTimer = null;

    function showToast(message) {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toastEl.classList.remove('is-visible');
        }, 2200);
    }

    function copyText(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(text);
        }
        return new Promise(function (resolve, reject) {
            const temp = document.createElement('textarea');
            temp.value = text;
            temp.setAttribute('readonly', '');
            temp.style.position = 'fixed';
            temp.style.opacity = '0';
            document.body.appendChild(temp);
            temp.select();
            try {
                document.execCommand('copy');
                document.body.removeChild(temp);
                resolve();
            } catch (err) {
                document.body.removeChild(temp);
                reject(err);
            }
        });
    }

    copyBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const value = btn.getAttribute('data-copy');
            const label = btn.getAttribute('data-copy-label') || 'Text';
            if (!value) return;

            copyText(value)
                .then(function () {
                    btn.classList.add('is-copied');
                    showToast(label + ' copied to clipboard');
                    setTimeout(function () {
                        btn.classList.remove('is-copied');
                    }, 2000);
                })
                .catch(function () {
                    showToast('Unable to copy ' + label.toLowerCase());
                });
        });
    });

    /* =========================================================================
       7. Progressive Reveal via IntersectionObserver (Zero External Deps)
       ========================================================================= */
    const revealEls = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window && !prefersReducedMotion.matches) {
        document.documentElement.classList.add('js-ready');

        const observer = new IntersectionObserver(
            function (entries, obs) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            {
                rootMargin: '0px 0px -48px 0px',
                threshold: 0.08
            }
        );

        revealEls.forEach(function (el) {
            observer.observe(el);
        });
    } else {
        revealEls.forEach(function (el) {
            el.classList.add('is-visible');
        });
    }
});
