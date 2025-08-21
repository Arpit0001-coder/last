// DOM Elements (existing)
const heroSubtitleEl = document.getElementById('heroSubtitle');
const readHeartBtn = document.getElementById('readHeartBtn');
const letterModal = document.getElementById('letterModal');
const closeModal = document.getElementById('closeModal');
const musicToggle = document.getElementById('musicToggle');
const backgroundMusic = document.getElementById('backgroundMusic');

// New DOM Elements
const gateOverlay = document.getElementById('gateOverlay');
const gatePassword = document.getElementById('gatePassword');
const gateUnlockBtn = document.getElementById('gateUnlockBtn');
const gateError = document.getElementById('gateError');
const heroTitle = document.getElementById('heroTitle');
const startJourneyBtn = document.getElementById('startJourneyBtn');
const generateWishBtn = document.getElementById('generateWishBtn');
const wishNumber = document.getElementById('wishNumber');
const wishResult = document.getElementById('wishResult');
const quizOptions = document.querySelectorAll('.quiz-option');
const quizResult = document.getElementById('quizResult');
const balloonsContainer = document.getElementById('balloons');
const sendKissBtn = document.getElementById('sendKissBtn');
const promiseList = document.getElementById('promiseList');
const startPromisesBtn = document.getElementById('startPromisesBtn');
const surpriseBtn = document.getElementById('surpriseBtn');
const secretNote = document.getElementById('secretNote');

// Opening Gate Logic
function tryUnlockGate() {
    const entered = (gatePassword?.value || '').trim();
    if (!entered) {
        setGateError('Please enter the password.');
        return;
    }
    if (entered.toLowerCase() === 'aastha22') {
        playConfetti(120);
        gateOverlay.classList.add('hidden');
        gateOverlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto';
        initHeroTyping();
    } else {
        setGateError('That key doesn’t fit. Try again 💖');
        shake(gateOverlay.querySelector('.gate-card'));
    }
}

function setGateError(msg) { if (gateError) gateError.textContent = msg; }
function shake(el) { if (!el) return; el.style.transition = 'transform 0.1s'; el.style.transform = 'translateX(6px)'; setTimeout(()=>{ el.style.transform='translateX(-6px)'; setTimeout(()=>{ el.style.transform='translateX(0)'; },100); },100); }

if (gateUnlockBtn) gateUnlockBtn.addEventListener('click', tryUnlockGate);
if (gatePassword) gatePassword.addEventListener('keydown', (e)=>{ if (e.key === 'Enter') tryUnlockGate(); });

// Hero typing title: “Happy Birthday, Aastha ❤️”
const heroTypingText = 'Happy Birthday, Aastha ❤️';
function initHeroTyping() {
    if (!heroTitle) return;
    heroTitle.textContent = '';
    heroTitle.classList.add('typing-cursor');
    let i = 0;
    (function tick(){
        if (i <= heroTypingText.length) {
            heroTitle.textContent = heroTypingText.slice(0, i);
            i++;
            setTimeout(tick, 100);
        } else {
            heroTitle.classList.remove('typing-cursor');
        }
    })();
}

// Start Journey scroll
if (startJourneyBtn) startJourneyBtn.addEventListener('click', () => {
    const next = document.getElementById('collage');
    if (next) next.scrollIntoView({ behavior: 'smooth' });
});

// Smooth scrolling for navigation
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));

// Modal functionality
readHeartBtn.addEventListener('click', () => {
    letterModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Add floating hearts animation when modal opens
    createFloatingHearts();
});

