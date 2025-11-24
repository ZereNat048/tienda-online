// app.js

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar la tienda virtual
    initStore();
});

function initStore() {
    loadProducts();
    setupEventListeners();
}

function loadProducts() {
    fetch('/data/products.json')
        .then(response => response.json())
        .then(products => {
            displayProducts(products);
        })
        .catch(error => console.error('Error loading products:', error));
}

function displayProducts(products) {
    const productContainer = document.getElementById('product-list');
    productContainer.innerHTML = '';

    products.forEach(product => {
        const productCard = createProductCard(product);
        productContainer.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <div class="product-info">
            <div class="product-title">${product.name}</div>
            <span class="price">S/ ${product.price}</span>
            <button class="btn-cart" data-id="${product.id}">🛒</button>
        </div>
    `;
    return card;
}

function setupEventListeners() {
    document.getElementById('product-list').addEventListener('click', (event) => {
        if (event.target.classList.contains('btn-cart')) {
            const productId = event.target.getAttribute('data-id');
            addToCart(productId);
        }
    });
}

function addToCart(productId) {
    // Lógica para agregar el producto al carrito
    console.log(`Producto ${productId} agregado al carrito`);
}