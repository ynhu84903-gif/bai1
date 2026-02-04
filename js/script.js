// --- Dữ liệu Bài 1 ---
const products = [
    { name: "Laptop Dell XPS", price: "25.000.000đ" },
    { name: "iPhone 15 Pro", price: "28.000.000đ" },
    { name: "Bàn phím cơ AKKO", price: "1.500.000đ" },
    { name: "Chuột Logitech G502", price: "1.200.000đ" },
    { name: "Màn hình LG 27 inch", price: "5.500.000đ" }
];

function renderProducts(data) {
    const container = document.getElementById('product-list');
    const errorMsg = document.getElementById('error-msg');
    container.innerHTML = '';
    
    if (data.length === 0) {
        errorMsg.textContent = "Không tìm thấy sản phẩm nào!";
        return;
    }
    errorMsg.textContent = "";
    data.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `<h4>${p.name}</h4><p>${p.price}</p>`;
        container.appendChild(card);
    });
}

function handleSearch() {
    const val = document.getElementById('search-input').value.toLowerCase().trim();
    // Tối ưu: Lọc mảng gốc để tránh lỗi hiển thị
    const filtered = products.filter(p => p.name.toLowerCase().includes(val));
    renderProducts(filtered);
}

// --- Logic Bài 2 ---
function handleRegister(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const pass = document.getElementById('password').value;
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!emailRegex.test(email)) return alert("Email sai định dạng!");
    if (!passRegex.test(pass)) return alert("Mật khẩu cần ít nhất 8 ký tự, gồm chữ hoa, thường và số!");

    localStorage.setItem('userData', JSON.stringify({ email, pass }));
    alert("Đăng ký thành công và đã lưu vào LocalStorage!");
}

// --- Logic Bài 3 ---
function startTimer(duration) {
    let timer = duration, minutes, seconds;
    const display = document.getElementById('timer-display');
    
    const countdown = setInterval(() => {
        minutes = parseInt(timer / 60, 10);
        seconds = parseInt(timer % 60, 10);

        display.textContent = `${minutes < 10 ? "0" + minutes : minutes}:${seconds < 10 ? "0" + seconds : seconds}`;

        if (timer < 60) display.classList.add('warning');

        if (--timer < 0) {
            clearInterval(countdown); // Tránh memory leak
            alert("Hết giờ làm bài!");
        }
    }, 1000);
}