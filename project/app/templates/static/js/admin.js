// Admin page functionality
document.addEventListener('DOMContentLoaded', function() {
    if (!requireAdmin()) return;
    
    loadAdminProfile();
    updateStats();
});

function loadAdminProfile() {
    if (!currentUser || !currentUser.isAdmin) return;
    
    document.getElementById('admin-initials').textContent = currentUser.nickname.slice(0, 2).toUpperCase();
    document.getElementById('admin-nickname').textContent = currentUser.nickname;
    document.getElementById('admin-email').textContent = currentUser.email;
}

function updateStats() {
    document.getElementById('total-users').textContent = users_count;
    document.getElementById('total-offers').textContent = carOffers_count;
    // These would be dynamic in a real app
    document.getElementById('pending-offers').textContent = carOffer_moderation;
    document.getElementById('urgent-issues').textContent = '3';
}

function showAdminTab(tabName) {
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

function approveOffer(offerId) {
    if (confirm('Are you sure you want to approve this offer?')) {
        // In real app, would make API call to approve offer
        console.log('Approving offer:', offerId);
        
        // Remove from pending list
        const offerElement = event.target.closest('[style*="padding: 1rem 0"]');
        if (offerElement) {
            offerElement.remove();
        }
        
        // Show success message
        showAdminMessage('Offer approved successfully!', 'success');
        
        // Update stats
        const pendingCount = parseInt(document.getElementById('pending-offers').textContent);
        document.getElementById('pending-offers').textContent = Math.max(0, pendingCount - 1);
    }
}

function rejectOffer(offerId) {
    if (confirm('Are you sure you want to reject this offer? This action cannot be undone.')) {
        // In real app, would make API call to reject offer
        console.log('Rejecting offer:', offerId);
        
        // Remove from pending list
        const offerElement = event.target.closest('[style*="padding: 1rem 0"]');
        if (offerElement) {
            offerElement.remove();
        }
        
        // Show success message
        showAdminMessage('Offer rejected successfully!', 'success');
        
        // Update stats
        const pendingCount = parseInt(document.getElementById('pending-offers').textContent);
        document.getElementById('pending-offers').textContent = Math.max(0, pendingCount - 1);
    }
}

function approveUser(userId) {
    if (confirm('Are you sure you want to approve this user account?')) {
        // In real app, would make API call to approve user
        console.log('Approving user:', userId);
        
        // Remove from pending list
        const userElement = event.target.closest('[style*="padding: 1rem 0"]');
        if (userElement) {
            userElement.remove();
        }
        
        // Show success message
        showAdminMessage('User account approved successfully!', 'success');
    }
}

function blockUser(userId) {
    const confirmMessage = 'Are you sure you want to block this user account? ' +
                          'If this user is currently logged in, their session will end immediately ' +
                          'and they will see the message: "YOUR ACCOUNT WAS BLOCKED DUE TO SUSPICIOUS ACTIVITY"';
    
    if (confirm(confirmMessage)) {
        // In real app, would make API call to block user
        console.log('Blocking user:', userId);
        
        // Remove from pending list
        const userElement = event.target.closest('[style*="padding: 1rem 0"]');
        if (userElement) {
            userElement.remove();
        }
        
        // Show blocking message simulation
        showAdminMessage('User account blocked successfully! If this was a real account, the user session would end with the blocking message.', 'success');
        
        // Simulate the blocking message that would appear to the blocked user
        setTimeout(() => {
            alert('Demo: If this user was logged in, they would see:\n\n"YOUR ACCOUNT WAS BLOCKED DUE TO SUSPICIOUS ACTIVITY"');
        }, 1000);
    }
}

function showAdminMessage(message, type) {
    // Remove existing messages
    document.querySelectorAll('.admin-message').forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `alert alert-${type} admin-message`;
    messageDiv.textContent = message;
    
    // Insert at top of container
    const container = document.querySelector('.container');
    container.insertBefore(messageDiv, container.firstChild);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}