// js/main.js - Complete Rewrite
document.addEventListener('DOMContentLoaded', function() {
    // Initialize everything
    initApp();
});

function initApp() {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);
    
    // Setup core functionalities
    setupSimpleNavigation();
    fixMobileLayout();
    setupCharacterAnimation();
    setupParallaxEffects();
    setupScrollAnimations();
    setupInteractiveElements();
    setupModalSystem();
    setupContactForm();
    createDynamicBackground();
    
    // Setup performance optimizations
    setupPerformance();
}

function fixMobileLayout() {
    if (window.innerWidth <= 880) {
        const header = document.querySelector('header');
        const nav = document.getElementById('mainNav');
        const heroRight = document.querySelector('.hero-right');
        
        if (header && nav && heroRight) {
            // Calculate proper spacing
            const navHeight = nav.offsetHeight;
            header.style.paddingTop = `${navHeight + 40}px`;
            
            // Ensure hero-right stays below nav
            heroRight.style.position = 'relative';
            heroRight.style.top = '0';
            heroRight.style.zIndex = '1';
            
            console.log('📱 Mobile layout fixed - hero container positioned properly');
        }
    }
}

// Call this on load and resize
window.addEventListener('load', fixMobileLayout);
window.addEventListener('resize', fixMobileLayout);

function setupSimpleNavigation() {
    console.log('🚀 Setting up SIMPLE navigation...');
    
    const nav = document.getElementById('mainNav');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');
    
    // 1. KILL ANY EXISTING NAV ANIMATIONS
    gsap.killTweensOf(nav);
    
    // 2. SET FIXED NAV - NO SCROLL ANIMATIONS
    nav.style.position = 'fixed';
    nav.style.top = '0';
    nav.style.left = '0';
    nav.style.width = '100%';
    nav.style.zIndex = '1000';
    nav.style.background = 'rgba(10, 10, 10, 0.4)';
    nav.style.backdropFilter = 'blur(25px) saturate(200%)';
    nav.style.borderBottom = '1px solid rgba(139, 92, 246, 0.3)';
    nav.style.transform = 'translateY(0)'; // LOCK IN PLACE
    
    // 3. RESET NAV LINKS - let them work naturally
    document.querySelectorAll('.nav-link').forEach(link => {
        const newLink = link.cloneNode(true);
        link.parentNode.replaceChild(newLink, link);
        
        newLink.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = nav.offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 4. SIMPLE MOBILE MENU
    if (navToggle && navLinks) {
        let menuOpen = false;
        
        // Reset mobile toggle
        const newToggle = navToggle.cloneNode(true);
        navToggle.parentNode.replaceChild(newToggle, navToggle);
        
        const newLinks = navLinks.cloneNode(true);
        navLinks.parentNode.replaceChild(newLinks, navLinks);
        
        newToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            menuOpen = !menuOpen;
            
            if (menuOpen) {
                newLinks.style.display = 'flex';
                gsap.fromTo(newLinks, 
                    { opacity: 0, y: -20 },
                    { opacity: 1, y: 0, duration: 0.3 }
                );
            } else {
                gsap.to(newLinks, {
                    opacity: 0,
                    y: -20,
                    duration: 0.3,
                    onComplete: () => newLinks.style.display = 'none'
                });
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (menuOpen && !newToggle.contains(e.target) && !newLinks.contains(e.target)) {
                newToggle.click();
            }
        });
    }
    
    console.log('✅ Simple navigation setup complete');
}
 
function setupCharacterAnimation() {
    const character = document.getElementById('runningCharacter');
    
    // Main scroll-driven animation
    gsap.to(character, {
        scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.8,
            onUpdate: (self) => {
                // Add bounce effect at certain progress points
                if (self.progress > 0.3 && self.progress < 0.7) {
                    gsap.to(character, {
                        y: -20,
                        duration: 0.5,
                        ease: 'bounce.out',
                        yoyo: true,
                        repeat: 1
                    });
                }
            }
        },
        x: '85vw',
        rotation: 360,
        ease: 'power2.inOut'
    });
    
    // Continuous running animation
    gsap.to(character, {
        y: -15,
        duration: 0.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });
}

