// Carousel functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const indicators = document.querySelectorAll('.carousel-indicator');

function showSlide(n) {
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    currentSlide = (n + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function previousSlide() {
    showSlide(currentSlide - 1);
}

function goToSlide(n) {
    showSlide(n);
}

// Auto-advance carousel
setInterval(nextSlide, 5000);

// Modal functionality
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        const modalId = e.target.id;
        closeModal(modalId);
    }
});

// Mobile menu functionality
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuButton = document.querySelector('.mobile-menu-button');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Admin credentials
const adminCredentials = {
    email: 'admin@shaheencoaching.edu.pk',
    password: 'admin123'
};

// Enhanced form validation
function validateForm(formElement) {
    const inputs = formElement.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;
    let firstInvalidField = null;
    
    inputs.forEach(input => {
        let fieldValid = true;
        const value = input.value.trim();
        
        // Check if field is empty
        if (!value) {
            fieldValid = false;
        }
        
        // Additional validation based on input type
        if (value && input.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                fieldValid = false;
                showFieldError(input, 'Please enter a valid email address');
            }
        }
        
        if (value && input.type === 'tel') {
            const phoneRegex = /^[\+]?[0-9\-\s\(\)]{10,}$/;
            if (!phoneRegex.test(value)) {
                fieldValid = false;
                showFieldError(input, 'Please enter a valid phone number');
            }
        }
        
        if (value && input.type === 'password' && value.length < 6) {
            fieldValid = false;
            showFieldError(input, 'Password must be at least 6 characters long');
        }
        
        // Visual feedback
        if (fieldValid) {
            input.classList.remove('border-red-500');
            input.classList.add('border-green-500');
            removeFieldError(input);
        } else {
            input.classList.add('border-red-500');
            input.classList.remove('border-green-500');
            if (!firstInvalidField) {
                firstInvalidField = input;
            }
            isValid = false;
        }
    });
    
    // Focus on first invalid field
    if (firstInvalidField) {
        firstInvalidField.focus();
    }
    
    return isValid;
}

// Show field-specific error message
function showFieldError(input, message) {
    removeFieldError(input);
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error text-red-500 text-xs mt-1';
    errorDiv.textContent = message;
    input.parentNode.appendChild(errorDiv);
}

// Remove field-specific error message
function removeFieldError(input) {
    const existingError = input.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

// Check if email already exists
function emailExists(email) {
    const users = shaheenDB.getAll('users');
    return users.some(user => user.email === email);
}

// Save user using database
function saveUser(userData) {
    return shaheenDB.createUser(userData);
}

// Find user by email and password
function findUser(email, password) {
    return shaheenDB.authenticateUser(email, password);
}

// Handle multi-step signup
function handleSignup(formData) {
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
        
        const savedUser = saveUser(newUser);
        
        // Set user session
        localStorage.setItem('currentUser', JSON.stringify({
            id: savedUser.id,
            email: savedUser.email,
            fullName: savedUser.fullName,
            role: savedUser.role
        }));
        
        // Close signup modal and show welcome message
        closeModal('signupModal');
        showWelcomeMessage(savedUser.fullName);
        
        return true;
    } catch (error) {
        showMessage(error.message, 'error');
        return false;
    }
}

// Handle login
function handleLogin(formData) {
    const email = formData.get('email');
    const password = formData.get('password');
    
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
        return true;
    }
    
    // Check regular user credentials
    const user = findUser(email, password);
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify({
            id: user.id,
            email: user.email,
            fullName: user.fullName,
            role: user.role
        }));
        showMessage(`Welcome back, ${user.fullName}!`, 'success');
        closeModal('loginModal');
        updateUIForLoggedInUser(user);
        return true;
    } else {
        showMessage('Invalid email or password!', 'error');
        return false;
    }
}

