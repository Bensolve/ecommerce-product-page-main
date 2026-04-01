// ==================== GLOBAL VARIABLES (declared only once) ====================
let quantity = 1;
let currentIndex = 0;

const fullImages = [
    "./images/image-product-1.jpg",
    "./images/image-product-2.jpg",
    "./images/image-product-3.jpg",
    "./images/image-product-4.jpg"
];

const thumbs = document.querySelectorAll('.thumb');
const mainImage = document.getElementById('main-image');

// ==================== QUANTITY ====================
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

// ==================== THUMBNAIL SWITCHING ====================
thumbs.forEach((thumb, index) => {
    thumb.addEventListener('click', () => {
        thumbs.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        mainImage.src = fullImages[index];
        currentIndex = index;
    });
});

// ==================== LIGHTBOX (matches desktop-design-lightbox.jpg) ====================
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxThumbsContainer = document.getElementById('lightbox-thumbnails');

function renderLightboxThumbnails() {
    lightboxThumbsContainer.innerHTML = '';
    thumbs.forEach((thumb, i) => {
        const div = document.createElement('div');
        div.className = `lightbox-thumb ${i === currentIndex ? 'active' : ''}`;
        div.innerHTML = `<img src="${thumb.querySelector('img').src}">`;
        div.addEventListener('click', () => {
            currentIndex = i;
            lightboxImage.src = fullImages[i];
            renderLightboxThumbnails();
        });
        lightboxThumbsContainer.appendChild(div);
    });
}

// Open lightbox
document.getElementById('main-image-container').addEventListener('click', () => {
    lightbox.style.display = 'flex';
    lightboxImage.src = fullImages[currentIndex];
    renderLightboxThumbnails();
});

// Close lightbox
document.getElementById('close-lightbox').addEventListener('click', () => {
    lightbox.style.display = 'none';
});

// Lightbox arrows
document.getElementById('lightbox-prev').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + fullImages.length) % fullImages.length;
    lightboxImage.src = fullImages[currentIndex];
    renderLightboxThumbnails();
});

document.getElementById('lightbox-next').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % fullImages.length;
    lightboxImage.src = fullImages[currentIndex];
    renderLightboxThumbnails();
});

// ==================== CART ====================
let cart = [];
const product = {
    id: 1,
    name: "Fall Limited Edition Sneakers",
    price: 125,
    image: "./images/image-product-1-thumbnail.jpg"
};

function updateCartCount() {
    const countEl = document.querySelector('.cart-count');
    if (countEl) countEl.remove();

    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const count = document.createElement('span');
    count.className = 'cart-count';
    count.style.cssText = 'position:absolute; top:-6px; right:-6px; background:#f97316; color:white; font-size:12px; font-weight:700; min-width:18px; height:18px; border-radius:50%; display:flex; align-items:center; justify-content:center; padding:0 5px;';
    count.textContent = totalItems;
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

// Add to cart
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

// Open / close cart
document.getElementById('cart-icon').addEventListener('click', () => {
    document.getElementById('cart-modal').style.display = 'flex';
    renderCart();
});

document.getElementById('close-cart').addEventListener('click', () => {
    document.getElementById('cart-modal').style.display = 'none';
});

// ==================== MOBILE MENU ====================
document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.add('open');
});

document.getElementById('close-menu').addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.remove('open');
});

console.log('%c✅ script.js is now clean and error-free!', 'color:#f97316; font-size:16px; font-weight:700;');