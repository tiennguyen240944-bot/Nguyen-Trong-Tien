// 1. Hiện thông báo tên và giá khi bấm nút giỏ hàng ở từng sản phẩm
const cartButtons = document.querySelectorAll('.cart-btn');

cartButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
        const card = btn.closest('.product-card');
        const name = card.querySelector('.product-name').innerText;
        const price = card.querySelector('.price').innerText;
        alert('Đã thêm "' + name + '" (' + price + ') vào giỏ hàng!');
    });
});

// 2. Lọc sản phẩm trực tiếp khi gõ chữ vào ô Search..
const searchInput = document.getElementById('searchInput');
const cards = document.querySelectorAll('.product-card');

searchInput.addEventListener('input', function() {
    const keyword = searchInput.value.toLowerCase();

    cards.forEach(function(card) {
        const name = card.querySelector('.product-name').innerText.toLowerCase();
        if (name.includes(keyword)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});