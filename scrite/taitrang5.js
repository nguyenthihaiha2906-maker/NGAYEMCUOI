/* --- CÀI ĐẶT CHUNG --- */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

html {
    scroll-behavior: smooth;
}

body {
    background: #fdfcf9; /* Màu nền kem ngọc trai dịu mắt */
    color: #3a332a;
}

/* --- BANNER CHÍNH KHỔNG LỒ --- */
header {
    height: 100vh;
    position: relative;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    color: white;
}

.header-bg {
    position: absolute;
    top: 0; left: 0; width: 100%; height: 100%;
    background: linear-gradient(rgba(28, 25, 22, 0.45), rgba(28, 25, 22, 0.8)),
                url("../image/75cb4b4e846edff7b88b39bb52fdb47e.jpg") center/cover no-repeat; /* Đã sửa đường dẫn tương đối từ file CSS */
    z-index: 1;
    animation: slowZoom 20s infinite alternate;
}

@keyframes slowZoom {
    from { transform: scale(1); }
    to { transform: scale(1.08); }
}

.banner {
    position: relative;
    z-index: 2;
    max-width: 800px;
    padding: 0 20px;
}

.banner h1 {
    font-size: 72px;
    font-weight: 300;
    letter-spacing: 6px;
    text-transform: uppercase;
    color: #f7e7ce;
    text-shadow: 0 4px 20px rgba(0,0,0,0.6);
    margin-bottom: 10px;
}

.banner p {
    font-size: 22px;
    margin-bottom: 40px;
    font-weight: 300;
    letter-spacing: 3px;
    color: #f8f9fa;
}

/* Nút bấm thiết kế đổ bóng lơ lửng */
.btn {
    display: inline-block;
    padding: 16px 45px;
    background: linear-gradient(135deg, #d4af37, #b58f2d);
    color: white;
    text-decoration: none;
    border-radius: 50px;
    font-weight: bold;
    font-size: 14px;
    text-transform: uppercase;
    letter-spacing: 2px;
    box-shadow: 0 8px 25px rgba(181, 143, 45, 0.35);
    transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
}

.btn:hover {
    transform: translateY(-4px);
    box-shadow: 0 15px 30px rgba(181, 143, 45, 0.5);
    background: linear-gradient(135deg, #e5ba73, #c8a46b);
}

/* --- KHỐI GIỚI THIỆU ĐỐI XỨNG --- */
.about {
    padding: 100px 8%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 80px;
    background: white;
}

.about-img-wrapper {
    position: relative;
    width: 100%;
    max-width: 450px;
    height: 550px;
    margin: 0 auto;
}

.about img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 24px;
    box-shadow: 0 20px 40px rgba(28, 25, 22, 0.08);
    border: 1px solid rgba(200, 164, 107, 0.2);
    position: relative;
    z-index: 2;
}

/* Khung trang trí viền vàng phía sau */
.about-img-wrapper::before {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    border: 2px solid #e5ba73;
    top: 20px;
    left: 20px;
    border-radius: 24px;
    z-index: 1;
    opacity: 0.5;
}

.about-text h2 {
    font-size: 38px;
    color: #1a160e;
    margin-bottom: 25px;
    font-weight: 400;
    letter-spacing: 1px;
    position: relative;
    padding-bottom: 15px;
}

.about-text h2::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 60px;
    height: 2px;
    background: #c8a46b;
}

.about-text p {
    line-height: 1.9;
    color: #61584c;
    font-size: 16.5px;
    margin-bottom: 20px;
    text-align: justify;
}

/* --- DỊCH VỤ / ƯU ĐIỂM HOÀNG GIA --- */
.service {
    background: #fdfbf7;
    padding: 100px 8%;
}

.service h2 {
    text-align: center;
    color: #1a160e;
    margin-bottom: 60px;
    font-size: 38px;
    font-weight: 400;
    letter-spacing: 1px;
}

.boxes {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 40px;
}

.box {
    background: white;
    padding: 50px 35px;
    border-radius: 20px;
    text-align: center;
    box-shadow: 0 10px 30px rgba(28, 25, 22, 0.03);
    border: 1px solid rgba(200, 164, 107, 0.12);
    transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
}

.box:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(200, 164, 107, 0.18);
    border-color: #c8a46b;
}

.box-icon {
    font-size: 36px;
    margin-bottom: 20px;
    display: inline-block;
}

.box h3 {
    margin-bottom: 15px;
    font-size: 20px;
    color: #1a160e;
    font-weight: 600;
    letter-spacing: 0.5px;
}

.box p {
    color: #6b6255;
    line-height: 1.7;
    font-size: 15px;
}

/* --- KHU VỰC ĐIỀU HƯỚNG LIÊN KẾT PHÍA CUỐI TRANG --- */
.navigation-hub {
    background: #ffffff;
    padding: 60px 20px;
    text-align: center;
    border-top: 1px solid rgba(200, 164, 107, 0.15);
}

.navigation-hub p {
    font-size: 14px;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: #8c8273;
    margin-bottom: 20px;
}

.hub-links {
    display: flex;
    justify-content: center;
    gap: 30px;
    flex-wrap: wrap;
}

.hub-links a {
    text-decoration: none;
    color: #1a160e;
    font-weight: 600;
    font-size: 15px;
    letter-spacing: 1px;
    text-transform: uppercase;
    padding: 10px 25px;
    border: 1px solid rgba(200, 164, 107, 0.4);
    border-radius: 40px;
    transition: all 0.3s ease;
}

.hub-links a:hover {
    background: #1a160e;
    color: #f7e7ce;
    border-color: #1a160e;
    transform: translateY(-2px);
}

/* --- FOOTER TỐI GIẢN CAO CẤP --- */
footer {
    background: #16130d;
    color: #a39b8f;
    text-align: center;
    padding: 50px 20px;
    font-size: 14px;
    border-top: 3px solid #c8a46b;
    letter-spacing: 0.5px;
}

footer p {
    margin: 10px 0;
}

footer .footer-brand {
    color: #f7e7ce;
    font-size: 18px;
    font-weight: bold;
    letter-spacing: 2px;
    margin-bottom: 15px;
    text-transform: uppercase;
}

/* Responsive cho di động */
@media (max-width: 968px) {
    .about { grid-template-columns: 1fr; gap: 50px; text-align: center; }
    .about-text h2::after { left: 50%; transform: translateX(-50%); }
    .about-img-wrapper::before { display: none; }
    .banner h1 { font-size: 45px; }
    .banner p { font-size: 18px; }
}