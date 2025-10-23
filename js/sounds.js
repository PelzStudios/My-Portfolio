// Sound effects manager
class SoundManager {
    constructor() {
        this.sounds = {};
        this.muted = false;
        this.init();
    }
    
    init() {
        this.loadSounds();
        this.bindEvents();
    }
    
    loadSounds() {
        // Hover sound
        this.sounds.hover = new Howl({
            src: ['https://cdn.jsdelivr.net/gh/jackocnr/opensound/master/sounds/353920__anantadd__ui-beep-02.wav'],
            volume: 0.2,
            rate: 1.2
        });
        
        // Click sound
        this.sounds.click = new Howl({
            src: ['https://cdn.jsdelivr.net/gh/jackocnr/opensound/master/sounds/353920__anantadd__ui-beep-02.wav'],
            volume: 0.3,
            rate: 1.5
        });
        
        // Running sound (looping)
        this.sounds.running = new Howl({
            src: ['https://cdn.jsdelivr.net/gh/jackocnr/opensound/master/sounds/448245__breviceps__footstep-snow-run.wav'],
            volume: 0.1,
            loop: true,
            rate: 2.0
        });
        
        // Modal sound
        this.sounds.modal = new Howl({
            src: ['https://cdn.jsdelivr.net/gh/jackocnr/opensound/master/sounds/448244__breviceps__powerup-02.wav'],
            volume: 0.4
        });
        
        // Success sound
        this.sounds.success = new Howl({
            src: ['https://cdn.jsdelivr.net/gh/jackocnr/opensound/master/sounds/448243__breviceps__powerup-01.wav'],
            volume: 0.5
        });
    }
    
    bindEvents() {
        // Mute toggle (could be connected to a UI button)
        document.addEventListener('keydown', (e) => {
            if (e.key === 'm') {
                this.toggleMute();
            }
        });
    }
    
    playHoverSound() {
        if (!this.muted) this.sounds.hover.play();
    }
    
    playClickSound() {
        if (!this.muted) this.sounds.click.play();
    }
    
    playRunningSound() {
        if (!this.muted && !this.sounds.running.playing()) {
            this.sounds.running.play();
        }
    }
    
    stopRunningSound() {
        this.sounds.running.stop();
    }
    
    playModalSound() {
        if (!this.muted) this.sounds.modal.play();
    }
    
    playSuccessSound() {
        if (!this.muted) this.sounds.success.play();
    }
    
    toggleMute() {
        this.muted = !this.muted;
        Howler.mute(this.muted);
        
        // Visual feedback for mute state
        if (this.muted) {
            console.log('Sounds muted');
        } else {
            console.log('Sounds unmuted');
        }
    }
}

// Global sound instance
let soundManager;

// Initialize sound manager
document.addEventListener('DOMContentLoaded', () => {
    soundManager = new SoundManager();
});

// Global sound functions
function playHoverSound() {
    if (soundManager) soundManager.playHoverSound();
}

function playClickSound() {
    if (soundManager) soundManager.playClickSound();
}

function playRunningSound() {
    if (soundManager) soundManager.playRunningSound();
}

function playModalSound() {
    if (soundManager) soundManager.playModalSound();
}

function playSuccessSound() {
    if (soundManager) soundManager.playSuccessSound();
}