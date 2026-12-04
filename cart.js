
// =====================================
// VELOURA - SHOPPING CART
// =====================================

let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("veloura-cart")) || [];
} catch {
    cart = [];
}

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const checkoutButton = document.getElementById("checkout-button");

// =====================================
// FORMAT PRICE
// =====================================

function formatPrice(price) {
    return Number(price).toLocaleString("en-IN");
}

// =====================================
// GROUP IDENTICAL PRODUCTS
// =====================================

function normalizeCart(items) {
    const grouped = new Map();

    items.forEach(product => {
        const id = String(product._id);
        const quantity = Math.max(1, Number(product.quantity) || 1);

        if (grouped.has(id)) {
            grouped.get(id).quantity += quantity;
        } else {
            grouped.set(id, {
                ...product,
                quantity
            });
        }
    });

    return Array.from(grouped.values());
}

// =====================================
// SAVE CART
// =====================================

function saveCart() {
    localStorage.setItem("veloura-cart", JSON.stringify(cart));
}

// =====================================
// CALCULATE TOTAL
// =====================================

function calculateTotal() {
    return cart.reduce(
        (total, product) =>
            total + Number(product.price) * product.quantity,
        0
    );
}

// =====================================
// DISPLAY CART
// =====================================

function displayCart() {

    cart = normalizeCart(cart);
    saveCart();

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty!</h3>
                <p>Discover something you love at VELOURA.</p>
                <a href="index.html" class="continue-shopping">
                    Continue Shopping
                </a>
            </div>
        `;

        cartTotal.textContent = "₹0";

        if (checkoutButton) {
            checkoutButton.disabled = true;
        }

        return;
    }

    if (checkoutButton) {
        checkoutButton.disabled = false;
    }

    let total = 0;

    cartItems.innerHTML = cart.map(product => {

        const subtotal = Number(product.price) * product.quantity;
        total += subtotal;

        const id = String(product._id).replace(/&/g, "&amp;")
            .replace(/"/g, "&quot;")
            .replace(/</g, "&lt;");

        const name = String(product.name)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");

        return `
            <div class="cart-item">

                <img
                    src="${product.image || ""}"
                    alt="${name}"
                >

                <div class="cart-product-details">

                    <h3>${name}</h3>

                    <p>
                        Price: ₹${formatPrice(product.price)}
                    </p>

                    <div class="quantity-controls">

                        <button
                            type="button"
                            class="quantity-btn"
                            data-action="decrease"
                            data-id="${id}"
                            aria-label="Decrease quantity"
                        >−</button>

                        <span class="quantity-value">
                            ${product.quantity}
                        </span>

                        <button
                            type="button"
                            class="quantity-btn"
                            data-action="increase"
                            data-id="${id}"
                            aria-label="Increase quantity"
                        >+</button>

                    </div>

                    <p>
                        Subtotal:
                        ₹${formatPrice(subtotal)}
                    </p>

                </div>

                <button
                    type="button"
                    class="remove-button"
                    data-action="remove"
                    data-id="${id}"
                >
                    Remove
                </button>

            </div>
        `;

    }).join("");

    cartTotal.textContent = `₹${formatPrice(total)}`;
}

// =====================================
// QUANTITY AND REMOVE CONTROLS
// =====================================

cartItems.addEventListener("click", event => {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const productId = button.dataset.id;
    const action = button.dataset.action;

    const product = cart.find(
        item => String(item._id) === productId
    );

    if (!product) return;

    if (action === "increase") {
        product.quantity++;
    }

    if (action === "decrease") {
        product.quantity--;

        if (product.quantity <= 0) {
            cart = cart.filter(
                item => String(item._id) !== productId
            );
        }
    }

    if (action === "remove") {
        cart = cart.filter(
            item => String(item._id) !== productId
        );
    }

    saveCart();
    displayCart();
});

// =====================================
// ORDER REVIEW
// =====================================

function showOrderReview() {

    if (cart.length === 0) {
        alert("Your cart is empty! Please add a product first.");
        return;
    }

    const total = calculateTotal();

    const overlay = document.createElement("div");
    overlay.className = "confirmation-overlay";

    overlay.innerHTML = `
        <div class="confirmation-box" role="dialog" aria-modal="true">

            <h2>Review Your Order</h2>

            <p>
                Please check your items and total before placing
                your order.
            </p>

            <h3>Order Total: ₹${formatPrice(total)}</h3>

            <div class="confirmation-actions">

                <button
                    type="button"
                    class="continue-shopping"
                    id="place-order"
                >
                    Place Demo Order
                </button>

                <button
                    type="button"
                    class="cancel-order"
                    id="cancel-order"
                >
                    Cancel Order
                </button>

            </div>

            <p class="cancel-note">
                You can cancel now without placing an order.
            </p>

        </div>
    `;

    document.body.appendChild(overlay);

    // Cancel without placing the order.
    document.getElementById("cancel-order").addEventListener("click", () => {
        overlay.remove();
    });

    // Place demo order.
    document.getElementById("place-order").addEventListener("click", () => {

        const orderNumber = "VEL" + Date.now().toString().slice(-6);

        // Clear cart after order confirmation.
        cart = [];
        saveCart();
        displayCart();

        overlay.innerHTML = `
            <div class="confirmation-box" role="dialog" aria-modal="true">

                <div class="confirmation-icon">✓</div>

                <h2>Order Confirmed!</h2>

                <p>Order ID: ${orderNumber}</p>

                <p>
                    Your demo order has been placed successfully.
                </p>

                <h3>Total: ₹${formatPrice(total)}</h3>

                <div class="confirmation-actions">

                    <button
                        type="button"
                        class="continue-shopping"
                        id="finish-order"
                    >
                        Continue Shopping
                    </button>

                </div>

            </div>
        `;

        document.getElementById("finish-order").addEventListener("click", () => {
            overlay.remove();
            window.location.href = "index.html";
        });

    });
}

// =====================================
// CHECKOUT BUTTON
// =====================================

if (checkoutButton) {
    checkoutButton.addEventListener("click", showOrderReview);
}

// =====================================
// INITIALIZE CART
// =====================================

displayCart();
