
// =====================================
// VELOURA - WISHLIST PAGE
// =====================================

const API_URL = "https://veloura-api-c22u.onrender.com/api/products";

let products = [];

let wishlist = JSON.parse(
    localStorage.getItem("veloura-wishlist")
) || [];

let cart = JSON.parse(
    localStorage.getItem("veloura-cart")
) || [];

// =====================================
// PRODUCT IMAGES
// =====================================

const productImages = {
    "Elegant Handbag": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    "Classic Wristwatch": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    "Stylish Sunglasses": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    "Premium Sneakers": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    "Minimalist Backpack": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    "Luxury Perfume": "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600"
};

// =====================================
// UPDATE CART COUNT
// =====================================

function updateCartCount() {
    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

// =====================================
// DISPLAY WISHLIST
// =====================================

function displayWishlist() {

    const wishlistGrid = document.getElementById("wishlist-grid");
    const wishlistCount = document.getElementById("wishlist-count");
    const emptyWishlist = document.getElementById("empty-wishlist");

    const savedProducts = products.filter(product =>
        wishlist.some(id => String(id) === String(product._id))
    );

    wishlistCount.textContent =
        `${savedProducts.length} ${savedProducts.length === 1 ? "item" : "items"}`;

    if (savedProducts.length === 0) {
        wishlistGrid.innerHTML = "";
        emptyWishlist.hidden = false;
        return;
    }

    emptyWishlist.hidden = true;

    wishlistGrid.innerHTML = savedProducts.map(product => `

        <article class="product-card">

            <div class="product-image-wrapper">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

                <button
                    class="wishlist-button wishlisted"
                    onclick="removeFromWishlist('${product._id}')"
                    aria-label="Remove ${product.name} from wishlist"
                    title="Remove from wishlist"
                >
                    ♥
                </button>

            </div>

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <span class="product-price">
                    ₹${product.price.toLocaleString("en-IN")}
                </span>

                <button
                    class="add-to-cart"
                    onclick="addWishlistProductToCart('${product._id}')"
                >
                    🛍️ Add to Cart
                </button>

            </div>

        </article>

    `).join("");
}

// =====================================
// REMOVE FROM WISHLIST
// =====================================

function removeFromWishlist(productId) {

    wishlist = wishlist.filter(
        id => String(id) !== String(productId)
    );

    localStorage.setItem(
        "veloura-wishlist",
        JSON.stringify(wishlist)
    );

    displayWishlist();
}

// =====================================
// ADD WISHLIST PRODUCT TO CART
// =====================================


function addWishlistProductToCart(productId) {

    const selectedProduct = products.find(
        product => String(product._id) === String(productId)
    );

    if (!selectedProduct) return;

    cart.push(selectedProduct);

    localStorage.setItem(
        "veloura-cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    showWishlistCartConfirmation(selectedProduct.name);
}

// =====================================
// PREMIUM CART CONFIRMATION POPUP
// =====================================

function showWishlistCartConfirmation(productName) {

    const oldPopup = document.querySelector(".wishlist-confirmation-overlay");
    if (oldPopup) oldPopup.remove();

    const overlay = document.createElement("div");
    overlay.className = "wishlist-confirmation-overlay";

    overlay.innerHTML = `
        <div class="wishlist-confirmation-box" role="dialog" aria-modal="true">

            <div class="wishlist-success-icon">✓</div>

            <p class="wishlist-popup-eyebrow">GREAT CHOICE!</p>

            <h2>Added to Cart!</h2>

            <p class="wishlist-popup-product"></p>

            <p class="wishlist-popup-message">
                Your favourite find is now waiting in your shopping cart.
            </p>

            <div class="wishlist-popup-actions">

                <button class="wishlist-continue-button">
                    Continue Shopping
                </button>

                <a href="cart.html" class="wishlist-view-cart-button">
                    View My Cart →
                </a>

            </div>

        </div>
    `;

    overlay.querySelector(".wishlist-popup-product").textContent = productName;

    document.body.appendChild(overlay);

    overlay.querySelector(".wishlist-continue-button").addEventListener(
        "click",
        () => overlay.remove()
    );

    overlay.addEventListener("click", event => {
        if (event.target === overlay) overlay.remove();
    });
}


// =====================================
// FETCH PRODUCTS FROM BACKEND
// =====================================

async function loadWishlistProducts() {

    const wishlistGrid = document.getElementById("wishlist-grid");

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch products");
        }

        products = await response.json();

        products = products.map(product => ({
            ...product,
            image: product.image || productImages[product.name] || ""
        }));

        displayWishlist();

    } catch (error) {

        console.error("Wishlist loading error:", error);

        wishlistGrid.innerHTML =
            "<p>Unable to load your wishlist. Please try again later.</p>";

    }
}

// =====================================
// INITIALIZE WISHLIST
// =====================================

updateCartCount();
loadWishlistProducts();
