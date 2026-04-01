// Quantity
let quantity = 1;
const qtyValue = document.getElementById('qty-value');
const qtyMinus = document.getElementById('qty-minus');
const qtyPlus = document.getElementById('qty-plus');

qtyMinus.addEventListener('click', () => {
    if (quantity > 1) quantity--;
    qtyValue.textContent = quantity;
});

qtyPlus.addEventListener('click', () => {
    quantity++;
    qtyValue.textContent = quantity;
});

// Thumbnail switching
const mainImage = document.getElementById('main-image');
const thumbs = document.querySelectorAll('.thumb');
let currentIndex = 0;

const fullImages = [
    "./images/image-product-1.jpg",
    "./images/image-product-2.jpg",
    "./images/image-product-3.jpg",
    "./images/image-product-4.jpg"
];

thumbs.forEach((thumb, index) => {
    thumb.addEventListener('click', () => {
        thumbs.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        mainImage.src = fullImages[index];
        currentIndex = index;
    });
});

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxThumbsContainer = document.getElementById('lightbox-thumbnails');

document.getElementById('main-image-container').addEventListener('click', () => {
    lightbox.style.display = 'flex';
    lightboxImage.src = mainImage.src;

    lightboxThumbsContainer.innerHTML = '';
    thumbs.forEach((thumb, i) => {
        const div = document.createElement('div');
        div.className = `lightbox-thumb ${i === currentIndex ? 'active' : ''}`;
        div.innerHTML = `<img src="${thumb.querySelector('img').src}">`;
        div.addEventListener('click', () => {
            lightboxImage.src = fullImages[i];
            currentIndex = i;
            document.querySelectorAll('.lightbox-thumb').forEach((el, idx) => {
                el.classList.toggle('active', idx === i);
            });
        });
        lightboxThumbsContainer.appendChild(div);
    });
});

document.getElementById('close-lightbox').addEventListener('click', () => {
    lightbox.style.display = 'none';
});

// Cart
let cart = [];
const product = {
    id: 1,
    name: "Fall Limited Edition Sneakers",
    price: 125,
    image: "./images/image-product-1-thumbnail.jpg"
};

function updateCartCount() {
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelector('.cart-count') ? document.querySelector('.cart-count').remove() : null;
    
    const count = document.createElement('span');
    count.className = 'cart-count';
    count.style.cssText = 'position:absolute; top:-6px; right:-6px; background:#f97316; color:white; font-size:12px; font-weight:700; min-width:18px; height:18px; border-radius:50%; display:flex; align-items:center; justify-content:center; padding:0 5px;';
    count.textContent = total;
    document.getElementById('cart-icon').appendChild(count);
}

function renderCart() {
    const body = document.getElementById('cart-body');
    body.innerHTML = '';

    if (cart.length === 0) {
        body.innerHTML = `<div class="empty-cart">Your cart is empty</div>`;
        document.getElementById('cart-total').style.display = 'none';
        return;
    }

    let totalPrice = 0;
    cart.forEach((item, index) => {
        const subtotal = item.price * item.qty;
        totalPrice += subtotal;

        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <img src="${item.image}" alt="">
            <div class="cart-item-info">
                <div>${item.name}</div>
                <div>$${item.price} × ${item.qty}</div>
                <div style="margin-top:8px;font-weight:700;">$${subtotal}</div>
            </div>
            <div class="remove-btn" data-index="${index}">Remove</div>
        `;
        body.appendChild(div);
    });

    document.getElementById('total-price').textContent = `$${totalPrice}`;
    document.getElementById('cart-total').style.display = 'flex';

    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = parseInt(e.target.dataset.index);
            cart.splice(idx, 1);
            renderCart();
            updateCartCount();
        });
    });
}

document.getElementById('add-to-cart-btn').addEventListener('click', () => {
    const existing = cart.find(i => i.id === product.id);
    if (existing) {
        existing.qty += quantity;
    } else {
        cart.push({ ...product, qty: quantity });
    }
    updateCartCount();
    renderCart();

    // Success message
    const msg = document.createElement('div');
    msg.style.cssText = 'position:fixed; bottom:20px; right:20px; background:#111; color:white; padding:16px 24px; border-radius:12px; font-weight:600; box-shadow:0 10px 30px rgba(0,0,0,0.2); z-index:11000;';
    msg.textContent = `✅ ${quantity} item(s) added to cart!`;
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 2200);
});

// Open cart
document.getElementById('cart-icon').addEventListener('click', () => {
    document.getElementById('cart-modal').style.display = 'flex';
    renderCart();
});

document.getElementById('close-cart').addEventListener('click', () => {
    document.getElementById('cart-modal').style.display = 'none';
});

// Mobile menu
document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.add('open');
});

document.getElementById('close-menu').addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.remove('open');
});

console.log('%c✅ Everything works with your exact HTML structure!', 'color:#f97316;font-size:16px;font-weight:700;');