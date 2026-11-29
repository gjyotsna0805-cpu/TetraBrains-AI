
/* ==================================================
   TETRABRAINS AI
   Complete Frontend JavaScript
   MongoDB API + Product Catalog + Search
   Comparison + Filters + Savings + Best Deal
================================================== */


/* ==================================================
   1. CONFIGURATION
================================================== */

const API_URL =
    "https://tetrabrains-ai-backend.onrender.com/api/products";

const SEARCH_API_URL = `${API_URL}/search`;


/* ==================================================
   2. HTML ELEMENTS
================================================== */

const productSearch =
    document.getElementById("product-search");

const analyzeButton =
    document.getElementById("analyze-button");

const productTitle =
    document.getElementById("product-title");

const comparisonResults =
    document.getElementById("comparison-results");

const productImage = document.querySelector(
    ".bg-white.p-6.rounded-2xl img"
);


/* ==================================================
   3. GLOBAL VARIABLES
================================================== */

let currentProduct = null;

let allProducts = [];

let selectedStore = "all";

let selectedSort = "price-low";


/* ==================================================
   4. LOAD ALL PRODUCTS FROM MONGODB
================================================== */

async function loadAllProducts() {

    try {

        console.log("Loading products from MongoDB...");

        const response = await fetch(API_URL);

        const data = await response.json();

        if (!response.ok || !data.success) {

            throw new Error(
                data.message || "Unable to load products."
            );

        }

        allProducts = data.products || [];

        displayProductCatalog(allProducts);

        console.log(
            "Products loaded successfully:",
            allProducts.length
        );

    } catch (error) {

        console.error("Product Catalog Error:", error);

        const catalog = document.getElementById(
            "product-catalog"
        );

        if (catalog) {

            catalog.innerHTML = `
                <p class="text-red-500">
                    Unable to load products.
                    Please check your backend connection.
                </p>
            `;

        }

    }

}


/* ==================================================
   5. DISPLAY ALL PRODUCT CARDS
================================================== */

function displayProductCatalog(products) {

    const main = document.querySelector("main");

    if (!main) {

        console.error("Main section not found.");

        return;

    }

    let catalog = document.getElementById(
        "product-catalog"
    );

    if (!catalog) {

        catalog = document.createElement("section");

        catalog.id = "product-catalog";

        catalog.className = "mb-8";

        main.insertBefore(
            catalog,
            main.firstElementChild
        );

    }

    catalog.innerHTML = `

        <h2 class="text-2xl font-bold mb-4">
            Explore Products
        </h2>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

            ${products.map(product => {

                const prices = (product.stores || [])
                    .map(store => Number(store.price))
                    .filter(price =>
                        Number.isFinite(price) && price > 0
                    );

                const lowestPrice = prices.length
                    ? Math.min(...prices)
                    : 0;

                const productDescription =
                    product.description || "";

                const productCategory =
                    product.category || "Product";

                return `

                    <div class="product-card bg-white rounded-2xl shadow-sm p-5">

                        <h3 class="text-lg font-bold mb-2">
                            ${escapeHTML(product.name)}
                        </h3>

                        <p class="text-gray-500 text-sm mb-3">
                            ${escapeHTML(productCategory)}
                        </p>

                        <p class="text-gray-600 mb-3">
                            ${escapeHTML(productDescription)}
                        </p>

                        <p class="text-green-600 font-bold mb-4">

                            ${lowestPrice > 0
                                ? `Starting from ₹${lowestPrice.toLocaleString("en-IN")}`
                                : "Price unavailable"
                            }

                        </p>

                        <button
                            type="button"
                            data-product-id="${escapeHTML(product.id)}"
                            class="compare-product-btn bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
                        >
                            Compare Prices
                        </button>

                    </div>

                `;

            }).join("")}

        </div>

    `;


    /* PRODUCT CARD BUTTON EVENTS */

    catalog.onclick = function(event) {

        const button = event.target.closest(
            ".compare-product-btn"
        );

        if (!button) return;

        const productId = button.dataset.productId;

        const selectedProduct = allProducts.find(
            product =>
                String(product.id) === String(productId)
        );

        if (!selectedProduct) return;

        selectedStore = "all";

        selectedSort = "price-low";

        const storeFilter = document.getElementById(
            "store-filter"
        );

        const sortFilter = document.getElementById(
            "sort-filter"
        );

        if (storeFilter) {
            storeFilter.value = "all";
        }

        if (sortFilter) {
            sortFilter.value = "price-low";
        }

        displayProduct(selectedProduct);

        displayPriceComparison(selectedProduct);

        updateAISummary(selectedProduct);

        if (comparisonResults) {

            comparisonResults.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }

    };

}