// Update UI for logged in user
function updateUIForLoggedInUser(user) {
    // Hide login/signup buttons and show user info
    const loginBtn = document.querySelector('button[onclick="openModal(\'loginModal\')"]');
    const signupBtn = document.querySelector('button[onclick="openModal(\'signupModal\')"]');
    
    if (loginBtn && signupBtn) {
        const userInfo = document.createElement('div');
        userInfo.className = 'flex items-center space-x-4';
        userInfo.innerHTML = `
            <span class="text-sm text-gray-700">Welcome, ${user.fullName}</span>
            <button onclick="logout()" class="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 transition">Logout</button>
        `;
        
        loginBtn.parentNode.replaceChild(userInfo, loginBtn);
        signupBtn.style.display = 'none';
    }
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    showMessage('Logged out successfully!', 'success');
    setTimeout(() => {
        location.reload();
    }, 1000);
}

// Show message function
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
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.remove();
        }
    }, 5000);
}

// Handle form submissions
document.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    // Check if it's login form
    if (form.closest('#loginModal')) {
        if (validateForm(form)) {
            handleLogin(formData);
        }
        return;
    }
    
    // Check if it's multi-step signup form
    if (form.closest('#signupModal')) {
        if (form.id === 'multiStepSignupForm') {
            // Handle multi-step signup submission
            if (validateForm(form)) {
                handleSignup(formData);
            }
        }
        return;
    }
    
    // Handle other forms (enrollment, contact)
    if (validateForm(form)) {
        if (form.closest('#enrollModal')) {
            // Handle enrollment using database
            const enrollmentData = {
                studentName: formData.get('studentName'),
                fatherName: formData.get('fatherName'),
                dateOfBirth: formData.get('dateOfBirth'),
                gender: formData.get('gender'),
                class: formData.get('class'),
                group: formData.get('group'),
                studentPhone: formData.get('studentPhone'),
                parentPhone: formData.get('parentPhone'),
                email: formData.get('email'),
                address: formData.get('address')
            };
            
            // Save enrollment data using database
            shaheenDB.enrollStudent(enrollmentData);
            showMessage('Enrollment form submitted successfully! We will contact you soon.', 'success');
        } else {
            // Handle contact form
            showMessage('Message sent successfully! We will get back to you soon.', 'success');
        }
        
        form.reset();
        
        // Close modal if form is in a modal
        const modal = form.closest('.modal');
        if (modal) {
            closeModal(modal.id);
        }
    } else {
        showMessage('Please fill in all required fields correctly.', 'error');
    }
});

// Add loading animation
function showLoading() {
    const loader = document.createElement('div');
    loader.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    loader.innerHTML = `
        <div class="bg-white rounded-lg p-8 text-center">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p class="text-gray-700">Loading...</p>
        </div>
    `;
    document.body.appendChild(loader);
    
    setTimeout(() => {
        document.body.removeChild(loader);
    }, 2000);
}

// Initialize animations on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.card-hover');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Check for existing user session on page load
function checkUserSession() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (currentUser) {
        updateUIForLoggedInUser(currentUser);
    }
}

// Add real-time validation
function addRealTimeValidation() {
    const inputs = document.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.hasAttribute('required') || this.value.trim()) {
                validateSingleField(this);
            }
        });
        
        input.addEventListener('input', function() {
            // Clear error styling when user starts typing
            this.classList.remove('border-red-500');
            removeFieldError(this);
            
            // Add success styling for valid fields
            if (this.value.trim() && validateSingleField(this, false)) {
                this.classList.add('border-green-500');
            } else {
                this.classList.remove('border-green-500');
            }
        });
    });
}

// Validate single field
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

// Multi-step signup flow
let currentSignupStep = 1;
const totalSteps = 3;

function startSignupFlow() {
    currentSignupStep = 1;
    updateSignupStep();
    openModal('signupModal');
}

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

