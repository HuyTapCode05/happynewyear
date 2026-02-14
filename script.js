// Key để lưu trữ trạng thái đã bóc lì xì
const STORAGE_KEY = 'lixi_opened';
const STORAGE_TIMESTAMP_KEY = 'lixi_timestamp';

// Các mức lì xì có thể nhận được
const LIXI_AMOUNTS = [
    { amount: 10000, message: 'Chúc bạn năm mới an khang, thịnh vượng!' },
    { amount: 20000, message: 'Chúc bạn năm mới vạn sự như ý!' },
    { amount: 50000, message: 'Chúc bạn năm mới phát tài, phát lộc!' },
    { amount: 100000, message: 'Chúc bạn năm mới thành công rực rỡ!' },
    { amount: 20000, message: 'Chúc bạn năm mới may mắn, hạnh phúc!' },
    { amount: 50000, message: 'Chúc bạn năm mới thịnh vượng, phát đạt!' },
];

// Elements
const envelope = document.getElementById('envelope');
const envelopeWrapper = document.getElementById('envelopeWrapper');
const resultWrapper = document.getElementById('resultWrapper');
const messageWrapper = document.getElementById('messageWrapper');
const choicesWrapper = document.getElementById('choicesWrapper');
const choicesGrid = document.getElementById('choicesGrid');
const resultAmount = document.getElementById('resultAmount');
const resultMessage = document.getElementById('resultMessage');
const messageText = document.getElementById('messageText');
const shareBtn = document.getElementById('shareBtn');

// Kiểm tra xem thiết bị đã bóc lì xì chưa
function hasOpenedLixi() {
    return localStorage.getItem(STORAGE_KEY) === 'true';
}

// Lưu trạng thái đã bóc lì xì
function markAsOpened() {
    localStorage.setItem(STORAGE_KEY, 'true');
    localStorage.setItem(STORAGE_TIMESTAMP_KEY, new Date().toISOString());
}

// Lấy thông tin lì xì đã nhận (nếu đã bóc)
function getOpenedLixiInfo() {
    const amount = localStorage.getItem('lixi_amount');
    const message = localStorage.getItem('lixi_message');
    return { amount, message };
}

// Lưu thông tin lì xì đã nhận
function saveLixiInfo(amount, message) {
    localStorage.setItem('lixi_amount', amount);
    localStorage.setItem('lixi_message', message);
}

// Tạo hiệu ứng confetti
function createConfetti() {
    const colors = ['#ffd700', '#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = (Math.random() * 10 + 5) + 'px';
            confetti.style.height = confetti.style.width;
            confetti.style.animationDelay = Math.random() * 3 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }, i * 50);
    }
}

// Format số tiền
function formatAmount(amount) {
    return new Intl.NumberFormat('vi-VN').format(amount) + ' VNĐ';
}

// Tạo 3 lựa chọn ngẫu nhiên
function generateThreeChoices() {
    // Tạo bản sao của mảng và xáo trộn
    const shuffled = [...LIXI_AMOUNTS].sort(() => Math.random() - 0.5);
    // Lấy 3 phần tử đầu tiên
    return shuffled.slice(0, 3);
}

// Hiển thị 3 lựa chọn
function showChoices() {
    const choices = generateThreeChoices();
    choicesGrid.innerHTML = '';
    
    choices.forEach((lixi, index) => {
        const choiceCard = document.createElement('div');
        choiceCard.className = 'choice-card';
        choiceCard.dataset.amount = lixi.amount;
        choiceCard.dataset.message = lixi.message;
        choiceCard.style.animationDelay = `${(index + 1) * 0.1}s`;
        choiceCard.innerHTML = `
            <div class="choice-icon">🧧</div>
            <div class="choice-question">?</div>
        `;
        
        choiceCard.addEventListener('click', () => selectChoice(choiceCard, lixi));
        choicesGrid.appendChild(choiceCard);
    });
}

