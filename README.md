# Electricity Billing System

A comprehensive web-based electricity billing system that allows customers to register, view bills, make payments, and register complaints/service requests.

## Features

### 1. Customer Registration (US001)
- Self-registration with required customer details
- Unique customer ID generation (13-digit)
- Bill number validation (last 5 digits)
- Email and mobile number validation
- Password confirmation
- Success acknowledgment with customer details

### 2. View/Pay Bills (US002)
- Secure login system
- Dashboard with navigation menu
- Bill listing with selection capability
- Total amount calculation
- Payment processing workflow

### 3. Payment Processing (US003)
- Payment details display
- Debit/Credit card payment options
- Secure card details entry
- Transaction confirmation
- Receipt download functionality

### 4. Complaint/Service Registration (US004)
- Multiple complaint/service types
- Dynamic category selection based on type
- Comprehensive complaint form
- Unique complaint ID generation
- Complaint status tracking

## File Structure

```
electricity-billing-system/
├── index.html          # Login and Registration page
├── dashboard.html      # Main dashboard with all features
├── styles.css          # Complete styling for all pages
├── script.js          # Login and registration functionality
├── dashboard.js       # Dashboard and all feature functionality
└── README.md          # This file
```

## Installation and Setup

1. Download all files to a folder
2. Open `index.html` in a web browser
3. No server setup required - runs completely in the browser

## Usage

### Getting Started
1. Open `index.html`
2. Click "Register here" to create a new account
3. Fill in all required registration details
4. After successful registration, login with your credentials

### Customer Registration
- **Consumer ID**: 13-digit number
- **Bill Number**: Last 5 digits of your bill
- **Title**: Select from dropdown
- **Customer Name**: Maximum 50 characters
- **Email**: Valid email address
- **Mobile**: Country code + 10-digit number
- **User ID**: 5-20 characters (unique)
- **Password**: Maximum 30 characters

### Bill Payment
1. Login to dashboard
2. Click "Pay Bill" from menu
3. Select bills to pay
4. Click "Proceed to Pay"
5. Choose payment method
6. Enter card details
7. Complete payment
8. Download receipt

### Register Complaint
1. Go to "Register Complaint" from menu
2. Select complaint/service type
3. Choose appropriate category
4. Fill in all required details
5. Submit complaint
6. Note the complaint ID for tracking

### Check Complaint Status
1. Go to "Complaint Status" from menu
2. Enter your complaint ID
3. View current status and details

## Technical Features

- **Responsive Design**: Works on desktop and mobile devices
- **Client-side Storage**: Uses localStorage for data persistence
- **Form Validation**: Comprehensive input validation
- **Dynamic Content**: Interactive forms and real-time updates
- **Security**: Password confirmation and input sanitization

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 16+

## Data Storage

All data is stored locally in the browser using localStorage:
- `registeredUsers`: Customer registration data
- `currentUser`: Currently logged-in user
- `complaints`: Complaint/service requests

## Sample Data

The system includes sample bills for testing:
- Bill EB2024001: ₹2,500.00
- Bill EB2024002: ₹3,200.00  
- Bill EB2024003: ₹2,800.00

## Validation Rules

### Registration
- Consumer ID: Exactly 13 digits
- Bill Number: Exactly 5 digits
- Mobile Number: Exactly 10 digits
- User ID: 5-20 characters, must be unique
- Password: Maximum 30 characters
- Email: Valid email format

### Payment
- Card Number: 16 digits with formatting
- CVV: 3 digits
- Expiry Date: MM/YY format
- Cardholder Name: Minimum 10 characters

### Complaints
- Consumer Number: 13 digits
- Mobile Number: 10 digits
- All fields are required

## Acknowledgment Screens

- **Registration Success**: Shows generated Customer ID, name, and email
- **Payment Success**: Shows transaction details with download option
- **Complaint Success**: Shows complaint ID and submission confirmation

## Future Enhancements

- Backend integration with database
- Real payment gateway integration
- Email notifications
- SMS alerts
- Admin panel for complaint management
- Bill generation system
- Advanced reporting features

## Support

For technical support or questions about the system, please contact the development team.

---

**Note**: This is a demonstration system using client-side storage. In a production environment, proper backend integration with secure databases and payment gateways would be required.
