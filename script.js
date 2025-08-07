// Registration and Login functionality
let registeredUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];
let currentUser = null;

function showRegistration() {
    document.querySelector('.login-form').style.display = 'none';
    document.getElementById('registrationForm').style.display = 'block';
    document.getElementById('successMessage').style.display = 'none';
}

function showLogin() {
    document.querySelector('.login-form').style.display = 'block';
    document.getElementById('registrationForm').style.display = 'none';
    document.getElementById('successMessage').style.display = 'none';
}

// Generate random customer ID (5 digits as shown in screenshot)
function generateCustomerId() {
    return Math.floor(10000 + Math.random() * 90000).toString();
}

// Handle customer registration
document.getElementById('customerRegistrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const password = formData.get('regPassword');
    const confirmPassword = formData.get('confirmPassword');
    
    // Validate password confirmation
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    // Check if user ID already exists
    const userId = formData.get('regUserId');
    if (registeredUsers.find(user => user.userId === userId)) {
        alert('User ID already exists! Please choose a different one.');
        return;
    }
    
    // Generate random customer ID (5 digits as shown in screenshot)
    const generatedCustomerId = generateCustomerId();
    
    // Create user object
    const newUser = {
        customerId: generatedCustomerId,
        consumerId: formData.get('consumerId'),
        billNumber: formData.get('billNumber'),
        title: formData.get('title'),
        customerName: formData.get('customerName'),
        email: formData.get('email'),
        countryCode: formData.get('countryCode'),
        mobileNumber: formData.get('mobileNumber'),
        userId: formData.get('regUserId'),
        password: formData.get('regPassword')
    };
    
    // Save user to local storage
    registeredUsers.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
    
    // Display success message
    document.getElementById('registrationForm').style.display = 'none';
    document.getElementById('successMessage').style.display = 'block';
    
    // Format mobile number as shown in screenshot
    const maskedMobile = newUser.countryCode.replace('00', '') + 'XXXXXXX' + newUser.mobileNumber.slice(-2);
    
    document.getElementById('registrationDetails').innerHTML = `
        <div class="registration-info">
            <p><strong>Customer ID:</strong> ${generatedCustomerId}</p>
            <p><strong>Customer Name:</strong> ${newUser.customerName}</p>
            <p><strong>Mobile Number:</strong> ${maskedMobile}</p>
        </div>
    `;
});

// Handle login
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const userId = formData.get('userId');
    const password = formData.get('password');
    
    // Find user
    const user = registeredUsers.find(u => u.userId === userId && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = 'dashboard.html';
    } else {
        alert('Invalid credentials! Please check your User ID and Password.');
    }
});

// Input formatting and validation
document.addEventListener('DOMContentLoaded', function() {
    // Mobile number validation - only numbers
    const mobileInputs = ['mobileNumber', 'complaintMobile'];
    mobileInputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('input', function(e) {
                e.target.value = e.target.value.replace(/[^0-9]/g, '');
            });
        }
    });
    
    // Consumer ID and Bill Number validation - only numbers
    const numericInputs = ['consumerId', 'billNumber', 'consumerNo', 'cvv'];
    numericInputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('input', function(e) {
                e.target.value = e.target.value.replace(/[^0-9]/g, '');
            });
        }
    });
    
    // Expiry month and year validation
    const expiryMonth = document.getElementById('expiryMonth');
    const expiryYear = document.getElementById('expiryYear');
    
    if (expiryMonth) {
        expiryMonth.addEventListener('input', function(e) {
            let value = e.target.value.replace(/[^0-9]/g, '');
            if (value.length > 0) {
                value = Math.min(parseInt(value), 12).toString();
                if (value.length === 1 && parseInt(value) > 1) {
                    value = '0' + value;
                }
            }
            e.target.value = value;
        });
    }
    
    if (expiryYear) {
        expiryYear.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
        });
    }
});
