/* =========================================================
   JAVASCRIPT: HIỂN THỊ DÒNG THÔNG BÁO LỖI TRỰC TIẾP TRÊN FORM
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
    const appointmentForm = document.getElementById('appointmentForm');
    
    // Tự động khóa các ngày trong quá khứ ở lịch chọn
    const dateInput = document.getElementById('appointmentDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }
    
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Chặn tải lại trang

            // Lấy các phần tử và giá trị đầu vào
            const fullnameEl = document.getElementById('fullname');
            const emailEl = document.getElementById('email');
            const phoneEl = document.getElementById('phone');
            const dateEl = document.getElementById('appointmentDate');
            const messageEl = document.getElementById('message');

            // Biến kiểm tra tổng thể xem form có hợp lệ hay không
            let isValid = true;

            // --- HÀM TRỢ GIÚP HIỂN THỊ LỖI ---
            function showError(inputElement, errorSpanId, message) {
                const errorSpan = document.getElementById(errorSpanId);
                errorSpan.innerText = message;
                inputElement.parentElement.classList.add('invalid-input');
                isValid = false;
            }

            // --- HÀM TRỢ GIÚP XÓA LỖI TRƯỚC ĐÓ ---
            function clearError(inputElement, errorSpanId) {
                const errorSpan = document.getElementById(errorSpanId);
                errorSpan.innerText = "";
                inputElement.parentElement.classList.remove('invalid-input');
            }

            // Làm sạch toàn bộ các thông báo lỗi cũ trước khi kiểm tra lại
            clearError(fullnameEl, 'nameError');
            clearError(emailEl, 'emailError');
            clearError(phoneEl, 'phoneError');
            clearError(dateEl, 'dateError');
            clearError(messageEl, 'messageError');

            // 1. KIỂM TRA HỌ TÊN
            const fullname = fullnameEl.value.trim();
            const nameRegex = /^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂưăạảấầẩẫậắằẳẵặẹẻẽềềểỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪễệỉịọỏốồổỗộớờởỡợụủứừỬỮỰỲÝỴÝỷỹỵ\s]+$/;
            if (fullname === "") {
                showError(fullnameEl, 'nameError', "Nàng thơ ơi, vui lòng nhập đầy đủ Họ và tên nhé!");
            } else if (!nameRegex.test(fullname)) {
                showError(fullnameEl, 'nameError', "Họ và tên không hợp lệ (vui lòng không điền số/ký tự đặc biệt).");
            }

            // 2. KIỂM TRA EMAIL
            const email = emailEl.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email === "") {
                showError(emailEl, 'emailError', "Vui lòng nhập địa chỉ Email của nàng.");
            } else if (!emailRegex.test(email)) {
                showError(emailEl, 'emailError', "Định dạng Email chưa chính xác (Ví dụ: tên_cua_ban@gmail.com).");
            }

            // 3. KIỂM TRA SỐ ĐIỆN THOẠI
            const phone = phoneEl.value.trim();
            const phoneRegex = /^(0[3|5|7|8|9])+([0-9]{8})$/;
            if (phone === "") {
                showError(phoneEl, 'phoneError', "Nàng vui lòng để lại số điện thoại để tiệm liên hệ nhé.");
            } else if (!phoneRegex.test(phone)) {
                showError(phoneEl, 'phoneError', "Số điện thoại phải gồm 10 chữ số (bắt đầu bằng 03, 05, 07, 08, 09).");
            }

            // 4. KIỂM TRA NGÀY HẸN
            const appointmentDate = dateEl.value;
            if (appointmentDate === "") {
                showError(dateEl, 'dateError', "Nàng thơ vui lòng chọn ngày đến hẹn thử váy cưới.");
            } else {
                const selectedDate = new Date(appointmentDate);
                const todayDate = new Date();
                todayDate.setHours(0,0,0,0);
                if (selectedDate < todayDate) {
                    showError(dateEl, 'dateError', "Ngày đặt lịch không hợp lệ! Vui lòng không chọn ngày quá khứ.");
                }
            }

            // 5. KIỂM TRA NỘI DUNG LỜI NHẮN
            const message = messageEl.value.trim();
            if (message === "") {
                showError(messageEl, 'messageError', "Hãy để lại lời nhắn (chiều cao, cân nặng hoặc kiểu dáng nàng thích) nha.");
            }

            // --- NẾU TẤT CẢ ĐỀU HỢP LỆ ---
            if (isValid) {
                const finalDate = new Date(appointmentDate).toLocaleDateString('vi-VN');
                alert(`✨ Gửi yêu cầu thành công! ✨\nChúc mừng nàng thơ ${fullname}.\nLuxury Bride đã ghi nhận lịch hẹn vào ngày ${finalDate}.`);
                appointmentForm.reset(); // Xóa trắng form dữ liệu sau khi thành công
            }
        });
    }
});