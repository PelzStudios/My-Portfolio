// Custom cursor with trail effects
class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('cursor');
        this.dot = this.cursor.querySelector('.dot');
        this.ring = this.cursor.querySelector('.ring');
        this.mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        this.pos = { x: this.mouse.x, y: this.mouse.y };
        this.trail = [];
        this.trailLength = 5;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.animate();
        this.createTrail();
    }
    
    bindEvents() {
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
        
        // Hide cursor on touch devices
        window.addEventListener('touchstart', () => {
            this.cursor.style.display = 'none';
        });
        
        window.addEventListener('touchend', () => {
            this.cursor.style.display = 'block';
        });
        
        // Interactive element effects
        const interactiveElements = document.querySelectorAll('a, button, .figma-card, .project');
        
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.ring.style.transform = 'translate(-50%, -50%) scale(1.5)';
                this.ring.style.borderColor = 'var(--neon1)';
                this.dot.style.background = 'var(--neon2)';
            });
            
            el.addEventListener('mouseleave', () => {
                this.ring.style.transform = 'translate(-50%, -50%) scale(1)';
                this.ring.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                this.dot.style.background = 'var(--accent)';
            });
        });
    }
    
    createTrail() {
        for (let i = 0; i < this.trailLength; i++) {
            const trailDot = document.createElement('div');
            trailDot.className = 'trail-dot';
            trailDot.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: var(--neon1);
                border-radius: 50%;
                pointer-events: none;
                z-index: 99998;
                opacity: ${0.2 - (i * 0.03)};
            `;
            document.body.appendChild(trailDot);
            this.trail.push({
                element: trailDot,
                x: this.mouse.x,
                y: this.mouse.y,
                delay: i * 2
            });
        }
    }
    
    animate() {
        // Smooth follow for main cursor
        this.pos.x += (this.mouse.x - this.pos.x) * 0.16;
        this.pos.y += (this.mouse.y - this.pos.y) * 0.16;
        
        this.cursor.style.left = this.pos.x + 'px';
        this.cursor.style.top = this.pos.y + 'px';
        
        // Trail animation
        this.trail.forEach((trail, index) => {
            setTimeout(() => {
                trail.x += (this.mouse.x - trail.x) * 0.1;
                trail.y += (this.mouse.y - trail.y) * 0.1;
                
                trail.element.style.left = trail.x + 'px';
                trail.element.style.top = trail.y + 'px';
            }, index * 2);
        });
        
        requestAnimationFrame(() => this.animate());
    }
}
 
// Initialize cursor
document.addEventListener('DOMContentLoaded', () => {
    new CustomCursor();
});
