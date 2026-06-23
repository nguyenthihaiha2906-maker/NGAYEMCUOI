/* --- BIẾN TOÀN CỤC --- */
let sanPhamDangChon = "";
let isDragging = false; 

/* --- HÀM XỬ LÝ POP-UP MUA HÀNG --- */
function moXacNhan(tenSanPham) {
    sanPhamDangChon = tenSanPham;
    document.getElementById('modal-text').innerText = `Nàng có muốn mua sản phẩm "${tenSanPham}" này không?`;
    document.getElementById('buy-modal').style.display = 'flex';
}

function dongXacNhan() {
    document.getElementById('buy-modal').style.display = 'none';
}

function xacNhanMua() {
    document.getElementById('buy-modal').style.display = 'none';
    alert(`🎉 Chúc mừng Nàng! Đã đặt hàng thành công sản phẩm: ${sanPhamDangChon}. Luxury Bride sẽ liên hệ xác nhận trong ít phút.`);
}

/* --- HÀM ĐÓNG / MỞ KHUNG CHAT --- */
function toggleChat() {
    if (isDragging) return; 
    const chatBody = document.getElementById('chat-body');
    const toggleBtn = document.getElementById('chat-toggle-btn');
    if (chatBody.style.display === 'none') {
        chatBody.style.display = 'flex';
        toggleBtn.innerText = '−';
    } else {
        chatBody.style.display = 'none';
        toggleBtn.innerText = '+';
    }
}

/* --- HÀM GỬI TIN NHẮN CHAT (CÓ KIỂM TRA ĐẦU VÀO) --- */
function sendMessage() {
    const input = document.getElementById('user-input');
    const messageText = input.value.trim();

    // 1. Kiểm tra bỏ trống
    if (messageText === '') {
        alert("⚠️ Vui lòng nhập nội dung tin nhắn, không được bỏ trống thông tin!");
        input.focus();
        return;
    }

    // 2. Định nghĩa mẫu kiểm tra định dạng dữ liệu (Regex)
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
    const phoneRegex = /(?:\+84|0)[35789]\d{8}\b/; // Chuẩn số điện thoại VN

    const containsAtSign = messageText.includes('@');
    const containsNumbersOnly = /^\d+$/.test(messageText);

    // Kiểm tra định dạng nếu nghi vấn là Email
    if (containsAtSign && !emailRegex.test(messageText)) {
        alert("⚠️ Định dạng Email không hợp lệ! Vui lòng kiểm tra lại (Ví dụ: luxury@gmail.com).");
        input.focus();
        return;
    }

    // Kiểm tra định dạng nếu nghi vấn là Số điện thoại
    if (containsNumbersOnly && !phoneRegex.test(messageText)) {
        alert("⚠️ Số điện thoại không hợp lệ! Vui lòng nhập đúng số điện thoại di động Việt Nam (9 - 11 chữ số).");
        input.focus();
        return;
    }

    // --- Thực hiện gửi tin nhắn khi mọi dữ liệu đã hợp lệ ---
    const chatBox = document.getElementById('chat-box');
    const userMsg = document.createElement('div');
    userMsg.className = 'msg user';
    userMsg.innerText = messageText;
    chatBox.appendChild(userMsg);

    input.value = '';
    chatBox.scrollTop = chatBox.scrollHeight;

    // Bot trả lời tự động sau 1 giây
    setTimeout(() => {
        const botMsg = document.createElement('div');
        botMsg.className = 'msg bot';
        botMsg.innerText = "Yêu cầu của Nàng đã được tiếp nhận. Chuyên viên tư vấn riêng sẽ nhắn tin qua Số điện thoại/Zalo hỗ trợ Nàng lựa chọn mẫu váy hoàn hảo nhất lập tức ạ! ✨";
        chatBox.appendChild(botMsg);
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 1000);
}

function handleKeyPress(e) {
    if (e.key === 'Enter') sendMessage();
}

/* --- THUẬT TOÁN KÉO THẢ DI CHUYỂN KHUNG CHAT --- */
const chatContainer = document.getElementById('chat-container');
const dragHandle = document.getElementById('chat-drag-handle');
let startX, startY, initialLeft, initialTop;

// Lắng nghe sự kiện bắt đầu kéo chuột
if (dragHandle) {
    dragHandle.addEventListener('mousedown', (e) => {
        if (e.target.id === 'chat-toggle-btn') return;
        isDragging = false;
        startX = e.clientX;
        startY = e.clientY;
        const rect = chatContainer.getBoundingClientRect();
        initialLeft = rect.left;
        initialTop = rect.top;
        chatContainer.style.bottom = 'auto';
        chatContainer.style.right = 'auto';
        chatContainer.style.left = initialLeft + 'px';
        chatContainer.style.top = initialTop + 'px';
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    });
}

function onMouseMove(e) {
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) isDragging = true;
    if (isDragging) {
        chatContainer.style.left = (initialLeft + dx) + 'px';
        chatContainer.style.top = (initialTop + dy) + 'px';
    }
}

function onMouseUp() {
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseup', onMouseUp);
    setTimeout(() => { isDragging = false; }, 40);
}