// =========================================================================
// 1. JS XỬ LÝ ĐĂNG KÝ (Kiểm tra ràng buộc dữ liệu đầu vào)
// =========================================================================
function dangky(){
    var name = document.getElementById("fullname").value.trim();
    var email = document.getElementById("email").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var pass = document.getElementById("password").value.trim();
    var rePass = document.getElementById("re-password").value.trim();
    var tb = document.getElementById("thongbao");

    // Các biểu thức chính quy (RegEx) để kiểm tra định dạng chuẩn
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
    var phoneRegex = /^0[0-9]{9}$/; 
    var nameRegex = /^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂưăạảấầẩẫậắằẳẵặẹẻẽềềểỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỨỨửữựỷỹ\s]{2,50}$/;

    // Bước 1: Kiểm tra xem có ô nào bị bỏ trống không
    if(name === "" || email === "" || phone === "" || pass === "" || rePass === ""){
        tb.style.color = "red";
        tb.innerHTML = "❌ Vui lòng điền đầy đủ tất cả thông tin!";
        return;
    }

    // Bước 2: Kiểm tra định dạng Họ và tên (Không chứa số hay ký tự đặc biệt)
    if(!nameRegex.test(name)){
        tb.style.color = "red";
        tb.innerHTML = "❌ Họ và tên không hợp lệ (Phải từ 2 ký tự và không chứa số)!";
        return;
    }

    // Bước 3: Kiểm tra định dạng Email chuẩn (Ví dụ: abc@gmail.com)
    if(!emailRegex.test(email)){
        tb.style.color = "red";
        tb.innerHTML = "❌ Định dạng Email không hợp lệ (Ví dụ: abc@gmail.com)!";
        return;
    }

    // Bước 4: Kiểm tra định dạng Số điện thoại (Phải bắt đầu bằng số 0 và đủ 10 số)
    if(!phoneRegex.test(phone)){
        tb.style.color = "red";
        tb.innerHTML = "❌ Số điện thoại phải bắt đầu bằng số 0 và có đúng 10 chữ số!";
        return;
    }

    // Bước 5: Kiểm tra độ an toàn của Mật khẩu (Ít nhất từ 6 ký tự trở lên)
    if(pass.length < 6){
        tb.style.color = "red";
        tb.innerHTML = "❌ Mật khẩu phải có độ dài từ 6 ký tự trở lên!";
        return;
    }

    // Bước 6: Kiểm tra xem mật khẩu nhập lại có khớp không
    if(pass !== rePass){
        tb.style.color = "red";
        tb.innerHTML = "❌ Mật khẩu nhập lại không trùng khớp!";
        return;
    }

    // Bước 7: Hoàn tất đăng ký thành công
    tb.style.color = "green";
    tb.innerHTML = "✅ Bạn đã đăng ký thành công!<br>Đang tự động chuyển hướng đăng nhập ...";

    // Chuyển hướng sang trang đăng nhập sau 2.5 giây
    setTimeout(function(){
        window.location.href = "đangnhap.html";
    }, 2500);
}


// =========================================================================
// 2. JS XỬ LÝ KÉO THẢ (DRAG & DROP) NÚT QUAY LẠI
// =========================================================================
const dragBtn = document.getElementById("draggable-back-btn");
let isDragging = false;
let hasMoved = false; 
let offsetX, offsetY;

function startDrag(e) {
    isDragging = true;
    hasMoved = false;
    dragBtn.style.transition = "none"; 

    const clientX = e.type === "touchstart" ? e.touches[0].clientX : e.clientX;
    const clientY = e.type === "touchstart" ? e.touches[0].clientY : e.clientY;

    offsetX = clientX - dragBtn.getBoundingClientRect().left;
    offsetY = clientY - dragBtn.getBoundingClientRect().top;

    document.addEventListener("mousemove", drag);
    document.addEventListener("touchmove", drag, { passive: false });
    document.addEventListener("mouseup", stopDrag);
    document.addEventListener("touchend", stopDrag);
}

function drag(e) {
    if (!isDragging) return;
    hasMoved = true;
    if (e.cancelable) e.preventDefault(); 

    const clientX = e.type === "touchmove" ? e.touches[0].clientX : e.clientX;
    const clientY = e.type === "touchmove" ? e.touches[0].clientY : e.clientY;

    let left = clientX - offsetX;
    let top = clientY - offsetY;

    const maxLeft = window.innerWidth - dragBtn.offsetWidth - 10;
    const maxTop = window.innerHeight - dragBtn.offsetHeight - 10;

    left = Math.max(10, Math.min(left, maxLeft));
    top = Math.max(10, Math.min(top, maxTop));

    dragBtn.style.left = left + "px";
    dragBtn.style.top = top + "px";
    dragBtn.style.right = "auto"; 
    dragBtn.style.bottom = "auto"; 
}

function stopDrag() {
    isDragging = false;
    document.removeEventListener("mousemove", drag);
    document.removeEventListener("touchmove", drag);
    document.removeEventListener("mouseup", stopDrag);
    document.removeEventListener("touchend", stopDrag);
}

function goToHome(e) {
    if (hasMoved) return; 
    window.location.href = 'trangchu.html';
}

// Lắng nghe sự kiện click/chạm tay để kích hoạt chức năng kéo thả
if (dragBtn) {
    dragBtn.addEventListener("mousedown", startDrag);
    dragBtn.addEventListener("touchstart", startDrag, { passive: true });
}// JavaScript Document