const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const successMessage = document.getElementById('successMessage');
const container = document.querySelector('.container');

// Yes button click
yesBtn.addEventListener('click', () => {
    successMessage.classList.add('show');
    noBtn.style.display = 'none';
    yesBtn.textContent = 'Yes! 💕';
    yesBtn.disabled = true;
    createEmojiRain();
});

// No button - move away on hover or mouse enter
noBtn.addEventListener('mouseenter', () => {
    moveNoButton();
});

// Also move on click attempt
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton();
});

function moveNoButton() {
    const randomX = Math.random() * 300 - 150;
    const randomY = Math.random() * 300 - 150;
    
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
}

// Create emoji rain animation
function createEmojiRain() {
    const emojis = ['💕', '💖', '💗', '💝', '✨', '🌹'];
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const emoji = document.createElement('div');
            emoji.className = 'emoji-rain';
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            emoji.style.left = Math.random() * window.innerWidth + 'px';
            emoji.style.top = '-30px';
            emoji.style.animationDuration = (2 + Math.random() * 2) + 's';
            document.body.appendChild(emoji);

            setTimeout(() => emoji.remove(), 4000);
        }, i * 100);
    }
}
