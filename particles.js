// Particles Animation System
class ParticleSystem {
    constructor() {
        this.container = document.getElementById('particles-container');
        this.particles = [];
        this.maxParticles = window.innerWidth < 768 ? 30 : 50;
        this.colors = ['#00ff00', '#0066ff', '#7fff00', '#00ffff'];
        this.init();
    }

    init() {
        this.createParticles();
        this.animateParticles();

        // Recreate particles on window resize
        window.addEventListener('resize', () => {
            this.maxParticles = window.innerWidth < 768 ? 30 : 50;
            if (this.particles.length > this.maxParticles) {
                this.removeExcessParticles();
            }
        });
    }

    createParticles() {
        for (let i = 0; i < this.maxParticles; i++) {
            setTimeout(() => {
                this.addParticle();
            }, i * 100);
        }
    }

    addParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';

        const size = Math.random() * 4 + 2;
        const color = this.colors[Math.floor(Math.random() * this.colors.length)];
        const left = Math.random() * 100;
        const animationDuration = Math.random() * 10 + 10;
        const delay = Math.random() * 5;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}%`;
        particle.style.bottom = '-10px';
        particle.style.background = color;
        particle.style.boxShadow = `0 0 ${size * 3}px ${color}`;
        particle.style.animationDuration = `${animationDuration}s`;
        particle.style.animationDelay = `${delay}s`;

        this.container.appendChild(particle);
        this.particles.push(particle);

        // Remove particle after animation completes
        setTimeout(() => {
            this.removeParticle(particle);
        }, (animationDuration + delay) * 1000);
    }

    removeParticle(particle) {
        if (particle && particle.parentNode) {
            particle.parentNode.removeChild(particle);
            this.particles = this.particles.filter(p => p !== particle);

            // Add new particle to maintain count
            if (this.particles.length < this.maxParticles) {
                this.addParticle();
            }
        }
    }

    removeExcessParticles() {
        while (this.particles.length > this.maxParticles) {
            const particle = this.particles[0];
            this.removeParticle(particle);
        }
    }

    animateParticles() {
        // Continuous particle generation
        setInterval(() => {
            if (this.particles.length < this.maxParticles) {
                this.addParticle();
            }
        }, 2000);
    }
}

// Initialize particle system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ParticleSystem();
});