function setupParallaxEffects() {
    const layers = document.querySelectorAll('.parallax-layer');
    
    layers.forEach(layer => {
        const speed = parseFloat(layer.getAttribute('data-speed'));
        
        gsap.to(layer, {
            scrollTrigger: {
                trigger: document.body,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1
            },
            x: `-${100 * speed}%`,
            ease: 'none'
        });
    });
}

function setupScrollAnimations() {
    // Animate sections on enter
    gsap.utils.toArray('section').forEach((section, index) => {
        gsap.fromTo(section, {
            y: 100,
            opacity: 0,
            rotationX: 5
        }, {
            y: 0,
            opacity: 1,
            rotationX: 0,
            duration: 1,
            ease: 'back.out(1.2)',
            scrollTrigger: {
                trigger: section,
                start: 'top 85%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            }
        });
    });
    
    // Floating cards animation
    gsap.utils.toArray('.card').forEach((card, index) => {
        gsap.to(card, {
            y: -20,
            duration: 2 + (index * 0.1),
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: index * 0.2
        });
    });
    
    // Animate project cards on hover
    gsap.utils.toArray('.project').forEach(project => {
        project.addEventListener('mouseenter', () => {
            gsap.to(project, {
                y: -10,
                rotationY: 5,
                duration: 0.3,
                ease: 'back.out(1.7)'
            });
        });
        
        project.addEventListener('mouseleave', () => {
            gsap.to(project, {
                y: 0,
                rotationY: 0,
                duration: 0.3,
                ease: 'back.in(1.7)'
            });
        });
    });
}

function setupInteractiveElements() {
    // Button hover effects
    gsap.utils.toArray('.btn').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            gsap.to(this, {
                scale: 1.1,
                boxShadow: '0 10px 40px rgba(139, 92, 246, 0.6)',
                duration: 0.3,
                ease: 'back.out(1.7)'
            });
        });
        
        btn.addEventListener('mouseleave', function() {
            gsap.to(this, {
                scale: 1,
                boxShadow: '0 4px 15px rgba(139, 92, 246, 0.3)',
                duration: 0.3,
                ease: 'back.in(1.7)'
            });
        });
    });
    
    // Figma card interactions
    gsap.utils.toArray('.figma-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            gsap.to(this, {
                scale: 1.05,
                background: 'rgba(139, 92, 246, 0.15)',
                duration: 0.3
            });
        });
        
        card.addEventListener('mouseleave', function() {
            gsap.to(this, {
                scale: 1,
                background: 'rgba(139, 92, 246, 0.05)',
                duration: 0.3
            });
        });
    });
}

function setupModalSystem() {
    const modal = document.getElementById('modal');
    const closeModal = document.getElementById('closeModal');
    const modalContent = document.getElementById('modalContent');
    
    // Figma card clicks
    document.querySelectorAll('.figma-card').forEach((card) => {
        card.addEventListener('click', () => {
            // Get the image from the clicked card
            const thumb = card.querySelector('.figma-thumb');
            const img = thumb.querySelector('img');
            const title = card.querySelector('.figma-info').textContent;
            
            // Show the actual image in modal
            modalContent.innerHTML = `
                <div style="width:100%;height:100%;display:flex;flex-direction:column;">
                    <div style="padding:1rem;border-bottom:1px solid rgba(139,92,246,0.2);">
                        <h3 style="margin:0;color:var(--accent-primary);">${title}</h3>
                    </div>
                    <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:2rem;overflow:auto;">
                        <img src="${img.src}" alt="${img.alt}" style="max-width:100%;max-height:100%;border-radius:10px;box-shadow:0 10px 30px rgba(0,0,0,0.5);">
                    </div>
                    <div style="padding:1rem;border-top:1px solid rgba(139,92,246,0.2);display:flex;gap:1rem;justify-content:center;">
                        <button class="btn" onclick="zoomIn()">Zoom In</button>
                        <button class="btn" onclick="downloadImage('${img.src}')">Download</button>
                    </div>
                </div>
            `;
            
            // Animate modal in
            gsap.fromTo(modal, 
                { opacity: 0, scale: 0.8 },
                { 
                    opacity: 1, 
                    scale: 1, 
                    duration: 0.5, 
                    ease: 'back.out(1.7)',
                    onStart: () => {
                        modal.classList.add('show');
                        document.body.style.overflow = 'hidden';
                    }
                }
            );
            
            playModalSound();
        });
    });
    
    // Close modal
    closeModal.addEventListener('click', closeModalHandler);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModalHandler();
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeModalHandler();
        }
    });
    
    function closeModalHandler() {
        gsap.to(modal, {
            opacity: 0,
            scale: 0.8,
            duration: 0.3,
            ease: 'back.in(1.7)',
            onComplete: () => {
                modal.classList.remove('show');
                document.body.style.overflow = 'auto';
            }
        });
        playClickSound();
    }
}

