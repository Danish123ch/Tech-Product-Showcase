// Add this at the VERY TOP of work.js
// Global error handler for debugging
window.addEventListener('error', (event) => {
    console.error('Uncaught error:', {
        message: event.message,
        source: event.filename,
        line: event.lineno,
        column: event.colno,
        error: event.error
    });
});

// Catch unhandled promise rejections
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
});

// Global products array - will be populated when product-details.js loads
window.products = window.products || [];

// Safe localStorage wrapper
const safeStorage = {
    getItem: (key) => {
        try {
            return localStorage.getItem(key);
        } catch (e) {
            console.warn('localStorage not available:', e);
            return null;
        }
    },
    setItem: (key, value) => {
        try {
            localStorage.setItem(key, value);
        } catch (e) {
            console.warn('localStorage not available:', e);
        }
    },
    removeItem: (key) => {
        try {
            localStorage.removeItem(key);
        } catch (e) {
            console.warn('localStorage not available:', e);
        }
    }
};

// Function to ensure products are loaded before using them
function ensureProductsLoaded(callback) {
    if (window.products && window.products.length > 0) {
        callback();
    } else {
        // Wait for products to load
        const checkInterval = setInterval(() => {
            if (window.products && window.products.length > 0) {
                clearInterval(checkInterval);
                callback();
            }
        }, 100);
        
        // Timeout after 5 seconds
        setTimeout(() => {
            clearInterval(checkInterval);
            if (!window.products || window.products.length === 0) {
                console.error('Products failed to load');
            }
        }, 5000);
    }
}

