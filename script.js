let noClickCount = 0;
const MAX_NO_CLICKS = 3;

const yesButton = document.getElementById('yesBtn');
const noButton = document.getElementById('noBtn');
const warningMessage = document.getElementById('warningMessage');

// Fungsi untuk pindah ke halaman "aku tau kamu suka aku"
function goToSuccessPage() {
    document.body.innerHTML = `
        <div class="container">
            <div class="minecraft-card">
                <div class="minecraft-icon">
                    <span class="icon-creeper">🌿</span>
                    <span class="icon-diamond">💎</span>
                    <span class="icon-pickaxe">⛏️</span>
                    <span class="icon-apple">🍎</span>
                </div>
                <h1 style="background: #ffdfe7; font-size: 1.5rem;">✨ Aku tau kamu suka aku! ✨</h1>
                <div style="margin-top: 30px;">
                    <div style="font-size: 3rem;">❤️❤️❤️</div>
                    <p style="margin-top: 20px; font-family: monospace; font-size: 0.8rem;">Terima kasih sudah jujur! 🥰</p>
                    <button id="resetBtn" class="btn btn-yes" style="margin-top: 30px;">🔄 Kembali ke awal</button>
                </div>
            </div>
        </div>
    `;
    
    const resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            window.location.reload();
        });
    }
    
    const style = document.createElement('style');
    style.textContent = `
        body {
            background: linear-gradient(135deg, #ffb6c1 0%, #ff69b4 100%);
            font-family: 'Press Start 2P', monospace;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0;
            padding: 20px;
        }
        .container {
            max-width: 600px;
            width: 100%;
        }
        .minecraft-card {
            background-color: #ffb7c5;
            background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16"><rect width="16" height="16" fill="%23ff99aa" /><rect x="2" y="2" width="2" height="2" fill="%23ff7a8f" /><rect x="6" y="2" width="2" height="2" fill="%23ff7a8f" /><rect x="10" y="2" width="2" height="2" fill="%23ff7a8f" /><rect x="2" y="6" width="2" height="2" fill="%23ff7a8f" /><rect x="6" y="6" width="2" height="2" fill="%23ff7a8f" /><rect x="10" y="6" width="2" height="2" fill="%23ff7a8f" /><rect x="2" y="10" width="2" height="2" fill="%23ff7a8f" /><rect x="6" y="10" width="2" height="2" fill="%23ff7a8f" /><rect x="10" y="10" width="2" height="2" fill="%23ff7a8f" /></svg>');
            border-radius: 20px;
            padding: 30px 20px 40px;
            box-shadow: 8px 8px 0px #a13e4f;
            text-align: center;
        }
        .minecraft-icon {
            display: flex;
            justify-content: center;
            gap: 20px;
            margin-bottom: 20px;
            font-size: 2.5rem;
        }
        .btn {
            font-family: 'Press Start 2P', monospace;
            padding: 12px 24px;
            border: none;
            cursor: pointer;
            border-radius: 8px;
            background-color: #ff80ab;
            color: white;
            box-shadow: 0 5px 0 #b13e60;
        }
        .btn:active {
            transform: translateY(4px);
            box-shadow: 0 1px 0 #b13e60;
        }
    `;
    document.head.appendChild(style);
}

// Handler untuk tombol Tidak
function handleNoClick() {
    noClickCount++;
    
    // Update pesan berdasarkan berapa kali sudah ditekan
    if (noClickCount === 1) {
        warningMessage.textContent = 'Masih ada 2x kesempatan lagi! 😠';
        noButton.textContent = 'Tidak 😭 (2)';
        // Animasi getar
        noButton.style.transform = 'translateX(4px)';
        setTimeout(() => {
            if (noButton) noButton.style.transform = '';
        }, 150);
    } 
    else if (noClickCount === 2) {
        warningMessage.textContent = 'Masih ada 1x kesempatan lagi! 😠';
        noButton.textContent = 'Tidak 😭 (1)';
        // Animasi getar
        noButton.style.transform = 'translateX(4px)';
        setTimeout(() => {
            if (noButton) noButton.style.transform = '';
        }, 150);
    }
    else if (noClickCount === 3) {
        // HAPUS TOMBOL TIDAK
        noButton.remove();
        warningMessage.textContent = 'Yahh, kamu tidak punya pilihan! Sekarang hanya ada tombol IYA 😈💖';
    }
}

// Event listener untuk tombol IYA
yesButton.addEventListener('click', goToSuccessPage);

// Event listener untuk tombol TIDAK
noButton.addEventListener('click', handleNoClick);

// Pesan awal
warningMessage.textContent = 'Pilih dengan jujur ya~ 💕';