/* ==================================================
   6. SEARCH PRODUCT USING BACKEND API
================================================== */

async function analyzeProduct() {

    if (!productSearch) return;

    const searchQuery = productSearch.value.trim();

    if (searchQuery === "") {

        alert("Please enter a product name!");

        return;

    }

    if (analyzeButton) {

        analyzeButton.textContent = "Searching...";

        analyzeButton.disabled = true;

    }

    try {

        const response = await fetch(
            `${SEARCH_API_URL}?q=${encodeURIComponent(searchQuery)}`
        );

        const data = await response.json();

        if (!response.ok) {

            throw new Error(
                data.message || "Unable to search products."
            );

        }

        if (!data.products || data.products.length === 0) {

            currentProduct = null;

            showNoProductFound();

            return;

        }

        const product = data.products[0];

        selectedStore = "all";

        selectedSort = "price-low";

        const storeFilter = document.getElementById(
            "store-filter"
        );

        const sortFilter = document.getElementById(
            "sort-filter"
        );

        if (storeFilter) {
            storeFilter.value = "all";
        }

        if (sortFilter) {
            sortFilter.value = "price-low";
        }

        displayProduct(product);

        displayPriceComparison(product);

        updateAISummary(product);

    } catch (error) {

        console.error("Product Search Error:", error);

        alert(
            "Unable to connect to the backend. Please try again."
        );

    } finally {

        if (analyzeButton) {

            analyzeButton.textContent = "Analyze";

            analyzeButton.disabled = false;

        }

    }

}


/* ==================================================
   7. DISPLAY PRODUCT DETAILS
================================================== */

function displayProduct(product) {

    if (productTitle) {

        productTitle.textContent = product.name;

    }

    if (productImage && product.image) {

        productImage.src = product.image;

        productImage.alt = product.name;

    }

    const productDescription = productImage
        ?.parentElement
        ?.querySelector("p");

    if (productDescription && product.description) {

        productDescription.textContent =
            product.description;

    }

}


/* ==================================================
   8. DISPLAY PRICE COMPARISON
================================================== */

function displayPriceComparison(product) {

    currentProduct = product;

    if (!comparisonResults) {

        console.error("Comparison table not found!");

        return;

    }

    createFilterControls();

    renderFilteredProducts();

}


/* ==================================================
   9. CREATE FILTER AND SORT CONTROLS
================================================== */

function createFilterControls() {

    if (
        document.getElementById("product-filter-controls")
    ) {
        return;
    }

    const table = comparisonResults.closest("table");

    if (!table) {

        console.error("Comparison table not found!");

        return;

    }

    const controls = document.createElement("div");

    controls.id = "product-filter-controls";

    controls.className =
        "flex flex-wrap gap-4 items-center justify-between mb-4 p-4 bg-white rounded-xl shadow-sm";

    controls.innerHTML = `

        <div>

            <label class="font-semibold text-gray-700">
                Filter Store:
            </label>

            <select
                id="store-filter"
                class="border rounded-lg px-3 py-2 ml-2"
            >

                <option value="all">All Stores</option>

                <option value="amazon">Amazon</option>

                <option value="flipkart">Flipkart</option>

            </select>

        </div>

        <div>

            <label class="font-semibold text-gray-700">
                Sort By:
            </label>

            <select
                id="sort-filter"
                class="border rounded-lg px-3 py-2 ml-2"
            >

                <option value="price-low">Lowest Price</option>

                <option value="price-high">Highest Price</option>

                <option value="rating-high">Highest Rating</option>

            </select>

        </div>

        <div id="savings-display"
             class="text-green-600 font-bold">
        </div>

    `;

    table.parentElement.insertBefore(
        controls,
        table
    );


    const storeFilter = document.getElementById(
        "store-filter"
    );

    storeFilter.addEventListener("change", function(event) {

        selectedStore = event.target.value;

        renderFilteredProducts();

    });


    const sortFilter = document.getElementById(
        "sort-filter"
    );

    sortFilter.addEventListener("change", function(event) {

        selectedSort = event.target.value;

        renderFilteredProducts();

    });

}


