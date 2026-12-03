
// VELOURA - PRODUCT DETAILS (MongoDB API)
const API_URL = "https://veloura-api-c22u.onrender.com/api/products";

const productImages = {
    "Elegant Handbag": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    "Classic Wristwatch": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    "Stylish Sunglasses": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    "Premium Sneakers": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    "Minimalist Backpack": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    "Luxury Perfume": "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600"
};

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

const detailsContainer = document.getElementById("product-details");

function showCartConfirmation(productName) {
    const oldPopup = document.querySelector(".confirmation-overlay");
    if (oldPopup) oldPopup.remove();

    const overlay = document.createElement("div");
    overlay.className = "confirmation-overlay";

    overlay.innerHTML = `
        <div class="confirmation-box" role="dialog" aria-modal="true">
            <div class="confirmation-icon">✓</div>
            <h2>Added to Cart!</h2>
            <p class="confirmation-product"></p>
            <p class="confirmation-message">
                Your item is ready for your shopping cart.
            </p>
            <div class="confirmation-actions">
                <button class="continue-shopping">Continue Shopping</button>
                <a href="cart.html" class="view-cart-button">🛒 View Cart</a>
            </div>
        </div>
    `;

    overlay.querySelector(".confirmation-product").textContent = productName;

    document.body.appendChild(overlay);

    overlay.querySelector(".continue-shopping").addEventListener("click", () => {
        overlay.remove();
    });

    overlay.addEventListener("click", event => {
        if (event.target === overlay) overlay.remove();
    });
}

async function displayProductDetails() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch products");
        }

        const products = await response.json();

        const product = products.find(item =>
            item._id === productId || String(item.id) === productId
        );

        if (!product) {
            detailsContainer.innerHTML = "<h2>Product not found.</h2>";
            return;
        }

        product.image = product.image || productImages[product.name] || "";

        detailsContainer.innerHTML = `
            <div class="product-detail-card">
                <img src="${product.image}" alt="${product.name}">

                <div class="product-detail-info">
                    <h1>${product.name}</h1>
                    <p>${product.description}</p>

                    <h2>₹${product.price.toLocaleString("en-IN")}</h2>

                    <button class="add-to-cart" id="add-to-cart">
                        🛍️ Add to Cart
                    </button>
                </div>
            </div>
        `;

        document.getElementById("add-to-cart")
            .addEventListener("click", () => addProductToCart(product));

    } catch (error) {
        console.error("Product details error:", error);
        detailsContainer.innerHTML =
            "<h2>Unable to load product details. Please try again.</h2>";
    }
}

// ADD PRODUCT TO CART

function addProductToCart(product) {
    let cart = JSON.parse(localStorage.getItem("veloura-cart")) || [];

    cart.push(product);

    localStorage.setItem("veloura-cart", JSON.stringify(cart));

    showCartConfirmation(product.name);
}

displayProductDetails();
