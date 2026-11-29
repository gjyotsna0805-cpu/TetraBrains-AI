
require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("./models/Product");

// Import products from the main project folder
const products = require("../products.js");

async function seedProducts() {
    try {
        // Connect to MongoDB Atlas
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("Connected to MongoDB!");

        // Insert or update products
        for (const product of products) {
            await Product.updateOne(
                {
                    id: String(product.id)
                },
                {
                    $set: {
                        ...product,
                        id: String(product.id)
                    }
                },
                {
                    upsert: true
                }
            );
        }

        console.log("Products transferred successfully!");
        console.log("Total products transferred:", products.length);

    } catch (error) {
        console.error("Error transferring products:", error.message);

        process.exitCode = 1;

    } finally {
        // Close connection
        await mongoose.disconnect().catch(() => {});
        console.log("Database connection closed.");
    }
}

seedProducts();
