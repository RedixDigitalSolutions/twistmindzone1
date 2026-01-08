// Main Application Controller
class App {
    constructor() {
        this.isLoaded = false;
        this.init();
    }

    init() {
        this.setupLoadingAnimation();
        this.setupClickTracking();
        this.setupKeyboardNavigation();
        this.setupPerformanceMonitoring();
        this.setupThemeEffects();
        this.addEasterEggs();
    }

    // Loading animation
    setupLoadingAnimation() {
        window.addEventListener('load', () => {
            this.isLoaded = true;
            document.body.classList.add('loaded');
            this.triggerEntryAnimations();
        });
    }

    triggerEntryAnimations() {
        const elements = document.querySelectorAll('.social-link');
        elements.forEach((el, index) => {
            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateX(0)';
            }, index * 100);
        });
    }

    // Click tracking and analytics
    setupClickTracking() {
        const links = document.querySelectorAll('.social-link');

        links.forEach(link => {
            link.addEventListener('click', (e) => {
                const platform = link.dataset.platform;
                console.log(`🔗 User clicked: ${platform}`);

                // Visual feedback
                this.showClickFeedback(link);

                // Track click (you can integrate with Google Analytics here)
                this.trackEvent('social_link_click', {
                    platform: platform,
                    timestamp: new Date().toISOString()
                });
            });
        });
    }

    showClickFeedback(element) {
        const originalText = element.querySelector('.link-text').innerText;
        const textElement = element.querySelector('.link-text');

        // Brief flash effect
        element.style.transform = 'scale(0.95)';
        setTimeout(() => {
            element.style.transform = '';
        }, 100);
    }

    trackEvent(eventName, data) {
        // Placeholder for analytics integration
        console.log(`📊 Event: ${eventName}`, data);

        // You can integrate with Google Analytics like this:
        // if (typeof gtag !== 'undefined') {
        //     gtag('event', eventName, data);
        // }
    }

    // Keyboard navigation
    setupKeyboardNavigation() {
        const links = Array.from(document.querySelectorAll('.social-link'));
        let currentIndex = -1;

        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();

                if (e.key === 'ArrowDown') {
                    currentIndex = (currentIndex + 1) % links.length;
                } else {
                    currentIndex = currentIndex <= 0 ? links.length - 1 : currentIndex - 1;
                }

                this.focusLink(links[currentIndex]);
            } else if (e.key === 'Enter' && currentIndex >= 0) {
                links[currentIndex].click();
            }
        });
    }

    focusLink(link) {
        // Remove focus from all links
        document.querySelectorAll('.social-link').forEach(l => {
            l.style.outline = 'none';
            l.style.borderColor = '';
        });

        // Highlight current link
        link.style.outline = '3px solid rgba(0, 255, 0, 0.5)';
        link.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Trigger hover effect
        link.dispatchEvent(new Event('mouseenter'));
    }

    // Performance monitoring
    setupPerformanceMonitoring() {
        if ('performance' in window) {
            window.addEventListener('load', () => {
                setTimeout(() => {
                    const perfData = performance.getEntriesByType('navigation')[0];
                    if (perfData) {
                        console.log('⚡ Page Load Time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
                    }
                }, 0);
            });
        }
    }

    // Dynamic theme effects based on time
    setupThemeEffects() {
        const hour = new Date().getHours();
        let intensity = 1;

        if (hour >= 22 || hour < 6) {
            // Night mode - reduce brightness
            intensity = 0.8;
        } else if (hour >= 6 && hour < 12) {
            // Morning - vibrant
            intensity = 1.2;
        }

        document.body.style.filter = `brightness(${intensity})`;
    }

    // Easter eggs
    addEasterEggs() {
        let konamiCode = [];
        const correctCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

        document.addEventListener('keydown', (e) => {
            konamiCode.push(e.key);

            if (konamiCode.length > correctCode.length) {
                konamiCode.shift();
            }

            if (JSON.stringify(konamiCode) === JSON.stringify(correctCode)) {
                this.activateEasterEgg();
                konamiCode = [];
            }
        });

        // Secret click pattern on logo
        let clickCount = 0;
        const logo = document.getElementById('logo');

        if (logo) {
            logo.addEventListener('click', () => {
                clickCount++;

                if (clickCount === 5) {
                    this.activateSecretMode();
                    clickCount = 0;
                }

                setTimeout(() => { clickCount = 0; }, 2000);
            });
        }
    }

    activateEasterEgg() {
        console.log('🎮 Konami Code Activated!');

        // Rainbow animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                100% { filter: hue-rotate(360deg); }
            }
            body { animation: rainbow 3s linear infinite !important; }
        `;
        document.head.appendChild(style);

        setTimeout(() => {
            style.remove();
        }, 10000);

        this.showMessage('🎉 Easter Egg Found! Rainbow Mode Activated!');
    }

    activateSecretMode() {
        console.log('🔥 Secret Mode Activated!');

        // Increase particle count dramatically
        const particleContainer = document.getElementById('particles-container');
        const colors = ['#00ff00', '#0066ff', '#7fff00', '#00ffff', '#ff00ff', '#ff0000'];

        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.width = '6px';
                particle.style.height = '6px';
                particle.style.left = `${Math.random() * 100}%`;
                particle.style.background = colors[Math.floor(Math.random() * colors.length)];
                particle.style.animationDuration = '3s';
                particleContainer.appendChild(particle);

                setTimeout(() => particle.remove(), 3000);
            }, i * 50);
        }

        this.showMessage('🔥 Secret Mode: Particle Storm!');
    }

    showMessage(text) {
        const message = document.createElement('div');
        message.textContent = text;
        message.style.position = 'fixed';
        message.style.top = '50%';
        message.style.left = '50%';
        message.style.transform = 'translate(-50%, -50%)';
        message.style.background = 'rgba(0, 255, 0, 0.9)';
        message.style.color = '#000';
        message.style.padding = '20px 40px';
        message.style.borderRadius = '15px';
        message.style.fontSize = '1.5rem';
        message.style.fontWeight = '700';
        message.style.zIndex = '99999';
        message.style.boxShadow = '0 0 30px rgba(0, 255, 0, 0.8)';
        message.style.animation = 'messagePopIn 0.5s ease-out';

        const style = document.createElement('style');
        style.textContent = `
            @keyframes messagePopIn {
                0% {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0.5);
                }
                100% {
                    opacity: 1;
                    transform: translate(-50%, -50%) scale(1);
                }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(message);

        setTimeout(() => {
            message.style.animation = 'messagePopIn 0.5s ease-out reverse';
            setTimeout(() => {
                message.remove();
                style.remove();
            }, 500);
        }, 3000);
    }
}

// Utility functions
const utils = {
    // Debounce function for performance
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Throttle function for performance
    throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    // Check if mobile device
    isMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    },

    // Copy to clipboard
    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (err) {
            console.error('Failed to copy:', err);
            return false;
        }
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const app = new App();

    // Log initialization
    console.log('%c🚀 Twist Mind Zone Loaded!', 'color: #00ff00; font-size: 20px; font-weight: bold;');
    console.log('%c💡 Try the Konami Code: ⬆️ ⬆️ ⬇️ ⬇️ ⬅️ ➡️ ⬅️ ➡️ B A', 'color: #0066ff; font-size: 14px;');
    console.log('%c🔥 Click the logo 5 times fast for a surprise!', 'color: #7fff00; font-size: 14px;');

    // Mobile detection
    if (utils.isMobile()) {
        console.log('📱 Mobile device detected');
        document.body.classList.add('mobile');
    }
});

// Prevent right-click (optional - remove if you don't want this)
// document.addEventListener('contextmenu', (e) => {
//     e.preventDefault();
// });

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { App, utils };
}