
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

const products = [
    {
        name: "Elegant Handbag",
        description: "A timeless everyday accessory.",
        price: 2499,
        category: "fashion"
    },
    {
        name: "Classic Wristwatch",
        description: "Simple design, lasting elegance.",
        price: 1899,
        category: "accessories"
    },
    {
        name: "Stylish Sunglasses",
        description: "A perfect finishing touch.",
        price: 1299,
        category: "accessories"
    },
    {
        name: "Premium Sneakers",
        description: "Comfort for everyday adventures.",
        price: 2999,
        category: "fashion"
    },
    {
        name: "Minimalist Backpack",
        description: "Carry your essentials in style.",
        price: 2199,
        category: "lifestyle"
    },
    {
        name: "Luxury Perfume",
        description: "A beautiful everyday fragrance.",
        price: 1599,
        category: "lifestyle"
    }
];

async function seedProducts() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected!");

        await Product.insertMany(products);

        console.log("Six VELOURA products added successfully!");
    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

seedProducts();