// Function to create product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-category', product.category);

    // Fix: Use product.images[0] instead of product.image[0]
    const productImage = product.images ? product.images[0] : (product.image ? product.image[0] : '');
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${productImage}" alt="${product.name}">
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description.substring(0, 80)}...</p>
            <div class="product-price">${product.price}</div>
            <button class="info" onclick="openProductPage(${product.id})">View Info</button>
        </div>
    `;

    return card;
}

// NEW FUNCTION: Open product details in a new webpage
function openProductPage(productId) {
    safeStorage.setItem('selectedProductId', productId);
    safeStorage.setItem('productsData', JSON.stringify(window.products));
    window.location.href = 'product-details.html';
}

// Function to display products
function displayProducts(productsToShow) {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    productsGrid.innerHTML = '';
    
    if (!productsToShow || productsToShow.length === 0) {
        productsGrid.innerHTML = '<div style="text-align:center; padding:40px;">No products found</div>';
        return;
    }

    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Filter products by category
function filterProducts(category) {
    if (!window.products || window.products.length === 0) return;
    
    if (category === 'all') {
        displayProducts(window.products);
    } else {
        const filtered = window.products.filter(product => product.category === category);
        displayProducts(filtered);
    }

    // Update active button styling
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-category') === category) {
            btn.classList.add('active');
        }
    });
}

// Initialize products when page loads
document.addEventListener('DOMContentLoaded', () => {
    ensureProductsLoaded(() => {
        displayProducts(window.products);
    });
    
    // Load horizontal sections
    if (typeof loadHorizontalSections === 'function') {
        loadHorizontalSections();
    }
    
    // Add event listeners to filter buttons
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', () => {
            const category = button.getAttribute('data-category');
            filterProducts(category);
        });
    });
});

// ============================================
// BACKGROUND SLIDER FOR HERO SECTION
// ============================================

let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.slider-dot');
let slideInterval;

function showSlide(index) {
    if (slides.length === 0) return;
    
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    
    currentSlide = index;
    
    if (slides[currentSlide]) slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) dots[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
    resetInterval();
}

function goToSlide(index) {
    showSlide(index);
    resetInterval();
}

function resetInterval() {
    if (slideInterval) clearInterval(slideInterval);
    if (slides.length > 0) {
        slideInterval = setInterval(() => {
            nextSlide();
        }, 3000);
    }
}

// Initialize slider
if (slides.length > 0) {
    showSlide(0);
    slideInterval = setInterval(() => {
        nextSlide();
    }, 3000);
}

// Navigate to category page
function navigateToCategory(category) {
    safeStorage.setItem('selectedCategory', category);
    safeStorage.setItem('allProducts', JSON.stringify(window.products));
    window.location.href = 'category-page.html';
}

// Function to create horizontal scroll product cards
function createHorizontalProductCard(product) {
    const productImage = product.images ? product.images[0] : (product.image ? product.image[0] : '');
    
    const card = document.createElement('div');
    card.className = 'scroll-product-card';
    
    card.innerHTML = `
        <div class="scroll-product-image">
            <img src="${productImage}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/250x180?text=${encodeURIComponent(product.name)}'">
        </div>
        <div class="scroll-product-info">
            <h4 class="scroll-product-name">${product.name}</h4>
            <p class="scroll-product-description">${product.description.substring(0, 60)}...</p>
            <div class="scroll-product-price">${product.price}</div>
            <button class="scroll-info-btn" onclick="openProductPage(${product.id})">View Info</button>
        </div>
    `;
    
    return card;
}

// Function to load horizontal sections
function loadHorizontalSections() {
    if (!window.products || window.products.length === 0) {
        setTimeout(loadHorizontalSections, 500);
        return;
    }
    
    const laptops = window.products.filter(p => p.category === 'laptop').slice(0, 5);
    const audio = window.products.filter(p => p.category === 'audio').slice(0, 5);
    const cameras = window.products.filter(p => p.category === 'camera').slice(0, 5);
    
    const laptopScroll = document.getElementById('laptopScroll');
    if (laptopScroll) {
        laptopScroll.innerHTML = '';
        laptops.forEach(product => laptopScroll.appendChild(createHorizontalProductCard(product)));
    }
    
    const audioScroll = document.getElementById('audioScroll');
    if (audioScroll) {
        audioScroll.innerHTML = '';
        audio.forEach(product => audioScroll.appendChild(createHorizontalProductCard(product)));
    }
    
    const cameraScroll = document.getElementById('cameraScroll');
    if (cameraScroll) {
        cameraScroll.innerHTML = '';
        cameras.forEach(product => cameraScroll.appendChild(createHorizontalProductCard(product)));
    }
}

// ============================================
// GLOBAL SEARCH FUNCTIONALITY
// ============================================

function getSearchProducts() {
    if (!window.products) return [];
    const unique = [];
    const seenIds = new Set();
    for (const p of window.products) {
        if (!seenIds.has(p.id)) {
            seenIds.add(p.id);
            unique.push(p);
        }
    }
    return unique;
}

function performGlobalSearch() {
    const input = document.getElementById('globalSearchInput');
    if (!input) return;
    
    const searchTerm = input.value.toLowerCase().trim();
    const dropdown = document.getElementById('searchDropdown');
    
    if (searchTerm === '') {
        if (dropdown) dropdown.classList.remove('show');
        return;
    }
    
    const allProducts = getSearchProducts();
    const results = allProducts.filter(product => {
        return product.name.toLowerCase().includes(searchTerm) ||
               product.description.toLowerCase().includes(searchTerm) ||
               product.category.toLowerCase().includes(searchTerm);
    });
    
    if (!dropdown) return;
    
    if (results.length === 0) {
        dropdown.textContent = '';
        const noResultsDiv = document.createElement('div');
        noResultsDiv.className = 'search-no-results';
        noResultsDiv.textContent = `🔍 No products found for "${searchTerm}"`;
        dropdown.appendChild(noResultsDiv);
    } else {
        dropdown.textContent = '';
        const topResults = results.slice(0, 5);
        
        topResults.forEach(product => {
            const productImage = product.images ? product.images[0] : '';
            const resultItem = document.createElement('div');
            resultItem.className = 'search-result-item';
            resultItem.onclick = () => goToProduct(product.id);
            resultItem.innerHTML = `
                <img src="${productImage}" alt="${product.name}" class="search-result-image">
                <div class="search-result-info">
                    <div class="search-result-name"></div>
                    <div class="search-result-category"></div>
                </div>
                <div class="search-result-price"></div>
            `;
            resultItem.querySelector('.search-result-name').textContent = product.name;
            resultItem.querySelector('.search-result-category').textContent = product.category.toUpperCase();
            resultItem.querySelector('.search-result-price').textContent = product.price;
            dropdown.appendChild(resultItem);
        });
        
        if (results.length > 5) {
            const viewAllDiv = document.createElement('div');
            viewAllDiv.className = 'search-view-all';
            viewAllDiv.textContent = `View all ${results.length} results →`;
            viewAllDiv.onclick = () => viewAllSearchResults(searchTerm);
            dropdown.appendChild(viewAllDiv);
        }
    }
    
    dropdown.classList.add('show');
}

function handleGlobalSearch(event) {
    if (event.key === 'Enter') {
        const searchTerm = event.target.value.toLowerCase().trim();
        if (searchTerm) {
            viewAllSearchResults(searchTerm);
        }
    } else {
        performGlobalSearch();
    }
}

function goToProduct(productId) {
    safeStorage.setItem('selectedProductId', productId);
    safeStorage.setItem('productsData', JSON.stringify(window.products));
    window.location.href = 'product-details.html';
}

function viewAllSearchResults(searchTerm) {
    safeStorage.setItem('globalSearchTerm', searchTerm);
    window.location.href = 'products.html?search=' + encodeURIComponent(searchTerm);
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const searchContainer = document.querySelector('.nav-search');
    const dropdown = document.getElementById('searchDropdown');
    
    if (searchContainer && !searchContainer.contains(event.target)) {
        if (dropdown) dropdown.classList.remove('show');
    }
});

// Compact Contact Form Submission
function submitCompactForm(event) {
    event.preventDefault();
    
    const name = document.getElementById('compactName');
    const email = document.getElementById('compactEmail');
    const message = document.getElementById('compactMessage');
    
    if (!name || !email || !message) return;
    
    if (!name.value || !email.value || !message.value) {
        alert('Please fill in all fields');
        return;
    }
    
    const form = document.querySelector('.contact-compact-right form');
    const successDiv = document.getElementById('compactSuccess');
    
    if (form) form.style.display = 'none';
    if (successDiv) successDiv.style.display = 'block';
    
    setTimeout(() => {
        if (form) form.style.display = 'block';
        if (successDiv) successDiv.style.display = 'none';
        if (document.getElementById('compactContactForm')) {
            document.getElementById('compactContactForm').reset();
        }
    }, 3000);
}

// Remove the duplicate products array from work.js (keep only in product-details.js)