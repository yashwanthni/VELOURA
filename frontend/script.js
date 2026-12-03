
// =====================================
// VELOURA - FULL-STACK PRODUCT CATALOG
// =====================================

let products = [];

// Backend API
const API_URL = "https://veloura-api-c22u.onrender.com/api/products";
// Product images
const productImages = {
    "Elegant Handbag": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    "Classic Wristwatch": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    "Stylish Sunglasses": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    "Premium Sneakers": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    "Minimalist Backpack": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    "Luxury Perfume": "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600"
};

// =====================================
// SHOPPING CART
// =====================================

let cart = JSON.parse(localStorage.getItem("veloura-cart")) || [];

const productGrid = document.getElementById("product-grid");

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

function updateCartCount() {
    document.getElementById("cart-count").textContent = cart.length;
}

// =====================================
// DISPLAY PRODUCTS
// =====================================

function displayProducts() {

    const searchText = document.getElementById("search-input").value.toLowerCase();

    const selectedCategory = document.getElementById("category-filter").value;

    const filteredProducts = products.filter(product => {

        const matchesSearch = product.name.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = "<p>No products found.</p>";
        return;
    }

    productGrid.innerHTML = filteredProducts.map(product => `

        <article class="product-card" onclick="openProduct('${product._id}')">

            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
            >

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <span class="product-price">
                    ₹${product.price.toLocaleString("en-IN")}
                </span>

                <button
                    class="add-to-cart"
                    onclick="event.stopPropagation(); addToCart('${product._id}')"
                >
                    🛍️ Add to Cart
                </button>

            </div>

        </article>

    `).join("");
}

// =====================================
// ADD TO CART
// =====================================

function addToCart(productId) {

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

    showCartConfirmation(selectedProduct.name);

    console.log("Your Cart:", cart);
}

// =====================================
// OPEN PRODUCT DETAILS
// =====================================

function openProduct(productId) {

    window.location.href = `product.html?id=${productId}`;

}

// =====================================
// SEARCH AND CATEGORY FILTER
// =====================================

document.getElementById("search-input").addEventListener(
    "input",
    displayProducts
);

document.getElementById("category-filter").addEventListener(
    "change",
    displayProducts
);

// =====================================
// FETCH PRODUCTS FROM MONGODB
// =====================================

async function loadProducts() {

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

        displayProducts();

        console.log("Products loaded from MongoDB successfully!");

    } catch (error) {

        console.error("Error loading products:", error);

        productGrid.innerHTML =
            "<p>Unable to load products. Please make sure the backend server is running.</p>";

    }

}

// =====================================
// INITIALIZE WEBSITE
// =====================================

updateCartCount();

loadProducts();
