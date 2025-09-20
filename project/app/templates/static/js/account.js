// Account page functionality
document.addEventListener('DOMContentLoaded', function() {
    if (!requireAuth()) return;
    
    loadUserProfile();
    loadUserOffers();
    loadUserReviews();
});

function loadUserProfile() {
    if (!currentUser) return;
    
    document.getElementById('user-initials').textContent = currentUser.nickname.slice(0, 2).toUpperCase();
    document.getElementById('user-nickname').textContent = currentUser.nickname;
    document.getElementById('user-email').textContent = currentUser.email;
    document.getElementById('user-phone').textContent = currentUser.phone || '+7 (999) 123-45-67';
    document.getElementById('user-location').textContent = currentUser.location || 'Moscow, Russia';
    document.getElementById('user-bio').textContent = currentUser.bio || 'Car enthusiast and dealer with 5+ years of experience';
    
    // Calculate rating
    const userReviews = getReviewsByUserId(currentUser.id);
    const avgRating = userReviews.length > 0 
        ? (userReviews.reduce((sum, review) => sum + review.rating, 0) / userReviews.length).toFixed(1)
        : '0.0';
    document.getElementById('user-rating').textContent = `⭐ ${avgRating}/5 (${userReviews.length} reviews)`;
    
    // Update edit form
    document.getElementById('edit-nickname').value = currentUser.nickname;
    document.getElementById('edit-email').value = currentUser.email;
    document.getElementById('edit-phone').value = currentUser.phone || '+7 (999) 123-45-67';
    document.getElementById('edit-location').value = currentUser.location || 'Moscow, Russia';
    document.getElementById('edit-bio').value = currentUser.bio || 'Car enthusiast and dealer with 5+ years of experience';
}

function loadUserOffers() {
    if (!currentUser) return;
    
    const userOffers = getOffersByUserId(currentUser.id);
    document.getElementById('offers-count').textContent = userOffers.length;
    
    const offersContent = document.getElementById('offers-content');
    
    if (userOffers.length === 0) {
        offersContent.innerHTML = `
            <div class="text-center" style="padding: 2rem;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">🚗</div>
                <p style="color: #666; margin-bottom: 1rem;">You haven't posted any offers yet</p>
                <button class="btn btn-primary">Create Your First Offer</button>
            </div>
        `;
        return;
    }
    
    offersContent.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1rem;">
            ${userOffers.map(offer => `
                <div class="card">
                    <div class="card-content" style="padding: 1rem;">
                        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
                            <h4>${offer.title}</h4>
                            <span class="badge badge-${offer.status === 'open' ? 'success' : 'secondary'}">${offer.status}</span>
                        </div>
                        <p style="font-size: 1.2rem; font-weight: bold; color: #007bff; margin-bottom: 0.5rem;">${formatPrice(offer.price)}</p>
                        <p style="font-size: 0.9rem; color: #666; margin-bottom: 0.5rem;">
                            ${offer.year} • ${formatNumber(offer.odometer)} km • ${offer.power} hp
                        </p>
                        <p style="font-size: 0.9rem; margin-bottom: 1rem;">${offer.description}</p>
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-size: 0.8rem; color: #666;">Posted: ${formatDate(offer.createdAt)}</span>
                            <button class="btn btn-outline btn-sm">Edit</button>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function loadUserReviews() {
    if (!currentUser) return;
    
    const userReviews = getReviewsByUserId(currentUser.id);
    document.getElementById('reviews-count').textContent = userReviews.length;
    
    const reviewsContent = document.getElementById('reviews-content');
    
    if (userReviews.length === 0) {
        reviewsContent.innerHTML = `
            <div class="text-center" style="padding: 2rem;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">⭐</div>
                <p style="color: #666;">No reviews yet</p>
            </div>
        `;
        return;
    }
    
    reviewsContent.innerHTML = userReviews.map(review => `
        <div style="padding: 1rem 0; border-bottom: 1px solid #e0e0e0;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <div class="avatar">
                        <span>${review.fromUserNickname.slice(0, 2).toUpperCase()}</span>
                    </div>
                    <div>
                        <strong>${review.fromUserNickname}</strong>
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
            <p style="font-size: 0.9rem; color: #666; margin-bottom: 0.5rem;">About: ${review.offerTitle}</p>
            <p>${review.comment}</p>
        </div>
    `).join('');
}

function showAccountTab(tabName) {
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

function toggleEdit() {
    const profileView = document.getElementById('profile-view');
    const profileEdit = document.getElementById('profile-edit');
    
    profileView.classList.toggle('hidden');
    profileEdit.classList.toggle('hidden');
}

function saveProfile(event) {
    event.preventDefault();
    
    if (!currentUser) return;
    
    // Update current user data
    currentUser.nickname = document.getElementById('edit-nickname').value;
    currentUser.email = document.getElementById('edit-email').value;
    currentUser.phone = document.getElementById('edit-phone').value;
    currentUser.location = document.getElementById('edit-location').value;
    currentUser.bio = document.getElementById('edit-bio').value;
    
    // Update in localStorage
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // Update the users array (in real app, this would be saved to backend)
    const userIndex = users.findIndex(user => user.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...currentUser };
    }
    
    // Refresh the profile display
    loadUserProfile();
    toggleEdit();
    
    // Show success message
    const successDiv = document.createElement('div');
    successDiv.className = 'alert alert-success';
    successDiv.textContent = 'Profile updated successfully!';
    document.querySelector('.card-content').insertBefore(successDiv, document.querySelector('.card-content').firstChild);
    
    setTimeout(() => {
        successDiv.remove();
    }, 3000);
}