// Chọn một lựa chọn
function selectChoice(card, lixi) {
    // Disable tất cả các card
    const allCards = document.querySelectorAll('.choice-card');
    allCards.forEach(c => {
        c.style.pointerEvents = 'none';
        c.classList.remove('selected');
        // Làm mờ các card không được chọn
        if (c !== card) {
            c.style.opacity = '0.3';
            c.style.filter = 'grayscale(100%)';
        }
    });
    
    // Đánh dấu card được chọn và hiển thị số tiền
    card.classList.add('selected');
    card.style.opacity = '1';
    card.style.filter = 'none';
    card.style.zIndex = '100';
    
    const questionEl = card.querySelector('.choice-question');
    if (questionEl) {
        questionEl.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => {
            questionEl.style.display = 'none';
        }, 300);
    }
    
    // Tạo element hiển thị số tiền
    const amountEl = document.createElement('div');
    amountEl.className = 'choice-amount';
    amountEl.textContent = formatAmount(lixi.amount);
    amountEl.style.opacity = '0';
    amountEl.style.animation = 'amountReveal 0.8s ease forwards';
    card.appendChild(amountEl);
    
    // Tạo hiệu ứng confetti
    setTimeout(() => {
        createConfetti();
    }, 200);
    
    // Lưu thông tin
    saveLixiInfo(lixi.amount, lixi.message);
    markAsOpened();
    
    // Hiển thị kết quả sau 2 giây để người dùng thấy số tiền rõ ràng
    setTimeout(() => {
        choicesWrapper.style.display = 'none';
        showResult(lixi.amount, lixi.message);
    }, 2000);
}

// Bóc lì xì
function openLixi() {
    // Kiểm tra xem đã bóc chưa
    if (hasOpenedLixi()) {
        showMessage('Bạn đã bóc lì xì rồi! Mỗi thiết bị chỉ được bóc một lần.');
        
        // Hiển thị kết quả đã nhận trước đó
        const savedInfo = getOpenedLixiInfo();
        if (savedInfo.amount && savedInfo.message) {
            setTimeout(() => {
                showResult(parseInt(savedInfo.amount), savedInfo.message);
            }, 2000);
        }
        return;
    }

    // Thêm class để mở phong bì (xoay)
    envelope.classList.add('opening');
    
    // Hiển thị 3 lựa chọn sau khi phong bì xoay xong
    setTimeout(() => {
        envelopeWrapper.style.display = 'none';
        showChoices();
        choicesWrapper.style.display = 'block';
    }, 600);
}

// Hiển thị kết quả
function showResult(amount, message) {
    resultAmount.textContent = formatAmount(amount);
    resultMessage.textContent = message;
    resultWrapper.style.display = 'block';
}

// Hiển thị thông báo
function showMessage(text) {
    messageText.textContent = text;
    messageWrapper.style.display = 'block';
    envelopeWrapper.style.display = 'none';
}

// Chia sẻ
shareBtn.addEventListener('click', () => {
    const text = `Tôi vừa bóc lì xì và nhận được ${resultAmount.textContent}! ${resultMessage.textContent}`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Bóc Lì Xì - Chúc Mừng Năm Mới',
            text: text,
            url: window.location.href
        }).catch(err => {
            console.log('Error sharing:', err);
            copyToClipboard(text);
        });
    } else {
        copyToClipboard(text);
    }
});

// Copy vào clipboard
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            alert('Đã sao chép vào clipboard!');
        });
    } else {
        // Fallback cho trình duyệt cũ
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        alert('Đã sao chép vào clipboard!');
    }
}

// Event listener cho phong bì
envelope.addEventListener('click', openLixi);

// Kiểm tra khi trang load
window.addEventListener('load', () => {
    if (hasOpenedLixi()) {
        const savedInfo = getOpenedLixiInfo();
        if (savedInfo.amount && savedInfo.message) {
            // Đã bóc rồi, hiển thị kết quả ngay
            envelopeWrapper.style.display = 'none';
            showResult(parseInt(savedInfo.amount), savedInfo.message);
        } else {
            // Đã bóc nhưng không có thông tin, hiển thị thông báo
            showMessage('Bạn đã bóc lì xì rồi! Mỗi thiết bị chỉ được bóc một lần.');
        }
    }
});

