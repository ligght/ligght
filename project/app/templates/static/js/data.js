// Data fetching for the application
let carOffers = [];
let users = [];
let reviews = [];

// Load data from backend on startup
async function loadData() {
    try {
        carOffers = await fetchCarOffers();
        users = await fetchUsers();
        reviews = await fetchReviews();
    } catch (error) {
        console.error('Error loading data from backend:', error);
    }
}

// Fetch car offers from backend
async function fetchCarOffers() {
    try {
        const response = await fetch('/cars/all-offers');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching car offers:', error);
        return [];
    }
}

// Fetch users from backend
async function fetchUsers() {
    try {
        const response = await fetch('/users/all'); // Assuming an endpoint for all users exists; adjust if needed
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching users:', error);
        return [];
    }
}

// Fetch reviews from backend
async function fetchReviews() {
    try {
        const response = await fetch('/reviews/all'); // Assuming an endpoint for all reviews exists; adjust if needed
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching reviews:', error);
        return [];
    }
}

// Utility functions
function formatPrice(price) {
    return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB' }).format(price);
}

function formatNumber(number) {
    return new Intl.NumberFormat('ru-RU').format(number);
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('ru-RU');
}

function getCarById(id) {
    return carOffers.find(car => car.id === id);
}

function getUserById(id) {
    return users.find(user => user.id === id);
}

function getReviewsByUserId(userId) {
    return reviews.filter(review => review.toUserId === userId);
}

function getOffersByUserId(userId) {
    return carOffers.filter(offer => offer.ownerId === userId);
}

// Load data when the script is loaded
loadData();