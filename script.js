// Heart emojis for variety
const heartEmojis = ['💕', '💖', '💗', '💓', '💝', '💘', '❤️', '💜', '💛', '🧡'];

// Create floating hearts in the background
function createFloatingHeart() {
    const heartsContainer = document.getElementById('hearts-container');
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    // Random horizontal position
    heart.style.left = Math.random() * 100 + 'vw';

    // Random size
    const size = Math.random() * 20 + 15;
    heart.style.fontSize = size + 'px';

    // Random animation duration
    const duration = Math.random() * 5 + 5;
    heart.style.animationDuration = duration + 's';

    // Random delay
    heart.style.animationDelay = Math.random() * 2 + 's';

    heartsContainer.appendChild(heart);

    // Remove heart after animation completes
    setTimeout(() => {
        heart.remove();
    }, (duration + 2) * 1000);
}

// Start creating floating hearts
function startFloatingHearts() {
    // Create initial hearts
    for (let i = 0; i < 10; i++) {
        setTimeout(createFloatingHeart, i * 300);
    }

    // Continue creating hearts periodically
    setInterval(createFloatingHeart, 500);
}

// Sneaky "No" button logic
function setupSneakyNoButton() {
    const noBtn = document.getElementById('btn-no');

    function moveButton() {
        const btnWidth = noBtn.offsetWidth;
        const btnHeight = noBtn.offsetHeight;

        // Calculate safe boundaries
        const maxX = window.innerWidth - btnWidth - 20;
        const maxY = window.innerHeight - btnHeight - 20;

        // Random new position
        const newX = Math.random() * maxX + 10;
        const newY = Math.random() * maxY + 10;

        // Add escaped class and move button to new position
        noBtn.classList.add('escaped');
        noBtn.style.left = newX + 'px';
        noBtn.style.top = newY + 'px';
    }

    // Move on various events
    noBtn.addEventListener('mouseover', moveButton);
    noBtn.addEventListener('mouseenter', moveButton);
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        moveButton();
    });

    // Also move if somehow clicked
    noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        moveButton();
    });
}

// "Yes" button celebration
function setupYesButton() {
    const yesBtn = document.getElementById('btn-yes');
    const mainContent = document.getElementById('main-content');
    const celebration = document.getElementById('celebration');

    yesBtn.addEventListener('click', () => {
        // Hide main content
        mainContent.style.display = 'none';

        // Show celebration overlay
        celebration.classList.add('active');

        // Play the love song
        const song = document.getElementById('love-song');
        song.volume = 0.7;
        song.play().catch(e => console.log('Audio play failed:', e));

        // Create confetti hearts burst
        createConfettiBurst();
    });
}

// Create confetti hearts burst for celebration
function createConfettiBurst() {
    const confettiContainer = document.getElementById('confetti-container');
    const numConfetti = 50;

    for (let i = 0; i < numConfetti; i++) {
        setTimeout(() => {
            const confetti = document.createElement('span');
            confetti.className = 'confetti-heart';
            confetti.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

            // Random horizontal position
            confetti.style.left = Math.random() * 100 + 'vw';

            // Random size
            const size = Math.random() * 25 + 20;
            confetti.style.fontSize = size + 'px';

            // Random animation duration
            const duration = Math.random() * 2 + 3;
            confetti.style.animationDuration = duration + 's';

            confettiContainer.appendChild(confetti);

            // Remove after animation
            setTimeout(() => {
                confetti.remove();
            }, duration * 1000);
        }, i * 50);
    }

    // Keep creating confetti periodically
    setInterval(() => {
        const confetti = document.createElement('span');
        confetti.className = 'confetti-heart';
        confetti.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.fontSize = (Math.random() * 25 + 20) + 'px';
        confetti.style.animationDuration = (Math.random() * 2 + 3) + 's';
        confettiContainer.appendChild(confetti);

        setTimeout(() => confetti.remove(), 5000);
    }, 200);
}

// Check if device is mobile
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
        || (window.innerWidth <= 768);
}

// Show mobile message if on mobile device
function checkMobileDevice() {
    if (isMobileDevice()) {
        const mobileMessage = document.getElementById('mobile-message');
        const mainContent = document.getElementById('main-content');
        mobileMessage.classList.add('active');
        mainContent.style.display = 'none';
        return true;
    }
    return false;
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check for mobile first
    if (checkMobileDevice()) {
        return; // Don't initialize the rest if on mobile
    }

    startFloatingHearts();
    setupSneakyNoButton();
    setupYesButton();
});
