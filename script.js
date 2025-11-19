// Xử lý màn hình chào mừng
const welcomeScreen = document.getElementById('welcomeScreen');
const giftBox = document.getElementById('giftBox');
const mainCard = document.getElementById('mainCard');
const backgroundMusic = document.getElementById('backgroundMusic');

giftBox.addEventListener('click', function() {
    // Phát nhạc nền
    backgroundMusic.play().catch(function(error) {
        console.log('Không thể phát nhạc tự động:', error);
    });
    
    // Tạo hiệu ứng pháo hoa khi mở quà
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createFirework(
                window.innerWidth / 2 + (Math.random() - 0.5) * 200,
                window.innerHeight / 2 + (Math.random() - 0.5) * 200
            );
        }, i * 200);
    }
    
    // Ẩn màn hình chào mừng và hiện card
    setTimeout(() => {
        welcomeScreen.classList.add('hidden');
        mainCard.classList.add('show');
    }, 1000);
});

// Tạo hiệu ứng pháo hoa khi click (chỉ khi đã mở quà)
document.addEventListener('click', function(e) {
    if (!welcomeScreen.classList.contains('hidden')) return;
    createFirework(e.clientX, e.clientY);
});

function createFirework(x, y) {
    const colors = ['#ff0000', '#ff69b4', '#ffd700', '#00ff00', '#00bfff', '#ff1493'];
    
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.width = '10px';
        particle.style.height = '10px';
        particle.style.borderRadius = '50%';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 12;
        const velocity = 100 + Math.random() * 50;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        animateParticle(particle, vx, vy);
    }
}

function animateParticle(particle, vx, vy) {
    let x = parseFloat(particle.style.left);
    let y = parseFloat(particle.style.top);
    let opacity = 1;
    
    function update() {
        x += vx * 0.02;
        y += vy * 0.02;
        vy += 2; // gravity
        opacity -= 0.02;
        
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.opacity = opacity;
        
        if (opacity > 0) {
            requestAnimationFrame(update);
        } else {
            particle.remove();
        }
    }
    
    update();
}

// Tạo confetti rơi xuống
function createConfetti() {
    const confetti = document.createElement('div');
    confetti.textContent = ['🎉', '🎊', '✨', '⭐', '💫'][Math.floor(Math.random() * 5)];
    confetti.style.position = 'fixed';
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.top = '-50px';
    confetti.style.fontSize = '2em';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '9999';
    confetti.style.animation = `fall ${3 + Math.random() * 2}s linear`;
    
    document.body.appendChild(confetti);
    
    setTimeout(() => {
        confetti.remove();
    }, 5000);
}

// Tạo confetti mỗi 500ms
setInterval(createConfetti, 500);

// Thêm CSS animation cho confetti
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Hiệu ứng hover cho card
const card = document.querySelector('.card');
card.addEventListener('mousemove', function(e) {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
});

card.addEventListener('mouseleave', function() {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
});

card.style.transition = 'transform 0.1s ease';
