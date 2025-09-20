// home.js - Функционал главной страницы
import { getCarOffers, getCarById, formatPrice, formatNumber, loadData } from './data.js';




function setupFilters() {
    const filterElements = [
        'search-input', 'brand-filter', 'body-filter', 'drive-filter',
        'min-price', 'max-price', 'min-power', 'max-power'
    ];
    
    filterElements.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('input', loadAllOffers);
            element.addEventListener('change', loadAllOffers);
        }
    });
}

function setupSearch() {
    const searchInput = document.getElementById('search-input');
    const searchButton = document.querySelector('.search-btn');
    
    if (searchInput) {
        searchInput.addEventListener('input', loadAllOffers);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                loadAllOffers();
            }
        });
    }
    
    if (searchButton) {
        searchButton.addEventListener('click', loadAllOffers);
    }
}


function clearFilters() {
    document.getElementById('search-input').value = '';
    document.getElementById('brand-filter').value = '';
    document.getElementById('body-filter').value = '';
    document.getElementById('drive-filter').value = '';
    document.getElementById('min-price').value = '';
    document.getElementById('max-price').value = '';
    document.getElementById('min-power').value = '';
    document.getElementById('max-power').value = '';
    loadAllOffers();
}

function viewCar(carId) {
    localStorage.setItem('selectedCarId', carId);
    window.location.href = 'car-detail';
}