// Fullscreen Functionality
function requestFullscreen() {
    const elem = document.documentElement;
    
    if (elem.requestFullscreen) {
        elem.requestFullscreen().catch(err => {
            console.log('Fullscreen request failed:', err);
        });
    } else if (elem.webkitRequestFullscreen) { // Safari
        elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) { // IE/Edge
        elem.msRequestFullscreen();
    } else if (elem.mozRequestFullScreen) { // Firefox
        elem.mozRequestFullScreen();
    }
}

// Try to enter fullscreen on page load (may not work in all browsers)
function attemptFullscreen() {
    // First attempt - usually fails but worth trying
    requestFullscreen();
    
    // Set up overlay click to trigger fullscreen
    const overlay = document.getElementById('fullscreenOverlay');
    if (overlay) {
        overlay.addEventListener('click', () => {
            requestFullscreen();
            // Hide overlay after a short delay
            setTimeout(() => {
                overlay.classList.add('hidden');
                setTimeout(() => {
                    overlay.style.display = 'none';
                }, 500);
            }, 500);
        });
        
        // Auto-hide overlay after 2 seconds and try fullscreen again
        setTimeout(() => {
            overlay.classList.add('hidden');
            setTimeout(() => {
                overlay.style.display = 'none';
                // Try fullscreen one more time
                requestFullscreen();
            }, 500);
        }, 2000);
    }
    
    // Monitor fullscreen changes and re-request if user exits
    document.addEventListener('fullscreenchange', () => {
        if (!document.fullscreenElement) {
            // User exited fullscreen, try to re-enter after a delay
            setTimeout(() => {
                requestFullscreen();
            }, 1000);
        }
    });
    
    document.addEventListener('webkitfullscreenchange', () => {
        if (!document.webkitFullscreenElement) {
            setTimeout(() => {
                requestFullscreen();
            }, 1000);
        }
    });
    
    document.addEventListener('mozfullscreenchange', () => {
        if (!document.mozFullScreenElement) {
            setTimeout(() => {
                requestFullscreen();
            }, 1000);
        }
    });
    
    document.addEventListener('MSFullscreenChange', () => {
        if (!document.msFullscreenElement) {
            setTimeout(() => {
                requestFullscreen();
            }, 1000);
        }
    });
}

// Disable context menu and some keyboard shortcuts
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    return false;
});

// Disable F11, F12, ESC (for fullscreen exit prevention)
document.addEventListener('keydown', (e) => {
    // Prevent F11 (fullscreen toggle)
    if (e.key === 'F11') {
        e.preventDefault();
        requestFullscreen();
    }
    // Prevent F12 (dev tools)
    if (e.key === 'F12') {
        e.preventDefault();
    }
    // Try to prevent ESC from exiting fullscreen (may not work in all browsers)
    if (e.key === 'Escape' && document.fullscreenElement) {
        e.preventDefault();
        requestFullscreen();
    }
});

// Prevent drag and drop
document.addEventListener('dragstart', (e) => {
    e.preventDefault();
});

document.addEventListener('drop', (e) => {
    e.preventDefault();
});

// Initialize fullscreen on page load
window.addEventListener('load', () => {
    attemptFullscreen();
});

// Matrix Rain Effect
const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?";
const matrixArray = matrix.split("");

const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = [];

for (let x = 0; x < columns; x++) {
    drops[x] = 1;
}

function drawMatrix() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00ff00';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
        const text = matrixArray[Math.floor(Math.random() * matrixArray.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

setInterval(drawMatrix, 35);

// Resize canvas on window resize and fullscreen changes
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const columns = canvas.width / fontSize;
    drops.length = 0;
    for (let x = 0; x < columns; x++) {
        drops[x] = 1;
    }
}

window.addEventListener('resize', resizeCanvas);

// Also resize on fullscreen changes
document.addEventListener('fullscreenchange', resizeCanvas);
document.addEventListener('webkitfullscreenchange', resizeCanvas);
document.addEventListener('mozfullscreenchange', resizeCanvas);
document.addEventListener('MSFullscreenChange', resizeCanvas);

// Terminal typing effect
const terminalLines = [
    "Initializing breach protocol...",
    "Bypassing security measures...",
    "Accessing core systems...",
    "ERROR: System locked",
    "Attempting to override...",
    "FAILED: Access denied"
];

let currentLine = 0;
let currentChar = 0;
let isDeleting = false;

function typeTerminal() {
    const lineElement = document.getElementById(`line${currentLine + 1}`);
    if (!lineElement) return;

    const currentText = terminalLines[currentLine];
    
    if (!isDeleting && currentChar < currentText.length) {
        lineElement.textContent = currentText.substring(0, currentChar + 1);
        currentChar++;
        setTimeout(typeTerminal, 50);
    } else if (isDeleting && currentChar > 0) {
        lineElement.textContent = currentText.substring(0, currentChar - 1);
        currentChar--;
        setTimeout(typeTerminal, 30);
    } else if (!isDeleting && currentChar === currentText.length) {
        setTimeout(() => {
            isDeleting = true;
            typeTerminal();
        }, 2000);
    } else if (isDeleting && currentChar === 0) {
        isDeleting = false;
        currentLine = (currentLine + 1) % terminalLines.length;
        setTimeout(typeTerminal, 500);
    }
}

// Start typing effect after a short delay
setTimeout(() => {
    typeTerminal();
}, 1000);

// Timer countdown
function updateTimer() {
    const timerElement = document.getElementById('timer');
    if (!timerElement) return;

    let seconds = 0;
    setInterval(() => {
        seconds++;
        const hours = Math.floor(seconds / 3600).toString().padStart(2, '0');
        const minutes = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
        const secs = (seconds % 60).toString().padStart(2, '0');
        timerElement.textContent = `${hours}:${minutes}:${secs}`;
    }, 1000);
}

updateTimer();

// Error messages animation
const errorMessages = document.querySelectorAll('.error-message');
errorMessages.forEach((msg, index) => {
    msg.style.animationDelay = `${index * 0.5}s`;
    msg.style.opacity = '0';
    
    setTimeout(() => {
        msg.style.transition = 'opacity 0.5s';
        msg.style.opacity = '1';
    }, index * 500);
});

// Add random glitch effects
function randomGlitch() {
    const elements = document.querySelectorAll('.container > *');
    elements.forEach(el => {
        if (Math.random() > 0.95) {
            el.style.transform = `translate(${Math.random() * 4 - 2}px, ${Math.random() * 4 - 2}px)`;
            el.style.filter = `hue-rotate(${Math.random() * 360}deg)`;
            
            setTimeout(() => {
                el.style.transform = '';
                el.style.filter = '';
            }, 100);
        }
    });
}

setInterval(randomGlitch, 200);

// Add screen shake effect randomly
function screenShake() {
    if (Math.random() > 0.98) {
        document.body.style.animation = 'shakeScreen 0.3s';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 300);
    }
}

setInterval(screenShake, 1000);

// Add CSS for screen shake
const style = document.createElement('style');
style.textContent = `
    @keyframes shakeScreen {
        0%, 100% { transform: translate(0, 0); }
        10% { transform: translate(-2px, -2px); }
        20% { transform: translate(2px, 2px); }
        30% { transform: translate(-2px, 2px); }
        40% { transform: translate(2px, -2px); }
        50% { transform: translate(-2px, -2px); }
        60% { transform: translate(2px, 2px); }
        70% { transform: translate(-2px, 2px); }
        80% { transform: translate(2px, -2px); }
        90% { transform: translate(-2px, -2px); }
    }
`;
document.head.appendChild(style);

