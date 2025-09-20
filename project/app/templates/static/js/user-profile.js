// User profile page functionality
let profileUser = null;
let selectedRating = 5;

document.addEventListener('DOMContentLoaded', function() {
    loadUserProfile();
    loadUserOffers();
    loadUserReviews();
    setupRatingStars();
});

function loadUserProfile() {
    const userId = localStorage.getItem('selectedUserId');
    if (!userId) {
        window.location.href = 'index.html';
        return;
    }
    
    profileUser = getUserById(userId);
    if (!profileUser) {
        alert('User not found');
        window.location.href = 'index.html';
        return;
    }
    
    // Update page title
    document.title = `${profileUser.nickname} - AutoShop`;
    
    // Load profile data
    document.getElementById('profile-initials').textContent = profileUser.nickname.slice(0, 2).toUpperCase();
    document.getElementById('profile-nickname').textContent = profileUser.nickname;
    document.getElementById('profile-bio').textContent = profileUser.bio || 'Experienced car dealer with over 10 years in the automotive industry.';
    document.getElementById('profile-location').textContent = profileUser.location || 'Moscow, Russia';
    document.getElementById('join-date').textContent = formatDate(profileUser.joinDate || '2023-01-15');
    
    // Calculate and display rating
    const userReviews = getReviewsByUserId(profileUser.id);
    const avgRating = userReviews.length > 0 
        ? (userReviews.reduce((sum, review) => sum + review.rating, 0) / userReviews.length).toFixed(1)
        : '0.0';
    document.getElementById('profile-rating').innerHTML = `
        <span>⭐</span>
        <span>${avgRating}/5 (${userReviews.length} reviews)</span>
    `;
    
    // Show/hide contact buttons based on current user
    if (currentUser && currentUser.id !== profileUser.id) {
        document.getElementById('contact-buttons').classList.remove('hidden');
        document.getElementById('contact-buttons').style.display = 'flex';
    }
}

