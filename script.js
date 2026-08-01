const productsDiv = document.getElementById("products");
const loading = document.getElementById("loading");
const message = document.getElementById("message");
const search = document.getElementById("search");
const searchBtn = document.getElementById("searchBtn");

let allProducts = [];


async function getProducts() {

    loading.innerHTML = "Loading Products...";
    message.innerHTML = "";

    try {

        const response = await axios.get("https://dummyjson.com/products");

        allProducts = response.data.products;

        render(allProducts);

        loading.innerHTML = "";

    } catch (error) {

        loading.innerHTML = "";
        message.innerHTML = "Something went wrong!";

    }

}

function render(products) {

    productsDiv.innerHTML = "";

    if (products.length === 0) {

        message.innerHTML = "No Product Found";
        return;

    }

    message.innerHTML = "";

    products.forEach(product => {

        productsDiv.innerHTML += `
        
        <div class="card">

            <img src="${product.thumbnail}" alt="${product.title}">

            <h2>${product.title}</h2>

            <p class="price">💲 Price : $${product.price}</p>

            <p class="rating">⭐ Rating : ${product.rating}</p>

            <p class="category">📦 Category : ${product.category}</p>

        </div>

        `;

    });

}


searchBtn.addEventListener("click", function () {

    let value = search.value.toLowerCase().trim();

    let filteredProducts = allProducts.filter(function (product) {

        return product.title.toLowerCase().includes(value);

    });

    render(filteredProducts);

});


search.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        searchBtn.click();

    }

});


getProducts();