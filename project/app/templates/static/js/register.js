// Registration and authentication functionality
let captchaAnswer = 0;
let captchaAnswerSignin = 0;
let pendingUser = null;
let isSignupFlow = true;

document.addEventListener('DOMContentLoaded', function() {
    generateCaptcha();
    generateCaptchaSignin();
});

function showTab(tabName) {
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

function generateCaptcha() {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    const operation = Math.random() > 0.5 ? '+' : '-';
    
    if (operation === '+') {
        captchaAnswer = a + b;
    } else {
        // Ensure no negative results
        if (a < b) {
            captchaAnswer = b - a;
            document.getElementById('captcha-question').textContent = `${b} - ${a}`;
        } else {
            captchaAnswer = a - b;
            document.getElementById('captcha-question').textContent = `${a} - ${b}`;
        }
    }
    
    if (operation === '+') {
        document.getElementById('captcha-question').textContent = `${a} + ${b}`;
    }
    
    document.getElementById('captcha-answer').value = '';
}

function generateCaptchaSignin() {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    const operation = Math.random() > 0.5 ? '+' : '-';
    
    if (operation === '+') {
        captchaAnswerSignin = a + b;
    } else {
        // Ensure no negative results
        if (a < b) {
            captchaAnswerSignin = b - a;
            document.getElementById('captcha-question-signin').textContent = `${b} - ${a}`;
        } else {
            captchaAnswerSignin = a - b;
            document.getElementById('captcha-question-signin').textContent = `${a} - ${b}`;
        }
    }
    
    if (operation === '+') {
        document.getElementById('captcha-question-signin').textContent = `${a} + ${b}`;
    }
    
    document.getElementById('captcha-answer-signin').value = '';
}

async function handleSignup() {
    //event.preventDefault();
    
    const nick = document.getElementById('user_nick').value;
    const email = document.getElementById('user_email').value;
    const password = document.getElementById('user_password').value;
    const confirmPassword = document.getElementById('user_confirm_password').value;
    const userCaptchaAnswer = parseInt(document.getElementById('captcha-answer').value);
    
    // Validation
    const errors = [];
    
    if (password !== confirmPassword) {
        errors.push('Passwords do not match');
    }
    
    if (password.length < 6) {
        errors.push('Password must be at least 6 characters');
    }
    
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    if (!emailRegex.test(email)) {
        errors.push('Please enter a valid email address (e.g., user@example.com)');
    }
    
    if (users.some(user => user.nickname === nickname)) {
        errors.push('Nickname already exists');
    }
    
    if (userCaptchaAnswer !== captchaAnswer) {
        errors.push('Incorrect captcha answer');
        generateCaptcha();
    }
    
    if (errors.length > 0) {
        showErrors(errors);
        return;
    }


            
    const response = await fetch('/users/register', {
        method: 'POST',
        headers: { "Accept": "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ 
                nickname:nick,
                email:email, 
                password:password
        })                
    });
    if (response.ok) {
        const data = await response.json();
        //alert('Registration successful! Please sign in.');
        pendingUser = user;
        isSignupFlow = true;
        show2FA(user.email);

        //showTab('signin');
    } else {
        const errorData = await response.json();
        alert('Error: ' + (errorData.detail || 'Registration failed'));
    }
            
}


async function handleSignin(event) {
    event.preventDefault();
    
    const form = event.target;
    
    const formData = new FormData(form);
    const email = formData.get('email');
    const password = formData.get('password');
    const userCaptchaAnswer = parseInt(document.getElementById('captcha-answer-signin').value);
    
    // Validation
    const errors = [];
    
    // Captcha validation
    if (userCaptchaAnswer !== captchaAnswerSignin) {
        errors.push('Incorrect captcha answer');
        generateCaptchaSignin();
    }
    if (password.length < 6) {
        errors.push('Password must be at least 6 characters');
    }
    
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    if (!emailRegex.test(email)) {
        errors.push('Please enter a valid email address (e.g., user@example.com)');
    }
    
    if (errors.length > 0) {
        showErrors(errors);
        return;
    }

    try {
        const response = await fetch('/users/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();

        if (response.ok) {
            const user = data.user; // Assuming the backend returns user data
            if (user.status === "blocked") {
                alert('YOUR ACCOUNT WAS BLOCKED DUE TO SUSPICIOUS ACTIVITY');
                return;
            }
            pendingUser = user;
            isSignupFlow = false;
            show2FA(email);
        } else {
            console.log('Server error:', data);
            showErrors(data.detail ? [data.detail] : ['Invalid credentials']);
        }
    } catch (error) {
        console.error('Error:', error);
        showErrors(['An unexpected error occurred. Please try again.']);
    }
}

function show2FA(email) {
    document.getElementById('auth-form').classList.add('hidden');
    document.getElementById('twofa-form').classList.remove('hidden');
    document.getElementById('user-email').textContent = email;
    document.getElementById('verification-code').value = '';
}

async function handleVerification(event) {
    event.preventDefault();
    
    const code = document.getElementById('verification-code').value;
    
    if (code !== '123456') {
        showErrors(['Invalid verification code. Use 123456 for demo.']);
        return;
    }
    
    
    // Login the user
    if (login(pendingUser)) {
        // Redirect based on user type
        if (pendingUser.isAdmin) {
            window.location.href = 'admin';
        } else {
            window.location.href = 'account';
        }
    }
}

function goBackToAuth() {
    document.getElementById('twofa-form').classList.add('hidden');
    document.getElementById('auth-form').classList.remove('hidden');
    pendingUser = null;
}

function showErrors(errors) {
    // Remove existing error alerts
    document.querySelectorAll('.alert-danger').forEach(alert => alert.remove());
    
    // Add new error alert
    const errorDiv = document.createElement('div');
    errorDiv.className = 'alert alert-danger';
    errorDiv.innerHTML = errors.map(error => `<div>${error}</div>`).join('');
    
    const form = document.querySelector('.tab-content.active form');
    form.insertBefore(errorDiv, form.firstChild);
}