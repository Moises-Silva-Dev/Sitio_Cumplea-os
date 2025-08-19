const gift = document.getElementById('gift');
const message = document.getElementById('message');
const balloonArea = document.getElementById('balloons');
let opened = false;

// Colores vibrantes para los globos
const balloonColors = [
    '#FF5252', '#FF4081', '#E040FB', '#7C4DFF', 
    '#536DFE', '#448AFF', '#40C4FF', '#18FFFF',
    '#64FFDA', '#69F0AE', '#B2FF59', '#EEFF41',
    '#FFFF00', '#FFD740', '#FFAB40', '#FF6E40'
];

// Función para crear confeti
function createConfetti() {
    for (let i = 0; i < 100; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.top = Math.random() * window.innerHeight + 'px';
    confetti.style.background = balloonColors[Math.floor(Math.random() * balloonColors.length)];
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(confetti);
    
    // Animación del confeti
    setTimeout(() => {
        confetti.style.transition = 'all 1s ease';
        confetti.style.opacity = '1';
        confetti.style.transform += ` translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px)`;
        
        setTimeout(() => {
        confetti.style.opacity = '0';
        setTimeout(() => confetti.remove(), 1000);
        }, 1000);
    }, 10);
    }
}
    
// Función para crear globos
function spawnBalloon() {
    const b = document.createElement('div');
    b.className = 'balloon';
    b.style.left = Math.random() * window.innerWidth + 'px';
    b.style.background = balloonColors[Math.floor(Math.random() * balloonColors.length)];
    b.style.setProperty('--spd', Math.random() * 8 + 6 + 's');
    balloonArea.appendChild(b);
    setTimeout(() => b.remove(), 15000);
}

gift.addEventListener('click', () => {
    if (opened) return;
    opened = true;
    
    // Animación del regalo
    gift.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    gift.style.opacity = '0';
    gift.style.transform = 'scale(0)';
    
    setTimeout(() => gift.style.display = 'none', 800);
    
    // Mostrar mensaje
    message.style.transform = 'translate(-50%,-50%) scale(1)';
    message.style.opacity = '1';
    
    // Crear confeti
    createConfetti();
    
    // Crear globos
    for (let i = 0; i < 20; i++) setTimeout(spawnBalloon, i * 150);
    setInterval(() => { for (let i = 0; i < 5; i++) setTimeout(spawnBalloon, i * 200); }, 800);
});