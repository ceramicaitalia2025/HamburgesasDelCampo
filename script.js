const products = [
    {
        "id": 1,
        "name": "Hamburguesa del repollo",
        "description": "Delicioso pan de la abuela, con fresacas lechugas y tomate chery, totalmente natural y vegatariana",
        "price": 10000,
        "origin": "Colombia"
    },
    {
        "id": 2,
        "name": "Hamburguesa carne de mico",
        "description": "Delicioso pan hecho con maiz del campo, con hojas de plantano y delciosa carne de mico",
        "price": 20000,
        "origin": "Colombia"
    },
    {
        "id": 3,
        "name": "Cheeseburger Clásica",
        "description": "Carne de res, queso cheddar fundido, lechuga, tomate, cebolla, pepinillos y mostaza/kétchup.",
        "price": 30000,
        "origin": "Estados Unidos"
    },
    {
        "id": 4,
        "name": "Oklahoma Onion Burger",
        "description": "Hamburguesa tipo \"smash\" donde las cebollas cortadas finamente se presionan contra la carne mientras se cocina.",
        "price": 33000,
        "origin": "Estados Unidos"
    },
    {
        "id": 5,
        "name": "Islak Burger (Wet Burger)",
        "description": "Una hamburguesa pequeña de carne de res bañada en una salsa de tomate con ajo y cocinada al vapor.",
        "price": 36000,
        "origin": "Turquía"
    },
    {
        "id": 6,
        "name": "Bicky Burger",
        "description": "Carne de cerdo, pollo y res frita, servida con tres salsas especiales (amarilla, naranja y marrón) y cebolla frita.",
        "price": 39000,
        "origin": "Bélgica"
    },
    {
        "id": 7,
        "name": "X-Tudo",
        "description": "Una hamburguesa \"con todo\": carne, queso, jamón, tocino, huevo frito, maíz, guisantes y papas fritas dentro del pan.",
        "price": 42000,
        "origin": "Brasil"
    },
    {
        "id": 8,
        "name": "Chimichurri Burger (Chimi)",
        "description": "Carne picada sazonada, repollo rallado, tomate y salsa \"golf\", servida típicamente en pan de agua.",
        "price": 45000,
        "origin": "Rep. Dominicana"
    },
    {
        "id": 9,
        "name": "Frita Cubana",
        "description": "Carne de res sazonada con pimentón, servida con cebolla picada y \"papitas\" (papas fritas tipo hilo) muy crujientes.",
        "price": 48000,
        "origin": "Cuba"
    },
    {
        "id": 10,
        "name": "KiwiBurger",
        "description": "Carne de res, huevo frito, remolacha (ingrediente clave), tomate, lechuga, queso y mostaza.",
        "price": 51000,
        "origin": "Nueva Zelanda"
    },
    {
        "id": 11,
        "name": "Rice Burger",
        "description": "Una hamburguesa donde el pan tradicional es reemplazado por discos de arroz prensado y ligeramente tostado.",
        "price": 54000,
        "origin": "Japón"
    },
    {
        "id": 12,
        "name": "Butter Burger",
        "description": "Hamburguesa de res servida en un pan generosamente untado con mantequilla derretida.",
        "price": 57000,
        "origin": "Estados Unidos"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    // Simulate loading for better UX
    setTimeout(() => {
        renderProducts(products);
    }, 500);


});

// Removed async fetchProducts as we are using local data to avoid CORS issues on file:// protocol

function renderProducts(products) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = ''; // Clear loading spinner

    products.forEach((product, index) => {
        const card = document.createElement('article');
        card.className = 'product-card';
        // Staggered animation
        card.style.animation = `fadeUp 0.5s ease-out forwards ${index * 0.1}s`;
        card.style.opacity = '0'; // Start invisible for animation

        // Format price to currency
        const formattedPrice = new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            maximumFractionDigits: 0
        }).format(product.price);

        // Use a generic burger image since we don't have individual images per product yet
        const displayImage = 'burger_default.png';

        card.innerHTML = `
            <div class="card-image-container">
                <img src="${displayImage}" alt="${product.name}" class="card-image" loading="lazy">
            </div>
            <div class="card-content">
                <div class="product-header">
                    <h3 class="product-title">${product.name}</h3>
                    <span class="product-price">${formattedPrice}</span>
                </div>
                <div class="product-origin">
                    ${product.origin}
                </div>
                <p class="product-description">${product.description}</p>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    Ordenar Ahora
                </button>
            </div>
        `;

        grid.appendChild(card);
    });
}

function addToCart(id) {
    // Placeholder for cart functionality
    console.log(`Product ${id} added to cart`);
    alert('¡Gracias! Esta función estará disponible pronto.');
}
