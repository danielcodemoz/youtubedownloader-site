/**
 * ytDownloader Marketing Site
 * Interactive features and scroll animations
 */

// Theme Management
class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('themeToggle');
        this.init();
    }

    init() {
        // Check for saved theme preference or default to system preference
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        if (savedTheme) {
            this.setTheme(savedTheme);
        } else if (prefersDark) {
            this.setTheme('dark');
        } else {
            this.setTheme('light');
        }

        // Listen for theme toggle clicks
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => {
                const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
                const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
                this.setTheme(newTheme, true);
            });
        }

        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!localStorage.getItem('theme')) {
                this.setTheme(e.matches ? 'dark' : 'light');
            }
        });
    }

    setTheme(theme, withTransition = false) {
        // Check if user prefers reduced motion
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        if (withTransition && !prefersReducedMotion) {
            this.createThemeTransition(theme);
        } else {
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('theme', theme);
            this.updateNavBackground(theme);
        }
    }

    createThemeTransition(theme) {
        // Create transition overlay
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            inset: 0;
            z-index: 10000;
            pointer-events: none;
            background: ${theme === 'light' ? '#faf8f5' : '#0f0f0f'};
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        document.body.appendChild(overlay);

        // Fade in
        requestAnimationFrame(() => {
            overlay.style.opacity = '1';
        });

        // Change theme at peak opacity
        setTimeout(() => {
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('theme', theme);
            this.updateNavBackground(theme);

            // Fade out
            overlay.style.opacity = '0';
            
            setTimeout(() => {
                overlay.remove();
            }, 300);
        }, 300);
    }

    updateNavBackground(theme) {
        const nav = document.querySelector('.nav');
        if (nav) {
            if (theme === 'light') {
                nav.style.background = 'rgba(250, 248, 245, 0.9)';
            } else {
                nav.style.background = 'rgba(15, 15, 15, 0.8)';
            }
        }
    }
}

// Smooth scroll reveal animation
class ScrollReveal {
    constructor() {
        this.elements = document.querySelectorAll('[data-scroll-reveal]');
        this.windowHeight = window.innerHeight;
        this.init();
    }

    init() {
        // Initial check on load
        this.checkElements();
        
        // Listen to scroll events with throttling
        let throttleTimer;
        window.addEventListener('scroll', () => {
            if (throttleTimer) return;
            
            throttleTimer = setTimeout(() => {
                this.checkElements();
                throttleTimer = null;
            }, 100);
        });
        
        // Recalculate on resize
        window.addEventListener('resize', () => {
            this.windowHeight = window.innerHeight;
            this.checkElements();
        });
    }

    checkElements() {
        this.elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const revealPoint = this.windowHeight * 0.85;
            
            if (elementTop < revealPoint) {
                element.classList.add('revealed');
            }
        });
    }
}

// Navbar scroll effect
class NavbarScroll {
    constructor() {
        this.nav = document.querySelector('.nav');
        this.lastScroll = 0;
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            const isLight = document.documentElement.getAttribute('data-theme') === 'light';
            
            if (currentScroll > 100) {
                if (isLight) {
                    this.nav.style.background = 'rgba(250, 248, 245, 0.98)';
                    this.nav.style.boxShadow = '0 4px 16px rgba(218, 68, 83, 0.1)';
                } else {
                    this.nav.style.background = 'rgba(15, 15, 15, 0.95)';
                    this.nav.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.2)';
                }
            } else {
                if (isLight) {
                    this.nav.style.background = 'rgba(250, 248, 245, 0.9)';
                } else {
                    this.nav.style.background = 'rgba(15, 15, 15, 0.8)';
                }
                this.nav.style.boxShadow = 'none';
            }
            
            this.lastScroll = currentScroll;
        });
    }
}

// Smooth scroll for anchor links
class SmoothScroll {
    constructor() {
        this.links = document.querySelectorAll('a[href^="#"]');
        this.init();
    }