// Helper functions for modal actions
function zoomIn() {
    const img = document.querySelector('#modalContent img');
    if (img) {
        gsap.to(img, {
            scale: 1.5,
            duration: 0.3,
            ease: 'back.out(1.7)'
        });
    }
}

function downloadImage(src) {
    const link = document.createElement('a');
    link.href = src;
    link.download = 'figma-design.jpg';
    link.click();
}

function setupContactForm() {
    const form = document.getElementById('contactForm');
    
    if (!form) return;
    
    // Input focus effects
    gsap.utils.toArray('input, textarea').forEach(input => {
        input.addEventListener('focus', function() {
            gsap.to(this, {
                boxShadow: '0 0 0 2px rgba(139, 92, 246, 0.5)',
                scale: 1.02,
                duration: 0.3
            });
        });
        
        input.addEventListener('blur', function() {
            gsap.to(this, {
                boxShadow: 'none',
                scale: 1,
                duration: 0.3
            });
        });
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalContent = submitBtn.innerHTML;
        
        // Submission animation
        gsap.to(this, {
            y: -10,
            duration: 0.1,
            yoyo: true,
            repeat: 5,
            ease: 'power2.inOut',
            onComplete: () => {
                // Success state
                submitBtn.innerHTML = '✓ Message Sent!';
                submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                submitBtn.disabled = true;
                
                playSuccessSound();
                
                // Confetti effect
                createConfetti();
                
                // Reset after delay
                setTimeout(() => {
                    submitBtn.innerHTML = originalContent;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                    this.reset();
                }, 3000);
            }
        });
    });
}

function createDynamicBackground() {
    const container = document.getElementById('floatingParticles');
    const particleCount = 25;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 6 + 2;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 5;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: var(--accent-tertiary);
            border-radius: 50%;
            opacity: ${Math.random() * 0.3 + 0.1};
            top: ${posY}%;
            left: ${posX}%;
            pointer-events: none;
            filter: blur(${Math.random() * 2 + 1}px);
        `;
        
        // Animate particle
        gsap.to(particle, {
            x: `random(-${window.innerWidth * 0.1}, ${window.innerWidth * 0.1})`,
            y: `random(-${window.innerHeight * 0.1}, ${window.innerHeight * 0.1})`,
            rotation: 'random(0, 360)',
            duration: duration,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: delay
        });
        
        container.appendChild(particle);
    }
}

function setupPerformance() {
    // Throttle scroll events
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                // Scroll-based calculations here
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // Refresh ScrollTrigger on load
    window.addEventListener('load', () => {
        ScrollTrigger.refresh();
    });
    
    // Cleanup on page hide
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            gsap.globalTimeline.pause();
        } else {
            gsap.globalTimeline.resume();
        }
    });
}

// Sound functions (to be implemented with Howler)
function playHoverSound() {
    // Howler sound implementation
    console.log('hover sound');
}

function playClickSound() {
    // Howler sound implementation  
    console.log('click sound');
}

function playModalSound() {
    // Howler sound implementation
    console.log('modal sound');
}

function playSuccessSound() {
    // Howler sound implementation
    console.log('success sound');
}

function createConfetti() {
    // Simple confetti effect
    const confettiCount = 30;
    const colors = ['#8b5cf6', '#a855f7', '#c084fc', '#f8fafc'];
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: 1px;
            top: 50%;
            left: 50%;
            pointer-events: none;
            z-index: 10000;
        `;
        
        document.body.appendChild(confetti);
        
        gsap.to(confetti, {
            x: `random(-200, 200)`,
            y: `random(-100, 200)`,
            rotation: 'random(0, 360)',
            opacity: 0,
            duration: 1.5,
            ease: 'power2.out',
            onComplete: () => confetti.remove()
        });
    }
}

// Initialize on load
window.addEventListener('load', initApp);