/* ==================================================
   10. FILTER AND SORT PRODUCTS
================================================== */

function renderFilteredProducts() {

    if (
        !currentProduct ||
        !Array.isArray(currentProduct.stores)
    ) {
        return;
    }

    let filteredStores = [
        ...currentProduct.stores
    ];


    /* FILTER BY STORE */

    if (selectedStore !== "all") {

        filteredStores = filteredStores.filter(
            store =>
                String(store.name || "")
                    .toLowerCase()
                    .includes(selectedStore)
        );

    }


    /* SORT OFFERS */

    if (selectedSort === "price-low") {

        filteredStores.sort(
            (a, b) =>
                Number(a.price) - Number(b.price)
        );

    }

    else if (selectedSort === "price-high") {

        filteredStores.sort(
            (a, b) =>
                Number(b.price) - Number(a.price)
        );

    }

    else if (selectedSort === "rating-high") {

        filteredStores.sort(
            (a, b) =>
                Number(b.rating || 0) -
                Number(a.rating || 0)
        );

    }


    /* NO OFFERS FOUND */

    if (filteredStores.length === 0) {

        comparisonResults.innerHTML = `

            <tr>

                <td colspan="5" class="text-center py-4">

                    No offers found for this store.

                </td>

            </tr>

        `;

        return;

    }


    /* FIND CHEAPEST PRICE */

    const allPrices =
        currentProduct.stores
            .map(store => Number(store.price))
            .filter(price =>
                Number.isFinite(price) && price > 0
            );

    const cheapestPrice = allPrices.length
        ? Math.min(...allPrices)
        : 0;

    const highestPrice = allPrices.length
        ? Math.max(...allPrices)
        : 0;


    /* DISPLAY TABLE ROWS */

    comparisonResults.innerHTML =
        filteredStores.map(store => {

            const storePrice = Number(store.price);

            const hasValidPrice =
                Number.isFinite(storePrice) &&
                storePrice > 0;

            const isCheapest =
                hasValidPrice &&
                storePrice === cheapestPrice;

            const priceDifference =
                hasValidPrice && cheapestPrice > 0
                    ? storePrice - cheapestPrice
                    : 0;

            const rowClass = isCheapest
                ? "best-deal-row bg-green-50 font-semibold"
                : "";

            const badge = isCheapest
                ? `
                    <span class="best-deal-badge">
                        ★ BEST DEAL
                    </span>
                  `
                : "";

            const differenceHTML =
                !isCheapest && hasValidPrice && cheapestPrice > 0
                    ? `
                        <span class="price-difference">
                            +₹${priceDifference.toLocaleString("en-IN")} more
                        </span>
                      `
                    : "";

            const storeLink = getSafeStoreLink(
                store.link,
                currentProduct.name
            );

            return `

                <tr class="${rowClass}">

                    <td class="px-4 py-3">

                        ${escapeHTML(store.name)}

                        ${badge}

                    </td>

                    <td class="px-4 py-3 deal-price-cell">

                        <span class="deal-price">

                            ${hasValidPrice
                                ? `₹${storePrice.toLocaleString("en-IN")}`
                                : "Price unavailable"
                            }

                        </span>

                        ${differenceHTML}

                    </td>

                    <td class="px-4 py-3">

                        ${escapeHTML(
                            store.delivery || "Not available"
                        )}

                    </td>

                    <td class="px-4 py-3">

                        ${escapeHTML(
                            store.rating || "N/A"
                        )}

                    </td>

                    <td class="px-4 py-3">

                        <a
                            href="${storeLink}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="deal-link"
                        >
                            View Deal
                        </a>

                    </td>

                </tr>

            `;

        }).join("");


    /* CALCULATE SAVINGS */

    const savings =
        highestPrice - cheapestPrice;

    const savingsDisplay = document.getElementById(
        "savings-display"
    );

    if (savingsDisplay) {

        savingsDisplay.innerHTML = `

            <span class="savings-label">
                Maximum Savings
            </span>

            <strong>
                ₹${savings.toLocaleString("en-IN")}
            </strong>

        `;

    }

}


