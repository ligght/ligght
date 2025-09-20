// Authentication system
let currentUser = null;

// Load user from localStorage on page load
document.addEventListener('DOMContentLoaded', function() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateAuthUI();
    }
});

function login(user) {
    if (user.status == "blocked") {
        alert('YOUR ACCOUNT WAS BLOCKED DUE TO SUSPICIOUS ACTIVITY');
        return false;
    }
    
    currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
    updateAuthUI();
    return true;
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateAuthUI();
    // Redirect to home if on protected pages
    const protectedPages = ['account', 'admin'];
    const currentPage = window.location.pathname.split('/').pop();
    if (protectedPages.includes(currentPage)) {
        window.location.href = 'index';
    }
}

function updateAuthUI() {
    const authSection = document.getElementById('auth-section');
    if (!authSection) return;
    
    if (currentUser) {
        authSection.innerHTML = `
            <div class="d-flex align-center gap-2">
                ${currentUser.isAdmin ? `
                    <a href="admin" class="nav-link">🛡️ Admin</a>
                ` : ''}
                <a href="account" class="nav-link">👤 ${currentUser.nickname}</a>
                <button class="btn btn-outline" onclick="logout()">Logout</button>
            </div>
        `;
    } else {
        authSection.innerHTML = `
            <a href="register" class="btn btn-primary">Sign In / Register</a>
        `;
    }
}

function requireAuth() {
    if (!currentUser) {
        alert('Please sign in to access this page');
        window.location.href = 'register';
        return false;
    }
    return true;
}

function requireAdmin() {
    if (!currentUser || !currentUser.isAdmin) {
        alert('Admin access required');
        window.location.href = 'index';
        return false;
    }
    return true;
}