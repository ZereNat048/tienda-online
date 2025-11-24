// Este archivo maneja la lógica relacionada con la carga y visualización de productos.

const productContainer = document.getElementById('product-container');

// Función para cargar productos desde un archivo JSON
async function loadProducts() {
    try {
        const response = await fetch('../data/products.json');
        const products = await response.json();
        displayProducts(products);
    } catch (error) {
        console.error('Error al cargar los productos:', error);
    }
}

// Función para mostrar productos en la página
function displayProducts(products) {
    productContainer.innerHTML = ''; // Limpiar el contenedor antes de agregar productos
    products.forEach(product => {
        const productCard = createProductCard(product);
        productContainer.appendChild(productCard);
    });
}

// Función para crear una tarjeta de producto
function createProductCard(product) {
    const card = document.createElement('div');
    card.classList.add('product-card');

    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <div class="product-info">
            <div class="product-title">${product.name}</div>
            <span class="price">S/ ${product.price}</span>
            <span class="old-price">${product.oldPrice ? 'S/ ' + product.oldPrice : ''}</span>
            <span class="discount">${product.discount ? '-' + product.discount + '%' : ''}</span>
            <div class="stars">${'★'.repeat(product.rating)}${'☆'.repeat(5 - product.rating)} <span class="ventas">${product.sales} ventas</span></div>
        </div>
        <div class="card-footer">
            <button class="btn-cart" onclick="addToCart(${product.id})">🛒</button>
        </div>
    `;

    return card;
}

// Función para agregar un producto al carrito
function addToCart(productId) {
    // Lógica para agregar el producto al carrito
    console.log(`Producto ${productId} agregado al carrito`);
}

// Cargar productos al iniciar la página
document.addEventListener('DOMContentLoaded', loadProducts);