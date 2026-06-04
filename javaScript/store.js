const btnNavBar = document.querySelector('.btn-navBar')

btnNavBar.addEventListener('click', function signUp() {
    window.location.href = '../Html/SignUp.html';
})

const products = [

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