    init() {
        this.links.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                // Skip empty anchors
                if (href === '#') return;
                
                e.preventDefault();
                
                const target = document.querySelector(href);
                if (target) {
                    const navHeight = document.querySelector('.nav').offsetHeight;
                    const targetPosition = target.offsetTop - navHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// Button ripple effect
class ButtonRipple {
    constructor() {
        this.buttons = document.querySelectorAll('.btn');
        this.init();
    }

    init() {
        this.buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                const ripple = document.createElement('span');
                const rect = button.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.3);
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    transform: scale(0);
                    animation: ripple 0.6s ease-out;
                    pointer-events: none;
                `;
                
                button.style.position = 'relative';
                button.style.overflow = 'hidden';
                button.appendChild(ripple);
                
                setTimeout(() => ripple.remove(), 600);
            });
        });
        
        // Add ripple animation to stylesheet
        if (!document.getElementById('ripple-style')) {
            const style = document.createElement('style');
            style.id = 'ripple-style';
            style.textContent = `
                @keyframes ripple {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
}

// Cursor glow effect on hero
class CursorGlow {
    constructor() {
        this.hero = document.querySelector('.hero');
        this.init();
    }

    init() {
        if (!this.hero) return;
        
        // Create glow element
        const glow = document.createElement('div');
        glow.style.cssText = `
            position: absolute;
            width: 500px;
            height: 500px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(218, 68, 83, 0.15) 0%, transparent 70%);
            pointer-events: none;
            transform: translate(-50%, -50%);
            transition: opacity 0.3s ease;
            opacity: 0;
            z-index: 0;
        `;
        this.hero.appendChild(glow);
        
        this.hero.addEventListener('mousemove', (e) => {
            const rect = this.hero.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            glow.style.left = x + 'px';
            glow.style.top = y + 'px';
            glow.style.opacity = '1';
        });
        
        this.hero.addEventListener('mouseleave', () => {
            glow.style.opacity = '0';
        });
    }
}

// Feature card tilt effect
class CardTilt {
    constructor() {
        this.cards = document.querySelectorAll('.feature-card');
        this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.init();
    }

    init() {
        if (this.prefersReducedMotion) return;
        
        this.cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const strength = 20;
                const rotateX = (y - centerY) / strength;
                const rotateY = (centerX - x) / strength;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
        
        // Also add tilt to legal cards
        const legalCards = document.querySelectorAll('.legal-card');
        legalCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }
}

// Screenshot lightbox
class ScreenshotLightbox {
    constructor() {
        this.screenshots = document.querySelectorAll('.screenshot-item img');
        this.init();
    }

    init() {
        this.screenshots.forEach(img => {
            img.style.cursor = 'pointer';
            
            img.addEventListener('click', () => {
                const lightbox = document.createElement('div');
                lightbox.style.cssText = `
                    position: fixed;
                    inset: 0;
                    background: rgba(0, 0, 0, 0.95);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 9999;
                    cursor: pointer;
                    animation: fadeIn 0.2s ease;
                    padding: 2rem;
                `;
                
                const imgClone = img.cloneNode();
                imgClone.style.cssText = `
                    max-width: 90%;
                    max-height: 90%;
                    object-fit: contain;
                    border-radius: 16px;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
                    animation: scaleIn 0.3s ease;
                `;
                
                lightbox.appendChild(imgClone);
                document.body.appendChild(lightbox);
                document.body.style.overflow = 'hidden';
                
                lightbox.addEventListener('click', () => {
                    lightbox.style.animation = 'fadeOut 0.2s ease';
                    setTimeout(() => {
                        lightbox.remove();
                        document.body.style.overflow = '';
                    }, 200);
                });
                
                // Add animations
                if (!document.getElementById('lightbox-style')) {
                    const style = document.createElement('style');
                    style.id = 'lightbox-style';
                    style.textContent = `
                        @keyframes fadeIn {
                            from { opacity: 0; }
                            to { opacity: 1; }
                        }
                        @keyframes fadeOut {
                            from { opacity: 1; }
                            to { opacity: 0; }
                        }
                        @keyframes scaleIn {
                            from { transform: scale(0.9); opacity: 0; }
                            to { transform: scale(1); opacity: 1; }
                        }
                    `;
                    document.head.appendChild(style);
                }
            });
        });
    }
}

// Mobile menu management
class MobileMenu {
    constructor() {
        this.toggle = document.getElementById('mobileMenuToggle');
        this.navLinks = document.querySelector('.nav-links');
        this.links = document.querySelectorAll('.nav-link');
        this.init();
    }

    init() {
        if (!this.toggle || !this.navLinks) return;

        // Toggle menu on button click
        this.toggle.addEventListener('click', () => {
            this.toggleMenu();
        });

        // Close menu when clicking a link
        this.links.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    this.closeMenu();
                }
            });
        });

        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.navLinks.classList.contains('active')) {
                this.closeMenu();
            }
        });

        // Close menu on window resize if larger than mobile breakpoint
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && this.navLinks.classList.contains('active')) {
                this.closeMenu();
            }
        });
    }

    toggleMenu() {
        const isExpanded = this.toggle.getAttribute('aria-expanded') === 'true';
        
        if (isExpanded) {
            this.closeMenu();
        } else {
            this.openMenu();
        }
    }

    openMenu() {
        this.navLinks.classList.add('active');
        document.body.classList.add('mobile-menu-open');
        this.toggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    closeMenu() {
        this.navLinks.classList.remove('active');
        document.body.classList.remove('mobile-menu-open');
        this.toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }
}

