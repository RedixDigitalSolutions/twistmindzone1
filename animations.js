// Advanced Animations System
class AnimationController {
    constructor() {
        this.logo = document.getElementById('logo');
        this.socialLinks = document.querySelectorAll('.social-link');
        this.init();
    }

    init() {
        this.setupLogoInteraction();
        this.setupLinkAnimations();
        this.setupScrollEffects();
        this.createFloatingElements();
        this.setupRippleEffect();
    }

    // Logo interaction effects
    setupLogoInteraction() {
        if (!this.logo) return;

        this.logo.addEventListener('click', (e) => {
            this.createExplosion(e);
            this.logo.style.animation = 'none';
            setTimeout(() => {
                this.logo.style.animation = 'logoFloat 4s ease-in-out infinite';
            }, 10);
        });

        // 3D tilt effect on mouse move
        this.logo.addEventListener('mousemove', (e) => {
            const rect = this.logo.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            this.logo.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        this.logo.addEventListener('mouseleave', () => {
            this.logo.style.transform = '';
        });
    }

    // Create explosion effect
    createExplosion(e) {
        const colors = ['#00ff00', '#0066ff', '#7fff00', '#00ffff', '#ffffff'];
        const particleCount = 20;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.width = '8px';
            particle.style.height = '8px';
            particle.style.borderRadius = '50%';
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            particle.style.left = e.clientX + 'px';
            particle.style.top = e.clientY + 'px';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '9999';
            particle.style.boxShadow = `0 0 10px ${particle.style.backgroundColor}`;

            document.body.appendChild(particle);

            const angle = (Math.PI * 2 * i) / particleCount;
            const velocity = 100 + Math.random() * 100;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;

            let x = e.clientX;
            let y = e.clientY;
            let opacity = 1;

            const animate = () => {
                x += vx * 0.016;
                y += vy * 0.016;
                opacity -= 0.02;

                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
                particle.style.opacity = opacity;

                if (opacity > 0) {
                    requestAnimationFrame(animate);
                } else {
                    particle.remove();
                }
            };

            requestAnimationFrame(animate);
        }
    }

    // Enhanced link animations
    setupLinkAnimations() {
        this.socialLinks.forEach((link, index) => {
            // Hover sound effect (visual only)
            link.addEventListener('mouseenter', () => {
                this.createRipples(link);
                link.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            });

            // Click animation
            link.addEventListener('click', (e) => {
                this.createClickWave(e, link);
            });

            // Parallax effect on mouse move
            link.addEventListener('mousemove', (e) => {
                const rect = link.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const offsetX = (x - rect.width / 2) / 20;

                const icon = link.querySelector('i');
                if (icon) {
                    icon.style.transform = `translateX(${offsetX}px) scale(1.2) rotate(10deg)`;
                }
            });

            link.addEventListener('mouseleave', () => {
                const icon = link.querySelector('i');
                if (icon) {
                    icon.style.transform = '';
                }
            });
        });
    }

    // Create ripple effect on hover
    createRipples(element) {
        const ripple = document.createElement('div');
        ripple.style.position = 'absolute';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'radial-gradient(circle, rgba(255,255,255,0.8), transparent)';
        ripple.style.top = '50%';
        ripple.style.left = '0';
        ripple.style.transform = 'translate(-50%, -50%)';
        ripple.style.pointerEvents = 'none';
        ripple.style.animation = 'rippleMove 2s ease-out forwards';

        element.style.position = 'relative';
        element.appendChild(ripple);

        setTimeout(() => ripple.remove(), 2000);
    }

    // Create click wave effect
    createClickWave(e, element) {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const wave = document.createElement('div');
        wave.style.position = 'absolute';
        wave.style.width = '10px';
        wave.style.height = '10px';
        wave.style.borderRadius = '50%';
        wave.style.border = '2px solid rgba(255, 255, 255, 0.6)';
        wave.style.left = x + 'px';
        wave.style.top = y + 'px';
        wave.style.transform = 'translate(-50%, -50%)';
        wave.style.pointerEvents = 'none';
        wave.style.animation = 'waveExpand 0.6s ease-out forwards';

        element.appendChild(wave);

        setTimeout(() => wave.remove(), 600);
    }

    // Scroll effects
    setupScrollEffects() {
        let ticking = false;

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    this.updateScrollEffects();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    updateScrollEffects() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.social-link');

        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }

    // Create floating decorative elements
    createFloatingElements() {
        const container = document.querySelector('.container');
        if (!container) return;

        for (let i = 0; i < 5; i++) {
            const float = document.createElement('div');
            float.style.position = 'absolute';
            float.style.width = '40px';
            float.style.height = '40px';
            float.style.borderRadius = '50%';
            float.style.background = `radial-gradient(circle, ${i % 2 === 0 ? 'rgba(0, 255, 0, 0.1)' : 'rgba(0, 102, 255, 0.1)'}, transparent)`;
            float.style.filter = 'blur(20px)';
            float.style.top = `${Math.random() * 100}%`;
            float.style.left = `${Math.random() * 100}%`;
            float.style.animation = `floatAround ${5 + Math.random() * 5}s ease-in-out infinite`;
            float.style.animationDelay = `${Math.random() * 2}s`;
            float.style.pointerEvents = 'none';
            float.style.zIndex = '1';

            container.style.position = 'relative';
            container.appendChild(float);
        }
    }

    // Ripple effect on page
    setupRippleEffect() {
        document.addEventListener('click', (e) => {
            // Only create ripple if not clicking on links
            if (!e.target.closest('.social-link') && !e.target.closest('.logo')) {
                this.createPageRipple(e);
            }
        });
    }

    createPageRipple(e) {
        const ripple = document.createElement('div');
        ripple.style.position = 'fixed';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.borderRadius = '50%';
        ripple.style.border = '2px solid rgba(0, 255, 0, 0.5)';
        ripple.style.left = e.clientX + 'px';
        ripple.style.top = e.clientY + 'px';
        ripple.style.transform = 'translate(-50%, -50%)';
        ripple.style.pointerEvents = 'none';
        ripple.style.zIndex = '9999';
        ripple.style.animation = 'rippleExpand 1s ease-out forwards';

        document.body.appendChild(ripple);

        setTimeout(() => ripple.remove(), 1000);
    }
}

// Add necessary keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes rippleMove {
        0% {
            left: 0;
            opacity: 1;
        }
        100% {
            left: 100%;
            opacity: 0;
        }
    }

    @keyframes waveExpand {
        0% {
            width: 10px;
            height: 10px;
            opacity: 1;
        }
        100% {
            width: 100px;
            height: 100px;
            opacity: 0;
        }
    }

    @keyframes rippleExpand {
        0% {
            width: 20px;
            height: 20px;
            opacity: 1;
        }
        100% {
            width: 200px;
            height: 200px;
            opacity: 0;
        }
    }

    @keyframes floatAround {
        0%, 100% {
            transform: translate(0, 0) scale(1);
        }
        25% {
            transform: translate(20px, -20px) scale(1.1);
        }
        50% {
            transform: translate(-15px, -40px) scale(0.9);
        }
        75% {
            transform: translate(-25px, -15px) scale(1.05);
        }
    }
`;
document.head.appendChild(style);

// Initialize animation controller when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AnimationController();
});