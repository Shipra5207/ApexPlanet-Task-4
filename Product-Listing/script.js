
const products = [
    { name: "Laptop", category: "Electronics", price: 55000, rating: 4.8 },
    { name: "Headphones", category: "Electronics", price: 2000, rating: 4.5 },
    { name: "Smart Watch", category: "Electronics", price: 3500, rating: 4.2 },
    { name: "T-Shirt", category: "Fashion", price: 800, rating: 4.1 },
    { name: "Shoes", category: "Fashion", price: 2500, rating: 4.7 },
    { name: "Jacket", category: "Fashion", price: 3000, rating: 4.3 },
    { name: "Sunglasses", category: "Accessories", price: 1200, rating: 4.4 },
    { name: "Watch", category: "Accessories", price: 1800, rating: 4.6 },
    { name: "Backpack", category: "Accessories", price: 1500, rating: 4.0 }
];

const productList = document.getElementById("productList");
const categoryFilter = document.getElementById("category");
const maxPriceFilter = document.getElementById("maxPrice");
const sortFilter = document.getElementById("sort");
const resetBtn = document.getElementById("resetBtn");

// Display products
function displayProducts(list) {
    productList.innerHTML = "";

    if (list.length === 0) {
        productList.innerHTML =
            '<p class="no-products">No products found!</p>';
        return;
    }

    list.forEach(function(product) {
        const card = document.createElement("div");
        card.className = "product-card";

        const name = document.createElement("h3");
        name.textContent = product.name;

        const category = document.createElement("p");
        category.textContent = "Category: " + product.category;

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = "₹" + product.price;

        const rating = document.createElement("p");
        rating.textContent = "⭐ Rating: " + product.rating;

        card.append(name, category, price, rating);
        productList.appendChild(card);
    });
}

// Filter and sort products
function filterProducts() {
    let filtered = [...products];

    const category = categoryFilter.value;
    const maxPrice = maxPriceFilter.value;
    const sort = sortFilter.value;

    if (category !== "all") {
        filtered = filtered.filter(function(product) {
            return product.category === category;
        });
    }

    if (maxPrice !== "") {
        filtered = filtered.filter(function(product) {
            return product.price <= Number(maxPrice);
        });
    }

    if (sort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    displayProducts(filtered);
}

// Event listeners
categoryFilter.addEventListener("change", filterProducts);
maxPriceFilter.addEventListener("input", filterProducts);
sortFilter.addEventListener("change", filterProducts);

// Reset filters
resetBtn.addEventListener("click", function() {
    categoryFilter.value = "all";
    maxPriceFilter.value = "";
    sortFilter.value = "default";

    displayProducts(products);
});

// Show all products initially
displayProducts(products);
