// 1. Hiện thông báo khi bấm nút ADD TO CART
const addButtons = document.querySelectorAll('.product-card .btn-red');

addButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        const card = button.closest('.product-card');
        const productName = card.querySelector('.product-name').innerText;
        alert('Đã thêm sản phẩm "' + productName + '" vào giỏ hàng!');
    });
});

// 2. Đổi chữ in đậm khi bấm chọn menu (All, Clothings, Bags...)
const menuItems = document.querySelectorAll('.menu li');

menuItems.forEach(function(item) {
    item.addEventListener('click', function() {
        document.querySelector('.menu li.active').classList.remove('active');
        item.classList.add('active');
    });
});

// 3. Hiện thông báo khi bấm nút VIEW ALL bên ảnh bìa phải
const viewAllBtn = document.querySelector('.right-banner .btn-red');

viewAllBtn.addEventListener('click', function() {
    alert('Đang xem tất cả sản phẩm dành cho nữ!');
});