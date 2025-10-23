// Advanced parallax scrolling effects
class ParallaxController {
    constructor() {
        this.layers = [];
        this.scrollY = 0;
        this.init();
    }
    
    init() {
        this.cacheLayers();
        this.bindEvents();
        this.animate();
    }
    
    cacheLayers() {
        this.layers = Array.from(document.querySelectorAll('.parallax-layer')).map(layer => {
            return {
                element: layer,
                speed: parseFloat(layer.getAttribute('data-speed')) || 0.5,
                position: 0
            };
        });
    }
    
    bindEvents() {
        window.addEventListener('scroll', () => {
            this.scrollY = window.scrollY;
        }, { passive: true });
        
        window.addEventListener('resize', () => {
            // Handle resize if needed
        });
    }
    
    animate() {
        this.layers.forEach(layer => {
            const yPos = -(this.scrollY * layer.speed);
            layer.element.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize parallax when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ParallaxController();
});