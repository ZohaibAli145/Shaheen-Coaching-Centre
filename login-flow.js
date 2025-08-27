// Login Flow JavaScript
document.addEventListener('DOMContentLoaded', function() {
    addRealTimeValidation();
    
    // Check if user just completed signup
    const signupCompleted = localStorage.getItem('signupCompleted');
    if (signupCompleted) {
        showMessage('Account created successfully! Please login to continue.', 'success');
        localStorage.removeItem('signupCompleted');
    }
});

function addRealTimeValidation() {
    const inputs = document.querySelectorAll('input');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.hasAttribute('required') || this.value.trim()) {
                validateSingleField(this);
            }
        });
        
        input.addEventListener('input', function() {
            this.classList.remove('border-red-500');
            removeFieldError(this);
            
            if (this.value.trim() && validateSingleField(this, false)) {
                this.classList.add('border-green-500');
            } else {
                this.classList.remove('border-green-500');
            }
        });
    });
}

function validateSingleField(input, showError = true) {
    const value = input.value.trim();
    let isValid = true;
    
    if (input.hasAttribute('required') && !value) {
        isValid = false;
        if (showError) showFieldError(input, 'This field is required');
    } else if (value) {
        if (input.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                if (showError) showFieldError(input, 'Please enter a valid email address');
            }
        }
    }
    
    return isValid;
}

function showFieldError(input, message) {
    removeFieldError(input);
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error text-red-500 text-xs mt-1';
    errorDiv.textContent = message;
    input.parentNode.appendChild(errorDiv);
}

function removeFieldError(input) {
    const existingError = input.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

function showMessage(message, type = 'info') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `fixed top-4 right-4 z-50 p-4 rounded-lg text-white max-w-sm ${
        type === 'success' ? 'bg-green-600' : 
        type === 'error' ? 'bg-red-600' : 
        'bg-blue-600'
    }`;
    messageDiv.innerHTML = `
        <div class="flex items-center justify-between">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-white hover:text-gray-200">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.remove();
        }
    }, 5000);
}

// Admin credentials
const adminCredentials = {
    email: 'admin@shaheencoaching.edu.pk',
    password: 'admin123'
};

// Handle form submission
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Validate form
    const inputs = this.querySelectorAll('input[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateSingleField(input)) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showMessage('Please fill in all required fields correctly.', 'error');
        return;
    }
    
    // Check admin credentials
    if (email === adminCredentials.email && password === adminCredentials.password) {
        localStorage.setItem('currentUser', JSON.stringify({
            email: email,
            role: 'admin',
            fullName: 'Administrator'
        }));
        showMessage('Admin login successful! Redirecting to dashboard...', 'success');
        setTimeout(() => {
            window.location.href = 'admin-dashboard.html';
        }, 1500);
        return;
    }
    
    // Check regular user credentials
    const user = shaheenDB.authenticateUser(email, password);
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify({
            id: user.id,
            email: user.email,
            fullName: user.fullName,
            role: user.role
        }));
        showMessage(`Welcome back, ${user.fullName}! Redirecting to main website...`, 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    } else {
        showMessage('Invalid email or password!', 'error');
    }
});
