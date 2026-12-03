
// =====================================
// VELOURA - SHOPPING CART PAGE
// =====================================

let cart = JSON.parse(localStorage.getItem("veloura-cart")) || [];

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

// =====================================
// DISPLAY CART
// =====================================

function displayCart() {

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty. Start shopping!</p>";
        cartTotal.textContent = "₹0";
        return;
    }

    // Group identical products
    const groupedCart = [];

    cart.forEach(product => {
        const existing = groupedCart.find(
            item => item._id === product._id
        );

        if (existing) {
            existing.quantity++;
        } else {
            groupedCart.push({
                ...product,
                quantity: 1
            });
        }
    });

    let total = 0;

    cartItems.innerHTML = groupedCart.map(product => {

        const subtotal = product.price * product.quantity;
        total += subtotal;

        return `
            <div class="cart-item">

                <img src="${product.image}" alt="${product.name}">

                <div>
                    <h3>${product.name}</h3>

                    <p>Price: ₹${product.price.toLocaleString("en-IN")}</p>

                    <p>Quantity: ${product.quantity}</p>

                    <p>Subtotal: ₹${subtotal.toLocaleString("en-IN")}</p>
                </div>

                <button onclick="removeFromCart('${product._id}')">
                    Remove
                </button>

            </div>
        `;

    }).join("");

    cartTotal.textContent = `₹${total.toLocaleString("en-IN")}`;
}

// =====================================
// REMOVE PRODUCT
// =====================================

function removeFromCart(productId) {

    cart = cart.filter(
        product => String(product._id) !== String(productId)
    );

    localStorage.setItem(
        "veloura-cart",
        JSON.stringify(cart)
    );

    displayCart();
}

// =====================================
// INITIALIZE CART
// =====================================

displayCart();

// =====================================
// VELOURA - DEMO CHECKOUT
// =====================================

document.getElementById("checkout-button").addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Your cart is empty! Please add a product first.");
        return;
    }

    const total = cart.reduce((sum, product) => sum + product.price, 0);

    const orderNumber = "VEL" + Date.now().toString().slice(-6);

    const overlay = document.createElement("div");
    overlay.className = "confirmation-overlay";

    overlay.innerHTML = `
        <div class="confirmation-box" role="dialog" aria-modal="true">
            <div class="confirmation-icon">✓</div>
            <h2>Order Confirmed!</h2>
            <p class="confirmation-product">
                Order ID: ${orderNumber}
            </p>
            <p class="confirmation-message">
                Your demo order has been placed successfully.
            </p>
            <h3>Total: ₹${total.toLocaleString("en-IN")}</h3>
            <div class="confirmation-actions">
                <button class="continue-shopping" id="finish-order">
                    Continue Shopping
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    document.getElementById("finish-order").addEventListener("click", () => {
        cart = [];
        localStorage.setItem("veloura-cart", JSON.stringify(cart));
        displayCart();
        overlay.remove();
    });
});