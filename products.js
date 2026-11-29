
/* ============================================
   TETRABRAINS AI
   Sample Product Database
============================================ */

const products = [

    // PRODUCT 1: IPHONE 15
    {
        id: 1,
        name: "iPhone 15 (128GB) - Blue",

        keywords: [
            "iphone",
            "apple",
            "iphone 15",
            "iphone blue"
        ],

        image: "https://m.media-amazon.com/images/I/71d7rfSl0wL._AC_UF1000,1000_QL80_.jpg",

        description:
            "Super Retina XDR display, A16 Bionic chip, Advanced dual-camera system.",

        category: "Smartphone",

        stores: [
            {
                name: "Amazon",
                price: 70999,
                delivery: "Tomorrow, 10 AM",
                rating: 4.6,
                reviews: "24k",
                link: "https://www.amazon.in/"
            },
            {
                name: "Flipkart",
                price: 69499,
                delivery: "3 Days",
                rating: 4.5,
                reviews: "11k",
                link: "https://www.flipkart.com/"
            }
        ]
    },

    // PRODUCT 2: SAMSUNG GALAXY
    {
        id: 2,
        name: "Samsung Galaxy Smartphone",

        keywords: [
            "samsung",
            "galaxy",
            "samsung galaxy",
            "android phone"
        ],

        image: "https://images.samsung.com/is/image/samsung/p6pim/in/sm-s921bzkqins/gallery/in-galaxy-s24-s921-sm-s921bzkqins-539539006",

        description:
            "Samsung Galaxy smartphone with a powerful processor, AMOLED display, and advanced camera features.",

        category: "Smartphone",

        stores: [
            {
                name: "Amazon",
                price: 45999,
                delivery: "2 Days",
                rating: 4.4,
                reviews: "8k",
                link: "https://www.amazon.in/"
            },
            {
                name: "Flipkart",
                price: 44999,
                delivery: "3 Days",
                rating: 4.3,
                reviews: "6k",
                link: "https://www.flipkart.com/"
            }
        ]
    },

    // PRODUCT 3: WIRELESS HEADPHONES
    {
        id: 3,
        name: "Wireless Headphones",

        keywords: [
            "headphone",
            "headphones",
            "wireless headphones",
            "earphone",
            "earphones"
        ],

        image: "https://m.media-amazon.com/images/I/61CGHv6kmWL._AC_UF1000,1000_QL80_.jpg",

        description:
            "Wireless headphones with comfortable ear cushions, clear audio, and convenient Bluetooth connectivity.",

        category: "Audio",

        stores: [
            {
                name: "Amazon",
                price: 2999,
                delivery: "Tomorrow",
                rating: 4.2,
                reviews: "5k",
                link: "https://www.amazon.in/"
            },
            {
                name: "Flipkart",
                price: 2799,
                delivery: "2 Days",
                rating: 4.1,
                reviews: "3k",
                link: "https://www.flipkart.com/"
            }
        ]
    },

    // PRODUCT 4: LAPTOP
    {
        id: 4,
        name: "HP Laptop",

        keywords: [
            "laptop",
            "hp",
            "hp laptop",
            "notebook"
        ],

        image: "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/lowres/c08500212.png",

        description:
            "HP laptop designed for everyday productivity, study, multitasking, and professional work.",

        category: "Laptop",

        stores: [
            {
                name: "Amazon",
                price: 52999,
                delivery: "2 Days",
                rating: 4.3,
                reviews: "7k",
                link: "https://www.amazon.in/"
            },
            {
                name: "Flipkart",
                price: 50999,
                delivery: "4 Days",
                rating: 4.2,
                reviews: "5k",
                link: "https://www.flipkart.com/"
            }
        ]
    },

    // PRODUCT 5: SMARTWATCH
    {
        id: 5,
        name: "Smartwatch",

        keywords: [
            "smartwatch",
            "smart watch",
            "watch",
            "fitness watch"
        ],

        image: "https://m.media-amazon.com/images/I/61ZjlBOp+rL._AC_UF1000,1000_QL80_.jpg",

        description:
            "Smartwatch with fitness tracking, activity monitoring, notifications, and a modern design.",

        category: "Wearable",

        stores: [
            {
                name: "Amazon",
                price: 3999,
                delivery: "Tomorrow",
                rating: 4.1,
                reviews: "4k",
                link: "https://www.amazon.in/"
            },
            {
                name: "Flipkart",
                price: 3599,
                delivery: "3 Days",
                rating: 4.0,
                reviews: "2k",
                link: "https://www.flipkart.com/"
            }
        ]
    }

];

console.log("TetraBrains AI product database loaded.");
console.log("Total sample products:", products.length);

module.exports = products;
