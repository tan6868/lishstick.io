// Modal Functions
function showModal(type) {
    const modal = document.getElementById(type + 'Modal');
    modal.classList.add('active');
}

function hideModal(type) {
    const modal = document.getElementById(type + 'Modal');
    modal.classList.remove('active');
}

// Toast Notification
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Handle Login
function handleLogin(e) {
    e.preventDefault();
    hideModal('login');
    showToast('✅ Login successful! Welcome back.');
}

// Handle Register
function handleRegister(e) {
    e.preventDefault();
    hideModal('register');
    showToast('✅ Account created! Please verify your email.');
}

// Connect Wallet
async function connectWallet() {
    try {
        if (typeof window.ethereum !== 'undefined') {
            await window.ethereum.request({
                method: 'eth_requestAccounts'
            });
            showToast('✅ Wallet connected successfully!');
        } else {
            showToast('⚠️ Please install MetaMask to connect wallet.');
        }
    } catch (error) {
        showToast('❌ Wallet connection failed.');
    }
}

// Execute Trade
function executeTrade() {
    const amount = document.getElementById('tradeAmount').value;
    if (!amount || amount <= 0) {
        showToast('⚠️ Please enter a valid amount.');
        return;
    }
    showToast('✅ Trade executed! You bought ' + (amount * 0.408) + ' CVT tokens.');
}

// Calculate receive amount
// document.getElementById('tradeAmount') ? .addEventListener('input', (e) => {
//     const amount = e.target.value;
//     const rate = 0.408; // 1 USDT = 0.408 CVT
//     document.getElementById('receiveAmount').value = (amount * rate).toFixed(4);
// });

const tradeInput = document.getElementById('tradeAmount');
if (tradeInput) {
    tradeInput.addEventListener('input', (e) => {
        const amount = e.target.value;
        const rate = 0.408;
        document.getElementById('receiveAmount').value = (amount * rate).toFixed(4);
    });
}

// Close modal on outside click
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});