closeModal.addEventListener('click', () => {
    letterModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside
letterModal.addEventListener('click', (e) => {
    if (e.target === letterModal) {
        letterModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && letterModal.classList.contains('active')) {
        letterModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Music controls
let isMusicPlaying = false;

musicToggle.addEventListener('click', () => {
    if (isMusicPlaying) {
        backgroundMusic.pause();
        musicToggle.innerHTML = '<span class="music-icon">🔇</span>';
        isMusicPlaying = false;
    } else {
        backgroundMusic.play().catch(error => {
            console.log('Audio playback failed:', error);
            // Show a message to user about enabling audio
            showAudioMessage();
        });
        musicToggle.innerHTML = '<span class="music-icon">🎵</span>';
        isMusicPlaying = true;
    }
});

// Show message about enabling audio
function showAudioMessage() {
    const message = document.createElement('div');
    message.className = 'audio-message';
    message.innerHTML = `
        <div class="audio-message-content">
            <p>🎵 Enable audio to enjoy romantic background music</p>
            <button onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    document.body.appendChild(message);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (message.parentElement) {
            message.remove();
        }
    }, 5000);
}

// Create floating hearts animation
function createFloatingHearts() {
    const hearts = ['💖', '💕', '💝', '💗', '💓'];
    const colors = ['#ff69b4', '#ff1493', '#ff69b4', '#ff1493', '#ff69b4'];
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            createHeart(hearts[i % hearts.length], colors[i % colors.length]);
        }, i * 200);
    }
}

function createHeart(emoji, color) {
    const heart = document.createElement('div');
    heart.innerHTML = emoji;
    heart.style.cssText = `
        position: fixed;
        font-size: ${Math.random() * 20 + 15}px;
        color: ${color};
        left: ${Math.random() * 100}%;
        top: 100vh;
        pointer-events: none;
        z-index: 1000;
        animation: floatUp 4s ease-out forwards;
    `;
    
    document.body.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        if (heart.parentElement) {
            heart.remove();
        }
    }, 4000);
}

// Gallery Lightbox functionality
let currentImageIndex = 0;
const galleryImages = [
    'assets/photos/1.jpg',
    'assets/photos/2.jpg',
    'assets/photos/3.jpg',
    'assets/photos/4.jpg',
    'assets/photos/5.jpg',
    'assets/photos/6.jpg'
];

function openLightbox(index) {
    currentImageIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    
    lightboxImg.src = galleryImages[index];
    lightbox.style.display = 'block';
    setTimeout(() => {
        lightbox.classList.add('active');
    }, 10);
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    setTimeout(() => {
        lightbox.style.display = 'none';
    }, 300);
    document.body.style.overflow = 'auto';
}

function changeImage(direction) {
    currentImageIndex += direction;
    
    if (currentImageIndex >= galleryImages.length) {
        currentImageIndex = 0;
    } else if (currentImageIndex < 0) {
        currentImageIndex = galleryImages.length - 1;
    }
    
    const lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.src = galleryImages[currentImageIndex];
}

// Close lightbox when clicking outside
document.addEventListener('click', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (document.getElementById('lightbox').style.display === 'block') {
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            changeImage(-1);
        } else if (e.key === 'ArrowRight') {
            changeImage(1);
        }
    }
});

// Special message reveal functionality
function revealSpecialMessage() {
    const messageContent = document.querySelector('.message-content');
    const revealBtn = document.querySelector('.reveal-btn');
    
    // Create additional message elements
    const additionalMessage = document.createElement('div');
    additionalMessage.className = 'additional-message';
    additionalMessage.innerHTML = `
        <div class="message-reveal">
            <p class="revealed-text">"Distance is just a test to see how far love can travel."</p>
            <p class="revealed-text">"I may not be able to hold your hand, but I can hold you in my heart forever."</p>
            <div class="floating-hearts-reveal">
                <span class="heart-float">💖</span>
                <span class="heart-float">💕</span>
                <span class="heart-float">💝</span>
            </div>
        </div>
    `;
    
    messageContent.appendChild(additionalMessage);
    revealBtn.style.display = 'none';
    
    // Add reveal animation
    setTimeout(() => {
        additionalMessage.style.opacity = '1';
        additionalMessage.style.transform = 'translateY(0)';
    }, 100);
}

// Add CSS for floating hearts animation and additional styles
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    .audio-message {
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 3000;
        animation: slideDown 0.5s ease-out;
    }
    
    .audio-message-content {
        background: rgba(255, 105, 180, 0.9);
        color: white;
        padding: 15px 20px;
        border-radius: 25px;
        display: flex;
        align-items: center;
        gap: 15px;
        box-shadow: 0 5px 20px rgba(255, 105, 180, 0.3);
        backdrop-filter: blur(10px);
    }
    
    .audio-message button {
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    @keyframes slideDown {
        from {
            transform: translateX(-50%) translateY(-100%);
            opacity: 0;
        }
        to {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
    }
    
    .additional-message {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s ease-out;
        margin-top: 2rem;
    }
    
    .message-reveal {
        text-align: center;
    }
    
    .revealed-text {
        font-family: 'Playfair Display', serif;
        font-size: 1.3rem;
        color: #e0e0e0;
        margin-bottom: 1.5rem;
        line-height: 1.6;
        text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
    }
    
    .floating-hearts-reveal {
        margin-top: 2rem;
    }
    
    .heart-float {
        font-size: 2rem;
        margin: 0 1rem;
        animation: floatHeartReveal 3s ease-in-out infinite;
        display: inline-block;
    }
    
    .heart-float:nth-child(1) { animation-delay: 0s; }
    .heart-float:nth-child(2) { animation-delay: 1s; }
    .heart-float:nth-child(3) { animation-delay: 2s; }
    
    @keyframes floatHeartReveal {
        0%, 100% { transform: translateY(0) scale(1); }
        50% { transform: translateY(-15px) scale(1.1); }
    }
`;
document.head.appendChild(style);

// Parallax effect for background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const stars = document.querySelector('.stars');
    const twinkling = document.querySelector('.twinkling');
    
    if (stars && twinkling) {
        stars.style.transform = `translateY(${scrolled * 0.5}px)`;
        twinkling.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Add loading animation
window.addEventListener('load', () => {
    // Add entrance animations for elements
    const elements = document.querySelectorAll('.photo-frame, .heart-button, .gallery-item, .heart-content, .message-content');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            el.style.transition = 'all 0.8s ease-out';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 1000 + (index * 200));
    });
    // If gate exists, show it over content
    if (gateOverlay) {
        gateOverlay.classList.remove('hidden');
        gateOverlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }
});

// Add hover effects for photo
const photoFrame = document.querySelector('.photo-frame');
if (photoFrame) {
    photoFrame.addEventListener('mouseenter', () => {
        photoFrame.style.transform = 'scale(1.05) rotateY(5deg)';
    });
    
    photoFrame.addEventListener('mouseleave', () => {
        photoFrame.style.transform = 'scale(1) rotateY(0deg)';
    });
}

// Add click effect for button
readHeartBtn.addEventListener('mousedown', () => {
    readHeartBtn.style.transform = 'scale(0.95)';
});

readHeartBtn.addEventListener('mouseup', () => {
    readHeartBtn.style.transform = 'scale(1)';
});

readHeartBtn.addEventListener('mouseleave', () => {
    readHeartBtn.style.transform = 'scale(1)';
});

// Add some extra floating hearts on page load
window.addEventListener('load', () => {
    setTimeout(() => {
        createFloatingHearts();
    }, 3000);
});

// Add subtle mouse movement effect
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    const twinkling = document.querySelector('.twinkling');
    if (twinkling) {
        twinkling.style.transform = `translate(${mouseX * 20}px, ${mouseY * 20}px)`;
    }
});

// Add heart beat effect to the main title
const mainTitle = document.querySelector('.main-title');
if (mainTitle) {
    setInterval(() => {
        mainTitle.style.transform = 'scale(1.02)';
        setTimeout(() => {
            mainTitle.style.transform = 'scale(1)';
        }, 200);
    }, 3000);
}

// Add smooth reveal animation for modal content
function revealModalContent() {
    const letterContent = document.querySelector('.letter-content');
    if (letterContent) {
        const paragraphs = letterContent.querySelectorAll('p');
        paragraphs.forEach((p, index) => {
            p.style.opacity = '0';
            p.style.transform = 'translateX(-20px)';
            
            setTimeout(() => {
                p.style.transition = 'all 0.6s ease-out';
                p.style.opacity = '1';
                p.style.transform = 'translateX(0)';
            }, 500 + (index * 200));
        });
    }
}

// Call reveal function when modal opens
readHeartBtn.addEventListener('click', () => {
    setTimeout(revealModalContent, 300);
});

// Add some romantic quotes that change periodically
const romanticQuotes = [
    "Distance means so little when someone means so much.",
    "I carry your heart with me, I carry it in my heart.",
    "Every love story is beautiful, but ours is my favorite.",
    "You are my today and all of my tomorrows.",
    "In all the world, there is no heart for me like yours."
];

let currentQuoteIndex = 0;

function changeQuote() {
    if (heroSubtitleEl) {
        heroSubtitleEl.style.opacity = '0';
        setTimeout(() => {
            heroSubtitleEl.textContent = romanticQuotes[currentQuoteIndex];
            heroSubtitleEl.style.opacity = '1';
            currentQuoteIndex = (currentQuoteIndex + 1) % romanticQuotes.length;
        }, 500);
    }
}

// Change quote every 10 seconds
setInterval(changeQuote, 10000);

// Add some extra sparkle effects
function addSparkles() {
    const sparkle = document.createElement('div');
    sparkle.innerHTML = '✨';
    sparkle.style.cssText = `
        position: fixed;
        font-size: 20px;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        pointer-events: none;
        z-index: 100;
        animation: sparkle 2s ease-out forwards;
    `;
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        if (sparkle.parentElement) {
            sparkle.remove();
        }
    }, 2000);
}