// Welcome message after successful signup
function showWelcomeMessage(userName) {
    const welcomeModal = document.createElement('div');
    welcomeModal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    welcomeModal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4 text-center">
            <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i class="fas fa-check text-green-600 text-3xl"></i>
            </div>
            <h2 class="text-2xl font-bold text-gray-900 mb-4">Welcome to Shaheen Coaching Centre!</h2>
            <p class="text-gray-600 mb-6">Hi ${userName}! Your account has been created successfully. You can now explore our courses and enroll in classes.</p>
            <div class="space-y-3">
                <button onclick="this.closest('.fixed').remove(); showUserDashboard()" class="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
                    <i class="fas fa-tachometer-alt mr-2"></i>Go to Dashboard
                </button>
                <button onclick="this.closest('.fixed').remove(); openModal('enrollModal')" class="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition">
                    <i class="fas fa-graduation-cap mr-2"></i>Enroll in Classes
                </button>
            </div>
        </div>
    `;
    document.body.appendChild(welcomeModal);
}

// Show user dashboard after signup
function showUserDashboard() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) return;
    
    // Create dashboard overlay
    const dashboard = document.createElement('div');
    dashboard.className = 'fixed inset-0 bg-white z-50 overflow-y-auto';
    dashboard.innerHTML = `
        <div class="min-h-screen bg-gray-50">
            <!-- Header -->
            <div class="bg-white shadow-sm border-b">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="flex justify-between items-center py-4">
                        <div class="flex items-center">
                            <h1 class="text-2xl font-bold text-gray-900">Student Dashboard</h1>
                        </div>
                        <div class="flex items-center space-x-4">
                            <span class="text-sm text-gray-600">Welcome, ${currentUser.fullName}</span>
                            <button onclick="this.closest('.fixed').remove()" class="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition">
                                <i class="fas fa-arrow-left mr-2"></i>Back to Website
                            </button>
                            <button onclick="logout()" class="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition">
                                <i class="fas fa-sign-out-alt mr-2"></i>Logout
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Dashboard Content -->
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div class="bg-white rounded-lg shadow p-6">
                        <div class="flex items-center">
                            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <i class="fas fa-book text-blue-600 text-xl"></i>
                            </div>
                            <div class="ml-4">
                                <h3 class="text-lg font-semibold text-gray-900">My Courses</h3>
                                <p class="text-gray-600">0 Enrolled</p>
                            </div>
                        </div>
                    </div>
                    <div class="bg-white rounded-lg shadow p-6">
                        <div class="flex items-center">
                            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <i class="fas fa-calendar text-green-600 text-xl"></i>
                            </div>
                            <div class="ml-4">
                                <h3 class="text-lg font-semibold text-gray-900">Attendance</h3>
                                <p class="text-gray-600">0%</p>
                            </div>
                        </div>
                    </div>
                    <div class="bg-white rounded-lg shadow p-6">
                        <div class="flex items-center">
                            <div class="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                                <i class="fas fa-trophy text-yellow-600 text-xl"></i>
                            </div>
                            <div class="ml-4">
                                <h3 class="text-lg font-semibold text-gray-900">Performance</h3>
                                <p class="text-gray-600">No data yet</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Quick Actions -->
                <div class="bg-white rounded-lg shadow p-6">
                    <h3 class="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <button onclick="this.closest('.fixed').remove(); openModal('enrollModal')" class="bg-blue-600 text-white p-4 rounded-lg hover:bg-blue-700 transition text-center">
                            <i class="fas fa-plus-circle text-2xl mb-2"></i>
                            <div class="font-semibold">Enroll in Course</div>
                        </button>
                        <button class="bg-green-600 text-white p-4 rounded-lg hover:bg-green-700 transition text-center">
                            <i class="fas fa-calendar-check text-2xl mb-2"></i>
                            <div class="font-semibold">View Schedule</div>
                        </button>
                        <button class="bg-yellow-600 text-white p-4 rounded-lg hover:bg-yellow-700 transition text-center">
                            <i class="fas fa-chart-line text-2xl mb-2"></i>
                            <div class="font-semibold">View Results</div>
                        </button>
                        <button class="bg-purple-600 text-white p-4 rounded-lg hover:bg-purple-700 transition text-center">
                            <i class="fas fa-user-edit text-2xl mb-2"></i>
                            <div class="font-semibold">Edit Profile</div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(dashboard);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    animateOnScroll();
    checkUserSession();
    addRealTimeValidation();
    
    // Add Pakistani flag colors to some elements
    const gradientElements = document.querySelectorAll('.gradient-bg');
    gradientElements.forEach(element => {
        element.style.background = 'linear-gradient(135deg, #01411C 0%, #ffffff 50%, #01411C 100%)';
    });
});
