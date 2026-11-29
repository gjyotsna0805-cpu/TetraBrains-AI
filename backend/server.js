
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "TetraBrains AI backend is running!"
    });
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "TetraBrains AI backend is healthy!"
    });
});

// Get all products
app.get("/api/products", async (req, res) => {
    try {
        const products = await Product.find();
        res.json({
            success: true,
            count: products.length,
            products
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch products",
            error: error.message
        });
    }
});

// Search products
app.get("/api/products/search", async (req, res) => {
    try {
        const query = req.query.q;

        if (!query) {
            return res.status(400).json({
                success: false,
                message: "Please provide a search query"
            });
        }

        const products = await Product.find({
            $or: [
                { name: { $regex: query, $options: "i" } },
                { category: { $regex: query, $options: "i" } },
                { keywords: { $regex: query, $options: "i" } }
            ]
        });

        res.json({
            success: true,
            count: products.length,
            products
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Search failed",
            error: error.message
        });
    }
});

// Get product price comparison
app.get("/api/products/:id/prices", async (req, res) => {
    try {
        const product = await Product.findOne({
            id: req.params.id
        });

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.json({
            success: true,
            product: product.name,
            stores: product.stores
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to compare prices",
            error: error.message
        });
    }
});

// Get product savings
app.get("/api/products/:id/savings", async (req, res) => {
    try {
        const product = await Product.findOne({
            id: req.params.id
        });

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        const prices = product.stores
            .map(store => Number(store.price))
            .filter(price => Number.isFinite(price) && price > 0);

        if (prices.length === 0) {
            return res.json({
                success: true,
                product: product.name,
                savings: 0
            });
        }

        const savings = Math.max(...prices) - Math.min(...prices);

        res.json({
            success: true,
            product: product.name,
            savings
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to calculate savings",
            error: error.message
        });
    }
});

// Get single product
app.get("/api/products/:id", async (req, res) => {
    try {
        const product = await Product.findOne({
            id: req.params.id
        });

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.json({
            success: true,
            product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch product",
            error: error.message
        });
    }
});

// Server and MongoDB connection
const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI is missing from environment variables");
        }

        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB connected successfully!");

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`TetraBrains AI server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();