/* ==================================================
   11. AI SMART SUMMARY
================================================== */

function updateAISummary(product) {

    if (
        !product.stores ||
        product.stores.length === 0
    ) {
        return;
    }

    const prices =
        product.stores
            .map(store => Number(store.price))
            .filter(price =>
                Number.isFinite(price) && price > 0
            );

    if (prices.length === 0) {
        return;
    }

    const lowestPrice = Math.min(...prices);

    const highestPrice = Math.max(...prices);

    const savings = highestPrice - lowestPrice;

    const cheapestStore =
        product.stores.find(
            store =>
                Number(store.price) === lowestPrice
        );


    /* UPDATE SUMMARY PARAGRAPH */

    const summaryParagraph =
        document.querySelector(
            "#ai-summary p"
        );

    if (summaryParagraph && cheapestStore) {

        summaryParagraph.textContent =

            `${product.name} is available at different prices. ` +

            `The lowest listed price is ₹${lowestPrice.toLocaleString("en-IN")} ` +

            `at ${cheapestStore.name}. ` +

            `You could save up to ₹${savings.toLocaleString("en-IN")} ` +

            `compared with the highest listed price.`;

    }


    /* UPDATE SUMMARY LIST */

    const verdictList =
        document.querySelector(
            "#ai-summary ul"
        );

    if (verdictList && cheapestStore) {

        verdictList.innerHTML = `

            <li>

                <strong>Best Price:</strong>

                ₹${lowestPrice.toLocaleString("en-IN")}

                at ${escapeHTML(cheapestStore.name)}

            </li>

            <li>

                <strong>Maximum Difference:</strong>

                ₹${savings.toLocaleString("en-IN")}

            </li>

            <li>

                <strong>Recommendation:</strong>

                Compare delivery and seller details before buying.

            </li>

        `;

    }

}


/* ==================================================
   12. PRODUCT NOT FOUND
================================================== */

function showNoProductFound() {

    if (productTitle) {

        productTitle.textContent =
            "Product Not Found";

    }

    if (comparisonResults) {

        comparisonResults.innerHTML = `

            <tr>

                <td colspan="5" class="text-center py-4">

                    No matching product found.
                    Try another product name.

                </td>

            </tr>

        `;

    }

    const summaryParagraph =
        document.querySelector(
            "#ai-summary p"
        );

    if (summaryParagraph) {

        summaryParagraph.textContent =

            "We couldn't find this product in our current demo database. Please try another search.";

    }

}


/* ==================================================
   13. SAFE STORE LINKS
================================================== */

function getSafeStoreLink(link, productName) {

    const fallbackLink =

        `https://www.google.com/search?q=${encodeURIComponent(productName)}`;

    if (!link) {

        return fallbackLink;

    }

    try {

        const url = new URL(link);

        const allowedDomains = [

            "amazon.in",

            "flipkart.com"

        ];

        const isAllowed =
            allowedDomains.some(domain =>

                url.hostname === domain ||

                url.hostname.endsWith("." + domain)

            );

        if (
            url.protocol === "https:" &&
            isAllowed
        ) {

            return url.href;

        }

        return fallbackLink;

    } catch (error) {

        return fallbackLink;

    }

}


/* ==================================================
   14. ESCAPE HTML
================================================== */

function escapeHTML(value) {

    return String(value ?? "").replace(

        /[&<>"']/g,

        character => ({

            "&": "&amp;",

            "<": "&lt;",

            ">": "&gt;",

            '"': "&quot;",

            "'": "&#39;"

        })[character]

    );

}


/* ==================================================
   15. ANALYZE BUTTON EVENT
================================================== */

if (analyzeButton) {

    analyzeButton.addEventListener(
        "click",
        analyzeProduct
    );

}


/* ==================================================
   16. ENTER KEY EVENT
================================================== */

if (productSearch) {

    productSearch.addEventListener(
        "keydown",
        function(event) {

            if (event.key === "Enter") {

                analyzeProduct();

            }

        }
    );

}


/* ==================================================
   17. INITIALIZATION
================================================== */

loadAllProducts();

console.log("TetraBrains AI frontend loaded.");

console.log("Backend API:", API_URL);

console.log("Product catalog enabled.");

console.log("Search, filtering, sorting and comparison enabled.");

console.log("Best Deal highlighting enabled.");
