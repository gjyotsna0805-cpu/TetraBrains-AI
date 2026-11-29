
const mongoose = require("mongoose");

// Schema for Amazon, Flipkart, etc.
const storeSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },

        price: {
            type: Number,
            required: true
        },

        delivery: {
            type: String,
            default: ""
        },

        rating: {
            type: Number,
            default: 0
        },

        reviews: {
            type: String,
            default: ""
        },

        link: {
            type: String,
            default: ""
        }
    },
    {
        _id: false
    }
);

// Main product schema
const productSchema = new mongoose.Schema(
    {
        id: {
            type: String,
            required: true,
            unique: true
        },

        name: {
            type: String,
            required: true
        },

        keywords: {
            type: [String],
            default: []
        },

        image: {
            type: String,
            default: ""
        },

        description: {
            type: String,
            default: ""
        },

        category: {
            type: String,
            default: ""
        },

        stores: {
            type: [storeSchema],
            default: []
        }
    },
    {
        timestamps: true
    }
);

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