function loadUserOffers() {
    if (!profileUser) return;
    
    const userOffers = getOffersByUserId(profileUser.id);
    document.getElementById('offers-count').textContent = userOffers.length;
    document.getElementById('profile-offers').innerHTML = `
        <span>🚗</span>
        <span>${userOffers.length} active offers</span>
    `;
    
    const offersContent = document.getElementById('user-offers-content');
    
    if (userOffers.length === 0) {
        offersContent.innerHTML = `
            <div class="text-center" style="padding: 2rem;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">🚗</div>
                <p style="color: #666;">No active offers</p>
            </div>
        `;
        return;
    }
    
    offersContent.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1rem;">
            ${userOffers.map(offer => `
                <div class="car-card" onclick="viewCarDetail('${offer.id}')">
                    <div class="car-image">
                        ${offer.images[0] ? `<img src="${offer.images[0]}" alt="${offer.title}">` : '🚗'}
                        <div class="status-badge status-${offer.status}">${offer.status}</div>
                    </div>
                    <div class="car-content">
                        <h4>${offer.title}</h4>
                        <p style="font-size: 1.2rem; font-weight: bold; color: #007bff; margin: 0.5rem 0;">${formatPrice(offer.price)}</p>
                        <div style="font-size: 0.9rem; color: #666; margin-bottom: 0.5rem;">
                            <p>${offer.year} • ${formatNumber(offer.odometer)} km</p>
                            <p>${offer.power} hp • ${offer.bodyType}</p>
                        </div>
                        <p style="font-size: 0.9rem; color: #666; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
                            ${offer.description}
                        </p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function loadUserReviews() {
    if (!profileUser) return;
    
    const userReviews = getReviewsByUserId(profileUser.id);
    document.getElementById('reviews-count').textContent = userReviews.length;
    
    const reviewsContent = document.getElementById('user-reviews-content');
    
    if (userReviews.length === 0) {
        reviewsContent.innerHTML = `
            <div class="text-center" style="padding: 2rem;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">⭐</div>
                <p style="color: #666; margin-bottom: 1rem;">No reviews yet</p>
                ${currentUser && currentUser.id !== profileUser.id ? `
                    <button class="btn btn-primary" onclick="showReviewForm()">Be the First to Review</button>
                ` : ''}
            </div>
        `;
        return;
    }
    
    reviewsContent.innerHTML = userReviews.map(review => `
        <div style="padding: 1rem 0; border-bottom: 1px solid #e0e0e0;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <div class="avatar">
                        <span>${review.fromUserNickname.slice(0, 2).toUpperCase()}</span>
                    </div>
                    <div>
                        <h4>${review.fromUserNickname}</h4>
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <div>
                                ${Array(5).fill().map((_, i) => `
                                    <span style="color: ${i < review.rating ? '#ffc107' : '#e0e0e0'};">⭐</span>
                                `).join('')}
                            </div>
                            <span style="font-size: 0.9rem; color: #666;">${review.rating}/5</span>
                        </div>
                    </div>
                </div>
                <span style="font-size: 0.8rem; color: #666;">${formatDate(review.createdAt)}</span>
            </div>
            
            <div style="margin-bottom: 0.5rem;">
                <p style="font-size: 0.9rem; color: #666; margin-bottom: 0.5rem;">
                    About: ${review.offerTitle}
                </p>
                <p>${review.comment}</p>
            </div>
            
            ${review.photos && review.photos.length > 0 ? `
                <div style="display: flex; gap: 0.5rem; margin-top: 0.5rem;">
                    ${review.photos.map(photo => `
                        <div style="width: 60px; height: 60px; border-radius: 4px; overflow: hidden;">
                            <img src="${photo}" alt="Review photo" style="width: 100%; height: 100%; object-fit: cover;">
                        </div>
                    `).join('')}
                </div>
            ` : ''}
        </div>
    `).join('');
}

function showProfileTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Update tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(tabName + '-tab').classList.add('active');
}

function contactUser() {
    if (!currentUser) {
        alert('Please sign in to contact this user');
        window.location.href = 'register';
        return;
    }
    
    alert('Opening message thread...');
}

function showReviewForm() {
    if (!currentUser) {
        alert('Please sign in to leave a review');
        window.location.href = 'register';
        return;
    }
    
    document.getElementById('review-form-card').classList.remove('hidden');
    document.getElementById('review-comment').focus();
}

function hideReviewForm() {
    document.getElementById('review-form-card').classList.add('hidden');
    document.getElementById('review-comment').value = '';
    selectedRating = 5;
    updateRatingStars();
}

function setupRatingStars() {
    updateRatingStars();
}

function setRating(rating) {
    selectedRating = rating;
    updateRatingStars();
}

function updateRatingStars() {
    const stars = document.querySelectorAll('#rating-stars button');
    stars.forEach((star, index) => {
        if (index < selectedRating) {
            star.style.color = '#ffc107';
        } else {
            star.style.color = '#e0e0e0';
        }
    });
}

function submitReview(event) {
    event.preventDefault();
    
    if (!currentUser || !profileUser) return;
    
    const comment = document.getElementById('review-comment').value.trim();
    if (!comment) {
        alert('Please write a comment');
        return;
    }
    
    // In real app, would submit to backend
    const newReview = {
        id: Date.now().toString(),
        fromUserId: currentUser.id,
        fromUserNickname: currentUser.nickname,
        toUserId: profileUser.id,
        offerId: 'general', // For general profile reviews
        offerTitle: 'General Review',
        rating: selectedRating,
        comment: comment,
        photos: [],
        createdAt: new Date().toISOString().split('T')[0]
    };
    
    // Add to reviews array (in real app, this would be saved to backend)
    reviews.push(newReview);
    
    // Reload reviews
    loadUserReviews();
    loadUserProfile(); // Update rating
    
    // Hide form and show success message
    hideReviewForm();
    alert('Review submitted successfully!');
}

function viewCarDetail(carId) {
    localStorage.setItem('selectedCarId', carId);
    window.location.href = 'car-detail';
}