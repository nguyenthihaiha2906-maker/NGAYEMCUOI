package com.luxurybride.controller;

import com.luxurybride.dto.AuthRequest;
import com.luxurybride.dto.AuthResponse;
import com.luxurybride.dto.MessageResponse;
import com.luxurybride.model.User;
import com.luxurybride.repository.UserRepository;
import com.luxurybride.security.JwtUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.regex.Pattern;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // Cho phép Frontend gọi API không bị lỗi CORS
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtils jwtUtils;

    // Tiêu chuẩn Regex kiểm tra định dạng Email chuẩn quốc tế trong Backend
    private static final Pattern EMAIL_REGEX = 
        Pattern.compile("^[A-Za-z0-9+_.-]+@(.+)$");

    @PostMapping("/auth")
    public ResponseEntity<?> authenticateUser(@RequestBody AuthRequest request) {
        try {
            // 1. Kiểm tra dữ liệu đầu vào (Validation chống hack dữ liệu rỗng)
            if (request == null || request.getEmail() == null || request.getPassword() == null) {
                return ResponseEntity.badRequest()
                        .body(new MessageResponse("❌ Dữ liệu yêu cầu không hợp lệ!"));
            }

            String email = request.getEmail().trim();
            String password = request.getPassword();

            // 2. Kiểm tra ô trống
            if (email.isEmpty() || password.isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(new MessageResponse("❌ Email và mật khẩu không được để trống!"));
            }

            // 3. Kiểm tra định dạng Email ở phía Server để đảm bảo uy tín
            if (!EMAIL_REGEX.matcher(email).matches()) {
                return ResponseEntity.badRequest()
                        .body(new MessageResponse("❌ Định dạng định dạng Email không hợp lệ!"));
            }

            // 4. Tìm kiếm tài khoản từ trang Đăng Ký (Database)
            Optional<User> userOptional = userRepository.findByEmail(email);

            // Nghiêm ngặt: Nếu không tồn tại tài khoản thì CHẶN LUÔN, không tự tạo mới
            if (userOptional.isEmpty()) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(new MessageResponse("❌ Tài khoản này chưa tồn tại trên hệ thống! Vui lòng quay lại trang Đăng ký."));
            }

            User user = userOptional.get();

            // 5. Kiểm tra tính chính xác của mật khẩu đã băm (Bảo mật Bcrypt)
            if (!passwordEncoder.matches(password, user.getPassword())) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(new MessageResponse("❌ Sai mật khẩu rồi bạn ơi! Vui lòng kiểm tra lại."));
            }

            // 6. Tạo mã Token bảo mật và trả lời về cho trình duyệt
            String token = jwtUtils.generateToken(user.getEmail());
            String message = "✅ Đăng nhập thành công! Chào mừng " + user.getUsername() + " quay trở lại.";

            return ResponseEntity.ok(new AuthResponse(token, user.getUsername(), message));

        } catch (Exception e) {
            // Bắt lỗi hệ thống từ xa (Tránh để lộ thông tin nhạy cảm của server và giúp web không bị sập)
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new MessageResponse("❌ Có lỗi hệ thống xảy ra: " + e.getMessage()));
        }
    }
}
// SỬA LẠI: Regex kiểm tra Email chuẩn (Bắt buộc phải có dấu chấm và đuôi tên miền từ 2-6 ký tự như .com, .vn)
private static final Pattern EMAIL_REGEX = 
    Pattern.compile("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,6}$");

// BỔ SUNG THÊM: Regex kiểm tra Số điện thoại (Phải bắt đầu bằng số 0 và theo sau là đúng 9 chữ số)
private static final Pattern PHONE_REGEX = 
    Pattern.compile("^0[0-9]{9}$");