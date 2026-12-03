
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Product = require("./models/Product");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5001;

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");
    })
    .catch((error) => {
        console.log("MongoDB connection error:", error.message);
    });
// Middleware
app.use(cors());
app.use(express.json());

// Home API route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to VELOURA API!",
        status: "Server is running successfully"
    });
});


// PRODUCTS API


// PRODUCTS API

app.get("/api/products", async (req, res) => {
    try {
        console.log("MONGODB PRODUCTS ROUTE HIT");
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({
            message: "Error fetching products",
            error: error.message
        });
    }
});


app.post("/api/products", async (req, res) => {
    try {
        const newProduct = new Product(req.body);
        const savedProduct = await newProduct.save();

        res.status(201).json({
            message: "Product added successfully!",
            product: savedProduct
        });
    } catch (error) {
        res.status(400).json({
            message: "Error adding product",
            error: error.message
        });
    }
});
// Start server
app.listen(PORT, () => {
    console.log(`VELOURA server running on port ${PORT}`);
});
