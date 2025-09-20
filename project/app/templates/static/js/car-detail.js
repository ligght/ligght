// Car detail page functionality
let currentCar = null;
let isFavorite = false;

document.addEventListener('DOMContentLoaded', function() {
    loadCarDetail();
    setupSearch();
});

function loadCarDetail() {
    const carId = localStorage.getItem('selectedCarId');
    if (!carId) {
        window.location.href = 'index.html';
        return;
    }
    
    currentCar = getCarById(carId);
    if (!currentCar) {
        alert('Car not found');
        window.location.href = 'index.html';
        return;
    }
    
    // Update page title
    document.title = `${currentCar.title} - AutoShop`;
    
    // Load car details
    loadCarImages();
    loadCarSpecs();
    loadCarDescription();
    loadSellerInfo();
    loadListingDetails();
}

function loadCarImages() {
    if (!currentCar) return;
    
    const mainImage = document.getElementById('main-image');
    const thumbnails = document.getElementById('image-thumbnails');
    const statusBadge = document.getElementById('car-status');
    
    // Main image
    if (currentCar.images && currentCar.images.length > 0) {
        mainImage.innerHTML = `<img src="${currentCar.images[0]}" alt="${currentCar.title}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px 8px 0 0;">`;
        
        // Thumbnails
        if (currentCar.images.length > 1) {
            thumbnails.innerHTML = currentCar.images.map((image, index) => `
                <button onclick="changeMainImage('${image}')" style="width: 60px; height: 45px; border: 2px solid ${index === 0 ? '#007bff' : 'transparent'}; border-radius: 4px; overflow: hidden; background: none; cursor: pointer;">
                    <img src="${image}" alt="View ${index + 1}" style="width: 100%; height: 100%; object-fit: cover;">
                </button>
            `).join('');
        }
    }
    
    // Status badge
    statusBadge.textContent = currentCar.status;
    statusBadge.className = `status-badge status-${currentCar.status}`;
}

function loadCarSpecs() {
    if (!currentCar) return;
    
    // Price
    document.getElementById('car-price').textContent = formatPrice(currentCar.price);
    
    // Quick specs in sidebar
    document.getElementById('quick-specs').innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.25rem;">
            <span>📅</span>
            <span>${currentCar.year}</span>
        </div>
        <div style="display: flex; align-items: center; gap: 0.25rem;">
            <span>🏃</span>
            <span>${formatNumber(currentCar.odometer)} km</span>
        </div>
        <div style="display: flex; align-items: center; gap: 0.25rem;">
            <span>⚡</span>
            <span>${currentCar.power} hp</span>
        </div>
        <div style="display: flex; align-items: center; gap: 0.25rem;">
            <span>🔧</span>
            <span>${currentCar.drive}</span>
        </div>
    `;
    
    // Detailed specifications
    document.getElementById('specifications').innerHTML = `
        <div style="display: flex; justify-content: space-between;">
            <span style="color: #666;">Year:</span>
            <span>${currentCar.year}</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
            <span style="color: #666;">Mileage:</span>
            <span>${formatNumber(currentCar.odometer)} km</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
            <span style="color: #666;">Power:</span>
            <span>${currentCar.power} hp</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
            <span style="color: #666;">Body Type:</span>
            <span>${currentCar.bodyType}</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
            <span style="color: #666;">Drive:</span>
            <span>${currentCar.drive}</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
            <span style="color: #666;">Transmission:</span>
            <span>${currentCar.transmission || 'Automatic'}</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
            <span style="color: #666;">Fuel Type:</span>
            <span>${currentCar.fuelType || 'Gasoline'}</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
            <span style="color: #666;">Color:</span>
            <span>${currentCar.color || 'Black'}</span>
        </div>
    `;
    
    // Features
    const features = [
        'Leather seats', 'Navigation system', 'Backup camera', 
        'Bluetooth', 'Climate control', 'Heated seats'
    ];
    
    document.getElementById('features').innerHTML = features.map(feature => 
        `<span class="badge badge-secondary">${feature}</span>`
    ).join('');
    
    // Additional info
    document.getElementById('additional-info').innerHTML = `
        <p><strong>VIN:</strong> WBA3B1C50DF123456</p>
        <p><strong>Location:</strong> ${currentCar.location || 'Moscow, Russia'}</p>
    `;
}

function loadCarDescription() {
    if (!currentCar) return;
    
    document.getElementById('car-description').textContent = currentCar.description;
}

function loadSellerInfo() {
    if (!currentCar) return;
    
    const seller = getUserById(currentCar.ownerId);
    if (!seller) return;
    
    document.getElementById('seller-initials').textContent = seller.nickname.slice(0, 2).toUpperCase();
    document.getElementById('seller-nickname').textContent = seller.nickname;
    document.getElementById('seller-location').textContent = seller.location || 'Moscow, Russia';
    
    // Calculate seller rating
    const sellerReviews = getReviewsByUserId(seller.id);
    const avgRating = sellerReviews.length > 0 
        ? (sellerReviews.reduce((sum, review) => sum + review.rating, 0) / sellerReviews.length).toFixed(1)
        : '4.8';
    document.getElementById('seller-rating').textContent = `${avgRating}/5 (${sellerReviews.length} reviews)`;
}

function loadListingDetails() {
    if (!currentCar) return;
    
    document.getElementById('listing-date').textContent = formatDate(currentCar.createdAt);
}

function changeMainImage(imageUrl) {
    const mainImage = document.getElementById('main-image');
    mainImage.innerHTML = `<img src="${imageUrl}" alt="${currentCar.title}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px 8px 0 0;">`;
    
    // Update thumbnail borders
    const thumbnails = document.querySelectorAll('#image-thumbnails button');
    thumbnails.forEach((thumb, index) => {
        const img = thumb.querySelector('img');
        if (img && img.src === imageUrl) {
            thumb.style.border = '2px solid #007bff';
        } else {
            thumb.style.border = '2px solid transparent';
        }
    });
}

function toggleFavorite() {
    isFavorite = !isFavorite;
    const favoriteBtn = document.getElementById('favorite-btn');
    favoriteBtn.textContent = isFavorite ? '❤️' : '🤍';
}

function contactSeller() {
    if (!currentUser) {
        alert('Please sign in to contact the seller');
        window.location.href = 'register.html';
        return;
    }
    
    alert('Opening message thread with seller...');
}

function callSeller() {
    if (!currentUser) {
        alert('Please sign in to view seller contact information');
        window.location.href = 'register.html';
        return;
    }
    
    alert('Seller phone number: +7 (999) 123-45-67');
}

function viewSeller() {
    if (!currentCar) return;
    
    localStorage.setItem('selectedUserId', currentCar.ownerId);
    window.location.href = 'user-profile.html';
}

function goBack() {
    window.history.back();
}

function setupSearch() {
    const searchInput = document.getElementById('search-input');
    const searchButton = document.querySelector('.search-btn');
    
    if (searchInput && searchButton) {
        const performSearch = () => {
            const query = searchInput.value.trim();
            if (query) {
                // In a real app, this would redirect to home with search parameters
                localStorage.setItem('searchQuery', query);
                window.location.href = 'index.html';
            }
        };
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        searchButton.addEventListener('click', performSearch);
    }
}