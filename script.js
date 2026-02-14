// Cart object to store items
const cart = {};

// Function to add items to cart
function addToCart(name, price) {
    if (cart[name]) {
        cart[name].quantity++;
    } else {
        cart[name] = {
            price: price,
            quantity: 1
        };
    }
    updateCart();

    // Animate cart summary
    const cartSummary = document.querySelector('.cart-summary');
    cartSummary.classList.add('cart-updated');
    setTimeout(() => {
        cartSummary.classList.remove('cart-updated');
    }, 300);
}

// Function to remove items from cart
function removeFromCart(name) {
    delete cart[name];
    updateCart();
}

// Function to update cart display
function updateCart() {
    const cartItemsDiv = document.getElementById('cartItems');
    const cartTotalDiv = document.getElementById('cartTotal');
    const totalAmountSpan = document.getElementById('totalAmount');

    // Check if cart is empty
    if (Object.keys(cart).length === 0) {
        cartItemsDiv.innerHTML = '<p class="empty-cart">Your cart is empty. Add some fruits!</p>';
        cartTotalDiv.style.display = 'none';
        return;
    }

    // Build cart HTML
    let html = '';
    let total = 0;

    for (const [name, item] of Object.entries(cart)) {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        html += `
            <div class="cart-item">
                <span class="cart-item-name">${name}</span>
                <span class="cart-item-quantity">x${item.quantity}</span>
                <span class="cart-item-price">Rs.${itemTotal}</span>
                <button class="remove-btn" onclick="removeFromCart('${name}')">Remove</button>
            </div>
        `;
    }

    // Update display
    cartItemsDiv.innerHTML = html;
    totalAmountSpan.textContent = total;
    cartTotalDiv.style.display = 'block';
}
