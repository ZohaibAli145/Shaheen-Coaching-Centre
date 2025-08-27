// Signup Flow JavaScript
let currentSignupStep = 1;
const totalSteps = 3;

// Initialize signup flow
document.addEventListener('DOMContentLoaded', function() {
    updateSignupStep();
    addRealTimeValidation();
});

function changeStep(direction) {
    const currentStepElement = document.getElementById(`step${currentSignupStep}`);
    
    // Validate current step before moving forward
    if (direction > 0 && !validateCurrentStep()) {
        return;
    }
    
    // Hide current step
    currentStepElement.classList.add('hidden');
    
    // Update step number
    currentSignupStep += direction;
    
    // Show new step
    updateSignupStep();
}

function validateCurrentStep() {
    const currentStepElement = document.getElementById(`step${currentSignupStep}`);
    const inputs = currentStepElement.querySelectorAll('input[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateSingleField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function updateSignupStep() {
    // Update progress bar
    const progress = (currentSignupStep / totalSteps) * 100;
    document.getElementById('progressBar').style.width = `${progress}%`;
    document.getElementById('currentStep').textContent = currentSignupStep;
    document.getElementById('stepProgress').textContent = Math.round(progress);
    
    // Update step title
    const titles = {
        1: 'Create Your Account',
        2: 'Secure Your Account',
        3: 'Academic Preferences'
    };
    document.getElementById('stepTitle').textContent = titles[currentSignupStep];
    
    // Show current step
    document.getElementById(`step${currentSignupStep}`).classList.remove('hidden');
    
    // Update navigation buttons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    // Previous button
    if (currentSignupStep === 1) {
        prevBtn.classList.add('hidden');
    } else {
        prevBtn.classList.remove('hidden');
    }
    
    // Next/Submit buttons
    if (currentSignupStep === totalSteps) {
        nextBtn.classList.add('hidden');
        submitBtn.classList.remove('hidden');
    } else {
        nextBtn.classList.remove('hidden');
        submitBtn.classList.add('hidden');
    }
}

// Form validation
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
        } else if (input.type === 'tel') {
            const phoneRegex = /^[\+]?[0-9\-\s\(\)]{10,}$/;
            if (!phoneRegex.test(value)) {
                isValid = false;
                if (showError) showFieldError(input, 'Please enter a valid phone number');
            }
        } else if (input.type === 'password' && value.length < 6) {
            isValid = false;
            if (showError) showFieldError(input, 'Password must be at least 6 characters long');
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

function addRealTimeValidation() {
    const inputs = document.querySelectorAll('input, textarea, select');
    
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

// Handle form submission
document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const email = formData.get('email');
    const password = formData.get('password');
    const fullName = formData.get('fullName');
    const phone = formData.get('phone');
    const currentClass = formData.get('currentClass');
    
    // Get selected subjects
    const subjectCheckboxes = document.querySelectorAll('input[name="subjects"]:checked');
    const subjects = Array.from(subjectCheckboxes).map(cb => cb.value);
    
    try {
        const newUser = {
            fullName: fullName,
            email: email,
            phone: phone,
            password: password,
            role: 'student',
            currentClass: currentClass,
            interestedSubjects: subjects
        };
        
        const savedUser = shaheenDB.createUser(newUser);
        
        // Store signup completion flag
        localStorage.setItem('signupCompleted', 'true');
        localStorage.setItem('pendingUser', JSON.stringify({
            id: savedUser.id,
            email: savedUser.email,
            fullName: savedUser.fullName,
            role: savedUser.role
        }));
        
        showMessage('Account created successfully! Redirecting to login...', 'success');
        
        // Redirect to login page after 2 seconds
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        
    } catch (error) {
        showMessage(error.message, 'error');
    }
});
