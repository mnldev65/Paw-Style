const btnNavBar = document.querySelector('.btn-navBar')

btnNavBar.addEventListener('click', function signUp() {
    window.location.href = '../Html/SignUp.html';
})

const products = [
    {
        title: "Premium Leather Dog Collar",
        price: 34.99,
        discount: "15% OFF",
        image: "https://i.pinimg.com/736x/7b/76/0f/7b760f0edc08c9372bbc4f167d15fa82.jpg"
    },
    {
        title: "Orthopedic Memory Foam Bed",
        price: 89.99,
        discount: "Free Shipping",
        image: "https://i.pinimg.com/736x/13/57/dc/1357dc0d0edb8ae08db097a5a36129b2.jpg"
    },
    {
        title: "Modern Wood Scratching Post",
        price: 45.95,
        discount: "Best Seller",
        image: "https://images.unsplash.com/photo-1545249390-6bdfa286032f?auto=format&fit=crop&w=500&q=80"
    },
    {
        title: "Interactive Feather Wand Toy",
        price: 12.99,
        discount: "Save $2.00",
        image: "https://i.pinimg.com/1200x/95/af/3d/95af3d9c17913e25b7cc6afd5845652e.jpg"
    },
    {
        title: "Durable Rubber Chew Toy",
        price: 14.99,
        discount: "10% OFF",
        image: "https://i.pinimg.com/736x/eb/52/6b/eb526b4dbf368bf5560481f022d0595b.jpg"
    },
    {
        title: "Brain Teaser Pet Puzzle Box",
        price: 24.95,
        discount: "New Arrival",
        image: "https://i.pinimg.com/736x/7d/c8/75/7dc875d0feb02c9047d2aa8a0f1eaa4c.jpg"
    },
    {
        title: "Organic Lavender Pet Shampoo",
        price: 17.99,
        discount: "Top Rated",
        image: "https://i.pinimg.com/1200x/94/d2/fe/94d2fe0feacecc6f15f0ad29c16203df.jpg"
    },
    {
        title: "Professional Deshedding Brush",
        price: 22.49,
        discount: "Best Seller",
        image: "https://i.pinimg.com/736x/b3/5e/0a/b35e0a7cfc75b63f342150bc82f66539.jpg"
    }
];

function formatPrice(price) {
    return price.toLocaleString('en-US', {
        style: 'currency', 
        currency: 'USD'
    })
}

function createProductsCard(product) {
    return `
        <div class="product-card">
                    <img 
                        src="${product.image}" 
                        alt="${product.title}" class="product-image">
                    <h3 class="product-title">
                        ${product.title}
                    </h3>
                    <div class="product-price">
                        ${formatPrice(product.price)}
                    </div>
                    <div class="product-discount">
                        ${product.discount}
                    </div>
                    <button class="product-btn">
                        Add to Cart
                    </button>
                </div>
    `
}

function renderProduct(products) {
    const grid = document.getElementById('productsGrid')
    grid.innerHTML = products.map(createProductsCard).join('')
}

function searchProducts() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase()

    const filteredProducts = products.filter(product => product.title.toLowerCase().includes(searchInput))

    renderProduct(filteredProducts
        
    )
}

document.addEventListener('DOMContentLoaded', () => {
    renderProduct(products)
    
    document.getElementById('searchBtn').addEventListener('click', searchProducts)
})