// Initialize all features when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new ThemeManager();
    new MobileMenu();
    new ScrollReveal();
    new NavbarScroll();
    new SmoothScroll();
    new ButtonRipple();
    new CursorGlow();
    new CardTilt();
    new ScreenshotLightbox();
    
    console.log('%c ytDownloader ', 'background: #DA4453; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold;');
    console.log('Desenvolvido por Daniel Marcos em Moçambique 🇲🇿');
    console.log('Portfólio: https://danielpro.dev');
});

// Preload critical images
window.addEventListener('load', () => {
    const criticalImages = [
        '/shots/dark-mode-downloads.webp',
        '/shots/light-mode-empty.webp',
        '/shots/settings-modal.webp'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
});

// One timeline drives the platform in the headline and the simulated transfer.
// It never reads the clipboard, visits a media URL or initiates a download.
(() => {
    const stage = document.querySelector('.hero-visual');
    if (!stage) return;
    const words = Array.from(document.querySelectorAll('.rotator .rw'));
    const clips = {
        YouTube:   ['youtube.com/watch?v=…', 'bay', '03:42', 'Ilhas de Bazaruto', 'Bazaruto Islands'],
        Facebook:  ['facebook.com/reel/…', 'bridge', '00:47', 'Pôr do sol em Maputo', 'Maputo at sunset'],
        Instagram: ['instagram.com/reel/…', 'station', '00:32', 'Estação de Maputo', 'Maputo station'],
        X:         ['x.com/…/status/…', 'bay', '01:08', 'À vela em Bazaruto', 'Sailing in Bazaruto'],
        TikTok:    ['tiktok.com/@…/video/…', 'bridge', '00:28', 'Ponte Maputo–Katembe', 'Maputo–Katembe Bridge'],
        Vimeo:     ['vimeo.com/…', 'station', '04:15', 'Arquitectura de Maputo', 'Maputo architecture']
    };
    const items = words.map(word => clips[word.textContent.trim()]);
    if (!words.length || items.some(item => !item)) return;

    const find = selector => stage.querySelector(selector);
    const controls = find('.yt-controls'), toggle = find('.yt-toggle');
    const sheet = find('.yt-sheet'), paste = find('.yt-paste'), url = find('.yt-url');
    const bar = find('.yt-track i'), value = find('.yt-status b'), status = find('.yt-state');
    const film = find('.yt-film'), photo = find('.yt-photo'), overlay = find('.yt-overlay');
    const holes = find('.yt-sprockets'), pocket = find('.yt-pocket'), cover = find('.yt-cover');
    const play = find('.yt-play'), note = find('.yt-note'), stars = find('.yt-glints');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const cycle = 6800, still = 2390;
    let index = 0, elapsed = 0, last = null, frame = null;
    let visible = true, paused = false, english = false;

    const steps = words.map((word, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', word.textContent.trim());
        dot.title = word.textContent.trim();
        dot.addEventListener('click', () => {
            choose(i);
            elapsed = paused || reduce.matches ? still : 0;
            last = null;
            draw(elapsed);
        });
        find('.yt-steps').appendChild(dot);
        return dot;
    });

    function localize() {
        english = document.documentElement.lang.startsWith('en');
        find('.yt-title strong').textContent = items[index][english ? 4 : 3];
        stage.setAttribute('aria-label', english ? 'ytDownloader demo' : 'Demonstração do ytDownloader');
        toggle.setAttribute('aria-label', paused
            ? (english ? 'Play animation' : 'Reproduzir animação')
            : (english ? 'Pause animation' : 'Pausar animação'));
        toggle.classList.toggle('paused', paused);
    }

    function choose(i) {
        index = i;
        words.forEach((word, n) => {
            const wasActive = word.classList.contains('is-active');
            word.classList.toggle('is-leaving', n !== i && wasActive);
            word.classList.toggle('is-active', n === i);
            steps[n].setAttribute('aria-current', String(i === n));
        });
        const [, image, duration] = items[i];
        photo.src = '/media/hero/' + image + '.webp';
        find('.yt-overlay span').textContent = duration;
        localize();
    }

    function ramp(t, start, end) {
        const x = Math.max(0, Math.min(1, (t - start) / (end - start)));
        return x * x * (3 - 2 * x);
    }

    function label(el, text) {
        if (el.textContent !== text) el.textContent = text;
    }

    function place(el, opacity, transform) {
        el.style.opacity = opacity;
        el.style.transform = transform;
    }

    function draw(t) {
        const rise = ramp(t, 0, 340);
        const tap = Math.sin(Math.PI * ramp(t, 290, 600));
        const reveal = ramp(t, 450, 860);
        const progress = Math.min(1, Math.max(0, (t - 770) / 2270));
        const percent = Math.floor(100 * progress);
        label(url, t < 430 ? (english ? 'Video link' : 'Link do vídeo') : items[index][0]);
        paste.style.transform = 'scale(' + (1 - .09 * tap) + ')';
        label(status, percent === 100 ? (english ? 'Downloaded' : 'Concluído')
            : t < 770 ? (english ? 'Preparing…' : 'A preparar…')
            : (english ? 'Downloading…' : 'A descarregar…'));
        label(value, percent + '%');
        bar.style.transform = 'scaleX(' + progress + ')';

        // The same thumbnail becomes a film frame and drops behind the front lip.
        const fold = ramp(t, 3510, 4250);
        const lift = ramp(t, 3490, 3930) - ramp(t, 3930, 4730);
        const land = ramp(t, 3880, 4760);
        const bounce = Math.sin(Math.PI * ramp(t, 4670, 5000));
        const tuck = ramp(t, 5650, 6290);
        const exit = ramp(t, 6190, cycle);
        const fade = 1 - ramp(t, 3520, 4000);
        place(sheet, rise * fade,
            'translateY(' + (4 * (1 - rise) + fold * 7) + '%) scale(' + (1 - fold * .2) + ')');
        const filmX = 9.7 * fold - tuck * 6;
        const filmY = -32 * lift + 7 * land + bounce * 2 + 42 * tuck;
        const size = .975 + .025 * reveal - .42 * fold - .21 * tuck;
        place(film, reveal * (1 - ramp(t, 6120, 6300)),
            'perspective(850px) translate(' + filmX + '%, ' + filmY + '%) rotateY(' +
            (-19 * lift) + 'deg) rotate(' + (14 * fold - tuck * 13) + 'deg) scale(' + size + ')');
        holes.style.opacity = fold;
        overlay.style.opacity = 1 - fold;

        const open = ramp(t, 3650, 4350);
        const pocketY = 39 * (1 - open) + 16 * exit + 1.6 * bounce;
        const pocketScale = .72 + .28 * open - .16 * exit;
        const base = 'translateY(' + pocketY + '%) scale(' + pocketScale + ')';
        place(pocket, open * (1 - exit), base);
        place(cover, open * (1 - exit), base + ' scaleY(' + (1 - .065 * lift - .028 * bounce) + ')');
        const pop = ramp(t, 3820, 4480);
        place(play, pop * (1 - ramp(t, 6070, 6270)),
            'translate(' + (20 * tuck) + '%, ' + (49 * (1 - pop) + 10 * land + 64 * tuck) +
            '%) rotate(-8deg) scale(' + (.45 + .55 * pop - .3 * tuck) + ')');
        const float = Math.sin(Math.PI * ramp(t, 4440, 5870));
        place(note, pop * (1 - tuck), 'translateY(' + (75 * (1 - pop) - 9 * float + 30 * tuck) +
            '%) rotate(' + (12 - 11 * float) + 'deg) scale(' + (.55 + .45 * pop) + ')');
        place(stars, pop * (1 - tuck), 'scale(' + (.84 + .16 * pop + .045 * float) + ')');
    }

    function tick(now) {
        if (last !== null) elapsed += Math.min(now - last, 100);
        last = now;
        if (elapsed >= cycle) {
            elapsed -= cycle;
            choose((index + 1) % words.length);
        }
        draw(elapsed);
        frame = requestAnimationFrame(tick);
    }

    function sync() {
        if (frame !== null) cancelAnimationFrame(frame);
        frame = last = null;
        if (!paused && !document.hidden && visible && !reduce.matches)
            frame = requestAnimationFrame(tick);
    }

    function motion() {
        toggle.hidden = reduce.matches;
        elapsed = reduce.matches ? still : 0;
        draw(elapsed);
        sync();
    }

    toggle.addEventListener('click', () => {
        paused = !paused;
        localize();
        sync();
    });
    new MutationObserver(() => {
        localize();
        draw(elapsed);
    }).observe(document.documentElement, { attributes:true, attributeFilter:['lang'] });
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
        }).observe(document.querySelector('.hero'));
    }
    document.addEventListener('visibilitychange', sync);
    reduce.addEventListener('change', motion);
    choose(0);
    controls.hidden = false;
    motion();
})();
