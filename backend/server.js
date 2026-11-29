
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to TetraBrains AI Backend!");
});

// Health check API
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "TetraBrains AI backend is running!"
    });
});

// Get all products from MongoDB
app.get("/api/products", async (req, res) => {
    try {
        const products = await Product.find();

        res.json({
            success: true,
            count: products.length,
            products: products
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch products."
        });
    }
});

// Search products in MongoDB
app.get("/api/products/search", async (req, res) => {
    try {
        const searchQuery = req.query.q;

        if (!searchQuery) {
            return res.status(400).json({
                success: false,
                message: "Please provide a product name."
            });
        }

        const query = searchQuery.trim();

        const matchingProducts = await Product.find({
            $or: [
                {
                    name: {
                        $regex: query,
                        $options: "i"
                    }
                },
                {
                    keywords: {
                        $regex: query,
                        $options: "i"
                    }
                }
            ]
        });

        res.json({
            success: true,
            count: matchingProducts.length,
            products: matchingProducts
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to search products."
        });
    }
});

// Get price comparison for one product
app.get("/api/products/:id/prices", async (req, res) => {
    try {
        const product = await Product.findOne({
            id: String(req.params.id)
        });

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found."
            });
        }

        const prices = product.stores.map(store => ({
            store: store.name,
            price: Number(store.price),
            delivery: store.delivery,
            rating: store.rating,
            link: store.link
        }));

        res.json({
            success: true,
            product: product.name,
            prices: prices
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to compare prices."
        });
    }
});

// Calculate savings for one product
app.get("/api/products/:id/savings", async (req, res) => {
    try {
        const product = await Product.findOne({
            id: String(req.params.id)
        });

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found."
            });
        }

        const prices = product.stores
            .map(store => Number(store.price))
            .filter(price => Number.isFinite(price) && price > 0);

        if (prices.length === 0) {
            return res.json({
                success: true,
                product: product.name,
                message: "No valid prices available."
            });
        }

        const lowestPrice = Math.min(...prices);
        const highestPrice = Math.max(...prices);
        const savings = highestPrice - lowestPrice;

        res.json({
            success: true,
            product: product.name,
            lowestPrice: lowestPrice,
            highestPrice: highestPrice,
            maximumSavings: savings,
            message: `You can save ₹${savings} by choosing the lowest-priced store.`
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to calculate savings."
        });
    }
});

// Get one product by ID
app.get("/api/products/:id", async (req, res) => {
    try {
        const product = await Product.findOne({
            id: String(req.params.id)
        });

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found."
            });
        }

        res.json({
            success: true,
            product: product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch product."
        });
    }
});

// Connect MongoDB and start server
mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");

        app.listen(PORT, () => {
            console.log(
                `TetraBrains AI server running on port ${PORT}`
            );
        });
    })
    .catch(error => {
        console.error(
            "MongoDB connection error:",
            error.message
        );
    });