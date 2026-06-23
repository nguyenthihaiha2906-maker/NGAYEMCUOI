/* --- HÀM CUỘN MƯỢT MÀ XUỐNG KHỐI ĐẶT LỊCH --- */
function cuonDenDatHen() {
    const vungNhanEmail = document.getElementById('email-box');
    if (vungNhanEmail) {
        vungNhanEmail.scrollIntoView({ behavior: 'smooth' });
    }
}

/* --- KIỂM TRA DỮ LIỆU ĐẦU VÀO FORM TƯ VẤN (VALIDATION) --- */
document.addEventListener('DOMContentLoaded', function() {
    const formTuVan = document.getElementById('tu-van-form');
    const inputEmail = document.getElementById('consultation-email');

    if (formTuVan && inputEmail) {
        formTuVan.addEventListener('submit', function(event) {
            // Ngăn chặn hành vi tải lại trang mặc định của form
            event.preventDefault(); 
            
            const giáTrịEmail = inputEmail.value.trim();

            // 1. Kiểm tra bỏ trống dữ liệu
            if (giáTrịEmail === '') {
                alert('⚠️ Vui lòng nhập địa chỉ Email của Nàng để nhận thông tin tư vấn từ Luxury Bride!');
                inputEmail.focus();
                return;
            }

            // 2. Kiểm tra đúng định dạng Email bằng biểu thức Regex chuẩn
            const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (!emailRegex.test(giáTrịEmail)) {
                alert('⚠️ Định dạng Email không hợp lệ! Vui lòng kiểm tra lại cấu trúc (Ví dụ: tuvan.bride@gmail.com).');
                inputEmail.focus();
                return;
            }

            // --- Khi tất cả dữ liệu hợp lệ ---
            alert('🎉 Cảm ơn Nàng đã gửi thông tin! Chuyên viên Luxury Bride đã tiếp nhận Email thành công và sẽ liên hệ tư vấn trong thời gian sớm nhất.');
            formTuVan.reset(); // Xóa sạch dữ liệu trên khung nhập sau khi gửi thành công
        });
    }
});// JavaScript Document