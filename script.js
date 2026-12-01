// --- JAVASCRIPT LOGIC ---

// State aplikasi (data yang disimpan di memori)
let balance = 1000;
const symbols = ['🍒', '🍋', '🔔', '💎', '7️⃣', '🍉'];

// Ambil elemen DOM (nyambung ke HTML lewat ID)
const balanceEl = document.getElementById('balance');
const reel1 = document.getElementById('reel1');
const reel2 = document.getElementById('reel2');
const reel3 = document.getElementById('reel3');
const betInput = document.getElementById('betAmount');
const spinBtn = document.getElementById('spinBtn');
const messageEl = document.getElementById('message');

// Fungsi untuk mendapatkan simbol random
function getRandomSymbol() {
    return symbols[Math.floor(Math.random() * symbols.length)];
}

// Fungsi utama untuk Spin
function spin() {
    const bet = parseInt(betInput.value);
    
    // Validasi input
    if (isNaN(bet) || bet <= 0) {
        showMessage("Taruhan harus lebih dari 0!", "lose");
        return;
    }
    if (bet > balance) {
        showMessage("Saldo virtual tidak cukup!", "lose");
        return;
    }

    // Kurangi saldo (potong taruhan)
    balance -= bet;
    updateBalance();

    // Disable tombol saat spinning
    spinBtn.disabled = true;
    showMessage("Spinning...", "info");

    // Tambah class 'spinning' untuk trigger animasi CSS
    [reel1, reel2, reel3].forEach(reel => reel.classList.add('spinning'));

    // Hentikan animasi dan hasilkan hasil setelah 1 detik
    setTimeout(() => {
        [reel1, reel2, reel3].forEach(reel => reel.classList.remove('spinning'));

        // Generate hasil akhir
        const result1 = getRandomSymbol();
        const result2 = getRandomSymbol();
        const result3 = getRandomSymbol();

        // Update tampilan reel
        reel1.textContent = result1;
        reel2.textContent = result2;
        reel3.textContent = result3;

        // Cek kemenangan
        checkWin(result1, result2, result3, bet);
        
        spinBtn.disabled = false;
    }, 1000);
}

// Fungsi cek menang/kalah
function checkWin(r1, r2, r3, bet) {
    let winnings = 0;
    let msg = "";

    if (r1 === r2 && r2 === r3) {
        // Jackpot 3 simbol sama
        if (r1 === '7️⃣') {
            winnings = bet * 10; // Jackpot besar
            msg = `🎉 JACKPOT! Menang ${winnings} Koin!`;
        } else {
            winnings = bet * 5;
            msg = `✨ MENANG! 3 Simbol Sama! Menang ${winnings} Koin!`;
        }
    } else if (r1 === r2 || r2 === r3 || r1 === r3) {
        // 2 simbol sama
        winnings = bet * 2;
        msg = `👍 Lumayan! 2 Simbol Sama. Menang ${winnings} Koin!`;
    } else {
        msg = `😢 Kalah. Coba lagi!`;
    }

    // Update saldo jika menang
    if (winnings > 0) {
        balance += winnings;
        updateBalance();
        showMessage(msg, "win");
    } else {
        showMessage(msg, "lose");
    }

    // Cek jika saldo habis
    if (balance <= 0) {
        setTimeout(() => {
            showMessage("Saldo habis! Reset ulang halaman untuk main lagi.", "lose");
            spinBtn.disabled = true;
        }, 1500);
    }
}

// Helper: Update tampilan saldo
function updateBalance() {
    balanceEl.textContent = balance;
}

// Helper: Update pesan di UI
function showMessage(text, type) {
    messageEl.textContent = text;
    messageEl.className = `message ${type}`;
}

// --- EVENT LISTENERS ---

// Klik tombol spin
spinBtn.addEventListener('click', spin);

// Tekan Enter di input taruhan = spin
betInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') spin();
});