// Add sparkles periodically
setInterval(addSparkles, 3000);

// Add CSS for sparkle animation
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkle {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 0;
        }
        50% {
            transform: scale(1) rotate(180deg);
            opacity: 1;
        }
        100% {
            transform: scale(0) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(sparkleStyle); 

// Wishes Generator (20 unique wishes)
const wishes = [
    'May your laughter today echo for a lifetime.',
    'May oceans calm when they hear your name.',
    'May every sunrise write poetry in your sky.',
    'May your steps be guided to everything gentle.',
    'May your dreams find soft landings every time.',
    'May your courage outgrow every fear.',
    'May your kindness return to you a thousandfold.',
    'May your heart always find home in mine.',
    'May your days be light and your nights be safe.',
    'May the world treat you the way you treat it — tenderly.',
    'May you always walk in rooms that love you back.',
    'May your joy be louder than the noise outside.',
    'May your soul never run out of songs.',
    'May your smile keep mending broken hours.',
    'May moonlight always find your window.',
    'May your silence be understood without words.',
    'May your courage be contagious.',
    'May you be chosen by peace again and again.',
    'May every birthday bring you closer to your brightest self.',
    'May we write forever, gently and true.'
];

if (generateWishBtn) generateWishBtn.addEventListener('click', () => {
    const n = parseInt(wishNumber.value, 10);
    if (isNaN(n) || n < 1 || n > 20) {
        wishResult.textContent = 'Pick a number from 1 to 20 🌸';
        return;
    }
    wishResult.style.opacity = '0';
    setTimeout(() => {
        wishResult.textContent = wishes[n - 1];
        wishResult.style.opacity = '1';
    }, 150);
});

// Quiz Logic
quizOptions.forEach(btn => {
    btn.addEventListener('click', () => {
        const correct = btn.getAttribute('data-correct') === 'true';
        if (correct) {
            quizResult.textContent = 'Yes, it’s always you ❤️';
            playConfetti(120);
        } else {
            quizResult.textContent = 'Cute guess, but you know the answer!';
        }
    });
});

// Balloons and Kiss
function spawnBalloons(count = 10) {
    if (!balloonsContainer) return;
    for (let i = 0; i < count; i++) {
        const b = document.createElement('div');
        b.className = 'balloon';
        b.style.left = Math.random() * 100 + '%';
        b.style.background = `hsl(${330 + Math.random()*40}, 85%, 65%)`;
        b.style.animationDuration = 6 + Math.random() * 5 + 's';
        b.style.animationDelay = Math.random()*2 + 's';
        balloonsContainer.appendChild(b);
        setTimeout(()=> b.remove(), 12000);
    }
}

if (sendKissBtn) sendKissBtn.addEventListener('click', () => {
    createFloatingHearts();
});

// Promises auto-check
if (startPromisesBtn && promiseList) {
    startPromisesBtn.addEventListener('click', async () => {
        const checks = promiseList.querySelectorAll('input[type="checkbox"]');
        for (let i = 0; i < checks.length; i++) {
            await new Promise(r => setTimeout(r, 700));
            checks[i].checked = true;
            checks[i].closest('li').classList.add('checked');
        }
        playConfetti(160);
        showPopup('Happy Birthday Aastha, You Are My Forever 💍', 'I mean it, in every timeline.');
    });
}

// Surprise Ending
if (surpriseBtn && secretNote) {
    surpriseBtn.addEventListener('click', () => {
        secretNote.hidden = false;
        requestAnimationFrame(() => secretNote.classList.add('show'));
        playConfetti(140);
    });
}

// Simple popup helper
function showPopup(title, text) {
    const overlay = document.createElement('div');
    overlay.className = 'simple-popup show';
    overlay.innerHTML = `<div class="popup-card"><h3>${title}</h3><p>${text}</p><button class="primary-btn" id="popupCloseBtn">Close</button></div>`;
    document.body.appendChild(overlay);
    document.getElementById('popupCloseBtn').addEventListener('click', () => overlay.remove());
}

// Confetti helper
function playConfetti(count = 100) {
    const colors = ['#ff69b4', '#ff1493', '#ffd1e8', '#b388ff', '#ffe082'];
    for (let i = 0; i < count; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + 'vw';
        piece.style.background = colors[i % colors.length];
        piece.style.transform = `rotate(${Math.random()*360}deg)`;
        piece.style.animationDelay = (Math.random() * 0.8) + 's';
        document.body.appendChild(piece);
        setTimeout(() => piece.remove(), 3000);
    }
}

// Spawn ambient balloons in music section once in view
if (balloonsContainer) {
    const balloonObs = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) spawnBalloons(14); });
    }, { threshold: 0.3 });
    balloonObs.observe(balloonsContainer);
}